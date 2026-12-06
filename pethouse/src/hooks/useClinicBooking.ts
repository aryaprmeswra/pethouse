import { useCallback, useEffect, useMemo, useState } from "react";
import type {
  BookingSelection,
  DateOption,
  NewPetInput,
  PetProfile,
  ServiceCategory,
  ServicePackage,
  ServiceType,
  Specialist,
} from "@/types";
import { SERVICE_CATEGORIES, INITIAL_PETS, DATE_OPTIONS, TIME_SLOTS } from "@/data/clinic";
import {
  fetchClinicCategories,
  fetchClinicPackages,
  fetchClinicDoctors,
  fetchEarliestClinicSlot,
  fetchClinicSlots,
  type ServiceCategoryDto,
  type ServicePackageDto,
  type DoctorDto,
  type SlotDto,
} from "@/services/clinicService";
import { fetchMyPets, createPet } from "@/services/petService";
import type { PetDto } from "@/services/petService";

/** Convert backend ServiceCategoryDto to frontend ServiceCategory */
function convertCategory(dto: ServiceCategoryDto, packages: ServicePackage[], specialists: Specialist[]): ServiceCategory {
  return {
    type: dto.id as ServiceType,
    tabLabel: dto.tabLabel,
    tabIcon: dto.tabIcon,
    title: dto.title,
    subtitle: dto.subtitle,
    categoryName: dto.categoryName,
    badge: dto.badge,
    specialistRole: dto.specialistRole,
    specialists,
    packages,
  };
}

/** Convert backend ServicePackageDto to frontend ServicePackage */
function convertPackage(dto: ServicePackageDto): ServicePackage {
  return {
    id: dto.id,
    name: dto.name,
    price: dto.price,
    priceUnit: dto.priceUnit ?? undefined,
    duration: dto.durationLabel,
    description: dto.description,
    features: dto.features,
  };
}

/** Convert backend DoctorDto to frontend Specialist */
function convertDoctor(dto: DoctorDto): Specialist {
  const rating = dto.rating !== null ? dto.rating.toFixed(1) : null;
  const ratingLabel = rating && dto.ratingCountLabel ? `${rating} (${dto.ratingCountLabel})` : "Belum ada rating";

  return {
    id: dto.id,
    name: dto.name,
    role: dto.title + (dto.roleDescription ? ` • ${dto.roleDescription}` : ""),
    ratingLabel,
    avatar: dto.avatarUrl ? { src: dto.avatarUrl, alt: dto.name } : undefined,
  };
}

/** Convert backend PetDto to frontend PetProfile */
function convertPet(dto: PetDto): PetProfile {
  return {
    id: dto.id,
    name: dto.name,
    breed: dto.breed,
    speciesLabel: dto.species,
    weightLabel: `${dto.weight} kg`,
    recordLabel: dto.healthStatus ?? "Rekam Baru",
    recordStatus: (dto.healthStatus === "healthy" ? "healthy" : dto.healthStatus === "due" ? "due" : "new") as any,
    avatar: dto.avatarUrl ? { src: dto.avatarUrl, alt: dto.name } : undefined,
  };
}

/** Generate date options for next 7 days */
function generateDateOptions(): DateOption[] {
  const options: DateOption[] = [];
  const today = new Date();

  const weekdays = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];
  const months = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

  for (let i = 0; i < 7; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() + i);

    const dateStr = date.toISOString().split("T")[0];
    const weekday = weekdays[date.getDay()];
    const day = date.getDate().toString();
    const month = months[date.getMonth()];
    const label = i === 0 ? `Hari Ini, ${day} ${month}` : `${weekday}, ${day} ${month}`;

    options.push({ id: dateStr, weekday, day, month, label });
  }

  return options;
}

/** Convert SlotDto to TimeSlot format */
function convertSlot(dto: SlotDto) {
  return {
    time: dto.slotTime,
    available: dto.remaining > 0,
    id: dto.id,
  };
}

/** Hewan tidak diprasetel saat pemilik punya >1 anabul terdaftar — mencegah sistem "menebak" pasien yang sakit. */
function resolveInitialPetId(pets: readonly PetProfile[]): string | null {
  return pets.length === 1 ? pets[0].id : null;
}

/** Find general consult package or first clinic package */
function findGeneralConsultPackage(packages: readonly ServicePackage[]): string {
  const general = packages.find((p) => p.id.includes("konsultasi") || p.name.toLowerCase().includes("umum"));
  return general?.id ?? packages[0]?.id ?? "";
}

export function useClinicBooking(initialService: ServiceType = "klinik") {
  const [pets, setPets] = useState<readonly PetProfile[]>([]);
  const [selection, setSelection] = useState<BookingSelection | null>(null);
  const [categories, setCategories] = useState<Record<ServiceType, ServiceCategory>>({
    klinik: {} as ServiceCategory,
    grooming: {} as ServiceCategory,
    boarding: {} as ServiceCategory,
  });
  const [dateOptions, setDateOptions] = useState<DateOption[]>([]);
  const [timeSlots, setTimeSlots] = useState<Array<{ time: string; available: boolean }>>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize data on mount
  useEffect(() => {
    const initializeData = async () => {
      try {
        setIsLoading(true);

        // Fetch categories with their packages and doctors
        const categoriesResponse = await fetchClinicCategories();
        const categoryMap: Record<ServiceType, ServiceCategory> = {
          klinik: {} as ServiceCategory,
          grooming: {} as ServiceCategory,
          boarding: {} as ServiceCategory,
        };

        for (const categoryDto of categoriesResponse.categories) {
          const categoryId = categoryDto.id as ServiceType;

          const [packagesRes, doctorsRes] = await Promise.all([
            fetchClinicPackages(categoryId),
            fetchClinicDoctors(categoryId),
          ]);

          const packages = packagesRes.packages.map(convertPackage);
          const specialists = doctorsRes.doctors.map(convertDoctor);

          categoryMap[categoryId] = convertCategory(categoryDto, packages, specialists);
        }

        setCategories(categoryMap);

        // Fetch user's pets
        let convertedPets: PetProfile[] = [];
        try {
          const petsResponse = await fetchMyPets();
          convertedPets = petsResponse.pets.map(convertPet);
          setPets(convertedPets);
        } catch {
          // If no pets, start with empty array
          setPets([]);
        }

        // Generate date options
        const dates = generateDateOptions();
        setDateOptions(dates);

        // Fetch initial slots for first date
        let firstSlotTime = "";
        if (dates[0]) {
          try {
            const slotsRes = await fetchClinicSlots(initialService, dates[0].id);
            const converted = slotsRes.slots.map(convertSlot);
            setTimeSlots(converted);
            if (converted.length > 0 && converted[0]) {
              firstSlotTime = converted[0].time;
            }
          } catch {
            setTimeSlots([]);
          }
        }

        // Initialize selection
        const selectedCategory = categoryMap[initialService];
        const firstPackage = selectedCategory.packages?.[0];
        const firstSpecialist = selectedCategory.specialists?.[0];

        const initialSelection: BookingSelection = {
          serviceType: initialService,
          mode: initialService === "klinik" ? null : "scheduled",
          petId: resolveInitialPetId(convertedPets),
          packageId: firstPackage?.id ?? "",
          dateId: dates[0]?.id ?? "",
          time: firstSlotTime,
          specialistId: firstSpecialist?.id ?? "",
          notes: "",
          isPackageAuto: true,
          isScheduleAuto: true,
        };

        setSelection(initialSelection);
      } catch (error) {
        console.error("Failed to initialize clinic booking:", error);
        const fallbackCategories = SERVICE_CATEGORIES as Record<ServiceType, ServiceCategory>;
        setCategories(fallbackCategories);
        setPets(INITIAL_PETS);
        setDateOptions([...DATE_OPTIONS]);
        setTimeSlots(TIME_SLOTS.map((slot) => ({ time: slot.time, available: slot.available })));
        const fallbackCategory = fallbackCategories[initialService];
        setSelection({
          serviceType: initialService,
          mode: initialService === "klinik" ? null : "scheduled",
          petId: INITIAL_PETS[0]?.id ?? null,
          packageId: fallbackCategory.packages[0]?.id ?? "",
          dateId: DATE_OPTIONS[0]?.id ?? "",
          time: TIME_SLOTS[0]?.time ?? "",
          specialistId: fallbackCategory.specialists[0]?.id ?? "",
          notes: "",
          isPackageAuto: true,
          isScheduleAuto: true,
        });
      } finally {
        setIsLoading(false);
      }
    };

    initializeData();
  }, [initialService]);

  const category = selection ? categories[selection.serviceType] : categories[initialService];

  // Fetch slots when date, service type, specialist, or pet changes
  useEffect(() => {
    if (!selection) return;
    const fetchSlots = async () => {
      try {
        const slotsRes = await fetchClinicSlots(
          selection.serviceType,
          selection.dateId,
          selection.specialistId || undefined,
          selection.petId || undefined,
        );
        const converted = slotsRes.slots.map(convertSlot);
        setTimeSlots(converted);

        // Auto-select first available slot if current time is not in list or not available
        const currentTimeExists = converted.some((s) => s.time === selection.time && s.available);
        if (!currentTimeExists) {
          const firstAvailable = converted.find((s) => s.available);
          if (firstAvailable) {
            setSelection((prev) => prev ? { ...prev, time: firstAvailable.time } : prev);
          }
        }
      } catch {
        setTimeSlots([]);
      }
    };
    fetchSlots();
  }, [selection?.serviceType, selection?.dateId, selection?.specialistId, selection?.petId]);

  const summary = useMemo(() => {
    if (!selection || !category?.packages) {
      const emptyPackage: ServicePackage = { id: "", name: "-", price: 0, duration: "-", description: "", features: [] };
      const emptySpecialist: Specialist = { id: "", name: "-", role: "", ratingLabel: "" };
      const emptyDate: DateOption = { id: "", weekday: "", day: "", month: "", label: "-" };
      return { pet: null, servicePackage: emptyPackage, specialist: emptySpecialist, date: emptyDate, scheduleLabel: "-" };
    }

    const pet = pets.find((item) => item.id === selection.petId) ?? null;
    const servicePackage =
      category.packages.find((item) => item.id === selection.packageId) ?? category.packages[0];
    const specialist =
      category.specialists.find((item) => item.id === selection.specialistId) ??
      category.specialists[0];
    const date = dateOptions.find((item) => item.id === selection.dateId) ?? dateOptions[0];

    return {
      pet,
      servicePackage: servicePackage ?? { id: "", name: "-", price: 0, duration: "-", description: "", features: [] },
      specialist: specialist ?? { id: "", name: "-", role: "", ratingLabel: "" },
      date: date ?? { id: "", weekday: "", day: "", month: "", label: "-" },
      scheduleLabel: date ? `${date.label} • ${selection.time}` : "-",
    };
  }, [pets, category, selection, dateOptions]);

  /** Pasien wajib dikonfirmasi eksplisit — satu-satunya info yang tidak boleh ditebak sistem. */
  const isPetConfirmed = selection?.petId !== null && selection?.petId !== undefined;
  const isReadyToSubmit = isPetConfirmed && selection?.mode !== null;

  const updateSelection = useCallback((patch: Partial<BookingSelection>) => {
    setSelection((previous) => previous ? { ...previous, ...patch } : previous);
  }, []);

  const confirmPet = useCallback((petId: string) => {
    updateSelection({ petId });
  }, [updateSelection]);

  /** Pindah layanan: paket, spesialis, & mode kembali ke kondisi awal layanan tersebut. */
  const selectService = useCallback((serviceType: ServiceType) => {
    const nextCategory = categories[serviceType];
    updateSelection({
      serviceType,
      mode: serviceType === "klinik" ? null : "scheduled",
      packageId: nextCategory?.packages?.[0]?.id ?? "",
      specialistId: nextCategory?.specialists?.[0]?.id ?? "",
      isPackageAuto: true,
      isScheduleAuto: true,
    });
  }, [updateSelection, categories]);

  /** Jalur Konsultasi Cepat — tanpa memilih jenis tindakan, jadwal & dokter diisi otomatis via API. */
  const startFastConsultation = useCallback(async () => {
    try {
      const klinikCategory = categories.klinik;
      const generalConsultId = findGeneralConsultPackage(klinikCategory.packages ?? []);

      const [earliestRes] = await Promise.all([
        fetchEarliestClinicSlot("klinik"),
      ]);

      const slot = earliestRes.slot as (SlotDto & { doctorId?: string });

      updateSelection({
        serviceType: "klinik",
        mode: "fast",
        packageId: generalConsultId,
        dateId: slot.slotDate,
        time: slot.slotTime,
        specialistId: slot.doctorId || (klinikCategory.specialists?.[0]?.id ?? ""),
        isPackageAuto: true,
        isScheduleAuto: true,
      });
    } catch (error) {
      // Mode tetap dapat digunakan saat API slot belum tersedia: gunakan slot demo
      // agar pengguna dapat melihat dan mempresentasikan seluruh alur konsultasi cepat.
      console.warn("Slot cepat API tidak tersedia, menggunakan slot lokal:", error);
      const klinikCategory = categories.klinik?.packages ? categories.klinik : SERVICE_CATEGORIES.klinik;
      const generalConsultId = findGeneralConsultPackage(klinikCategory.packages);
      const fallbackDate = dateOptions[0] ?? DATE_OPTIONS[0];
      const fallbackTime = timeSlots.find((slot) => slot.available)?.time ?? TIME_SLOTS[0].time;
      updateSelection({
        serviceType: "klinik",
        mode: "fast",
        packageId: generalConsultId,
        dateId: fallbackDate.id,
        time: fallbackTime,
        specialistId: klinikCategory.specialists[0]?.id ?? "",
        isPackageAuto: true,
        isScheduleAuto: true,
      });
    }
  }, [updateSelection, categories, dateOptions, timeSlots]);

  /** Jalur reservasi terjadwal untuk kebutuhan klinik yang sudah spesifik (vaksin, gigi, dll). */
  const chooseSpecificNeed = useCallback(() => {
    const klinikCategory = categories.klinik;
    const specificPackages = (klinikCategory.packages ?? []).filter(
      (p) => !p.id.includes("konsultasi") && !p.name.toLowerCase().includes("umum"),
    );
    const generalConsultId = findGeneralConsultPackage(klinikCategory.packages ?? []);

    updateSelection({
      mode: "scheduled",
      packageId: specificPackages[0]?.id ?? generalConsultId,
      isPackageAuto: true,
    });
  }, [updateSelection, categories]);

  /** Paket klinik selain konsultasi umum — ditampilkan hanya saat pengguna tahu kebutuhan spesifik. */
  const getSpecificClinicPackages = useCallback(() => {
    const klinikCategory = categories.klinik;
    return (klinikCategory.packages ?? []).filter(
      (p) => !p.id.includes("konsultasi") && !p.name.toLowerCase().includes("umum"),
    );
  }, [categories]);

  /** Pemilihan paket secara sadar oleh pengguna (menandai paket tidak lagi sekadar bawaan sistem). */
  const selectPackage = useCallback((packageId: string) => {
    updateSelection({ packageId, isPackageAuto: false });
  }, [updateSelection]);

  /** Kembali dari jalur spesifik ke fork Konsultasi Cepat/Terjadwal. */
  const backToModeFork = useCallback(() => {
    updateSelection({ mode: null });
  }, [updateSelection]);

  /** Perubahan jadwal/dokter manual menandai bagian tsb sudah dikonfirmasi pengguna, bukan lagi bawaan sistem. */
  const updateScheduleManually = useCallback((patch: Partial<BookingSelection>) => {
    updateSelection({ ...patch, isScheduleAuto: false });
  }, [updateSelection]);

  const addPet = useCallback(async (input: NewPetInput) => {
    try {
      const res = await createPet({
        name: input.name,
        breed: input.breed,
        speciesLabel: input.breed.toLowerCase().includes('kucing') ? 'Kucing (Feline)' : 'Anjing (Canine)',
        weightLabel: input.weight || undefined,
        recordLabel: 'Profil Baru',
        recordStatus: 'new',
      });
      const newPet = convertPet(res.pet);
      setPets((previous) => [...previous, newPet]);
      confirmPet(newPet.id);
    } catch {
      // Fallback: add locally if API fails
      const newPet: PetProfile = {
        id: `pet-${Date.now()}`,
        name: input.name,
        breed: input.age || "Anabul Baru",
        speciesLabel: input.breed,
        weightLabel: input.weight,
        recordLabel: "Profil Baru",
        recordStatus: "new",
      };
      setPets((previous) => [...previous, newPet]);
      confirmPet(newPet.id);
    }
  }, [confirmPet]);

  return {
    pets,
    selection: selection ?? {
      serviceType: initialService,
      mode: null,
      petId: null,
      packageId: "",
      dateId: "",
      time: "",
      specialistId: "",
      notes: "",
      isPackageAuto: true,
      isScheduleAuto: true,
    } as BookingSelection,
    category,
    summary,
    isPetConfirmed,
    isReadyToSubmit,
    isLoading,
    dateOptions,
    timeSlots,
    categories,
    getSpecificClinicPackages,
    updateSelection,
    confirmPet,
    selectService,
    startFastConsultation,
    chooseSpecificNeed,
    selectPackage,
    backToModeFork,
    updateScheduleManually,
    addPet,
  };
}
