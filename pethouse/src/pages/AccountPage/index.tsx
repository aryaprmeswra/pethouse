import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { OrderList } from "@/components/account/OrderList";
import { PetProfileCard } from "@/components/account/PetProfileCard";
import { ProfileHeader } from "@/components/account/ProfileHeader";
import { ProfileSettingsForm } from "@/components/account/ProfileSettingsForm";
import { ReservationList } from "@/components/account/ReservationList";
import { AddPetModal } from "@/components/clinic/AddPetModal";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { IconBadge } from "@/components/ui/IconBadge";
import { Section } from "@/components/ui/Section";
import { ToggleGroup, type ToggleOption } from "@/components/ui/ToggleGroup";
import { ROUTES } from "@/constants/routes";
import { useToast } from "@/context/ToastContext";
import { useAuth } from "@/context/AuthContext";
import { INITIAL_RESERVATIONS, ORDER_HISTORY, USER_PROFILE } from "@/data/account";
import { INITIAL_PETS } from "@/data/clinic";
import { fetchPets, transformToPetProfile, createPet, updatePet, deletePet } from "@/services/petService";
import { fetchClinicBookings, cancelClinicBooking, type BookingDto } from "@/services/clinicService";
import { fetchOrders, type OrderDto } from "@/services/orderService";
import { EditPetModal } from "@/components/account/EditPetModal";
import type { PetProfile, ReservationRecord, OrderRecord, UserProfile, NewPetInput } from "@/types";

type AccountTab = "pets" | "reservations" | "orders" | "settings";

const TAB_OPTIONS: readonly ToggleOption<AccountTab>[] = [
  { value: "pets", label: "Anabul Saya", icon: "pets" },
  { value: "reservations", label: "Reservasi", icon: "event" },
  { value: "orders", label: "Pesanan", icon: "receipt_long" },
  { value: "settings", label: "Pengaturan", icon: "settings" },
];

function parseTab(value: string | null): AccountTab {
  return TAB_OPTIONS.find((option) => option.value === value)?.value ?? "pets";
}

export function AccountPage() {
  const [searchParams] = useSearchParams();
  const { showToast } = useToast();
  const { user, setUser, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<AccountTab>(() => parseTab(searchParams.get("tab")));
  
  // State for fetched data
  const [pets, setPets] = useState<PetProfile[]>([]);
  const [reservations, setReservations] = useState<ReservationRecord[]>([]);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  
  // State for add pet modal
  const [isAddPetModalOpen, setIsAddPetModalOpen] = useState(false);
  const [selectedPetForEdit, setSelectedPetForEdit] = useState<PetProfile | null>(null);

  // Fetch all data on mount
  useEffect(() => {
    if (!user) return;
    
    const fetchData = async () => {
      try {
        setIsLoading(true);
        
        // Fetch all data in parallel
        const [petsRes, bookingsRes, ordersRes] = await Promise.all([
          fetchPets().catch(() => ({ pets: [] })),
          fetchClinicBookings().catch(() => ({ bookings: [] })),
          fetchOrders().catch(() => ({ orders: [] })),
        ]);

        // Transform pets to PetProfile format
        const transformedPets = petsRes.pets.map(transformToPetProfile);
        setPets(transformedPets);

        // Transform bookings to ReservationRecord format
        const transformedReservations = bookingsRes.bookings.map((booking: BookingDto) => ({
          id: booking.id,
          code: booking.bookingCode,
          petName: booking.petName,
          serviceLabel: booking.serviceCategoryId === 'klinik' ? 'Klinik & Vaksinasi' :
                       booking.serviceCategoryId === 'grooming' ? 'Grooming & Spa Salon' :
                       'Pet Hotel & Boarding',
          packageName: booking.packageName,
          scheduleLabel: `${booking.slotDate} • ${booking.slotTime}`,
          specialistName: booking.doctorName || 'Specialist',
          price: booking.priceAtBooking,
          status: booking.status as "upcoming" | "completed" | "cancelled",
        }));
        setReservations(transformedReservations);

        // Transform orders to OrderRecord format
        const transformedOrders = ordersRes.orders.map((order: OrderDto) => ({
          id: order.id,
          code: order.orderCode,
          dateLabel: new Date(order.createdAt).toLocaleDateString('id-ID', { 
            day: 'numeric', 
            month: 'short', 
            year: 'numeric' 
          }),
          status: order.status as "processing" | "shipped" | "delivered",
          lines: order.items.map((item) => ({
            name: item.name,
            quantity: item.quantity,
          })),
          total: order.total,
        }));
        setOrders(transformedOrders);

        // Create user profile from auth user
        if (user) {
          setUserProfile({
            fullName: user.name,
            email: user.email,
            phone: user.phone || '',
            address: user.address || '',
            memberSince: new Date(user.createdAt || Date.now()).toLocaleDateString('id-ID', { 
              month: 'long', 
              year: 'numeric' 
            }),
            membershipLabel: user.memberTier || 'PetHouse Member',
            avatar: user.avatarUrl ? { src: user.avatarUrl, alt: user.name } : undefined,
          });
        }
      } catch (error) {
        console.error('Failed to fetch account data:', error);
        showToast('Gagal memuat data akun. Menggunakan data lokal.');
        // Fallback to mock data
        setPets([...INITIAL_PETS]);
        setReservations([...INITIAL_RESERVATIONS] as any);
        setOrders([...ORDER_HISTORY] as any);
        setUserProfile(USER_PROFILE);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [user, showToast]);

  const upcomingCount = reservations.filter((item) => item.status === "upcoming").length;
  const petsNeedingCare = pets.filter((pet) => pet.recordStatus === "due");

  const handleCancelReservation = async (reservationId: string) => {
    try {
      await cancelClinicBooking(reservationId);
      setReservations((previous) =>
        previous.map((item) => (item.id === reservationId ? { ...item, status: "cancelled" } : item)),
      );
      showToast("Reservasi berhasil dibatalkan.");
    } catch (err: any) {
      showToast(err?.message ?? "Gagal membatalkan reservasi.");
    }
  };

  const handleAddPet = async (petInput: NewPetInput) => {
    if (!user) return;
    
    try {
      const result = await createPet({
        name: petInput.name,
        breed: petInput.breed,
        speciesLabel: petInput.breed.toLowerCase().includes('kucing') ? 'Kucing (Feline)' : 'Anjing (Canine)',
        weightLabel: petInput.weight,
        recordLabel: 'Profil Baru',
        recordStatus: 'new',
      });
      
      // Transform and add to list
      const newPet = transformToPetProfile(result.pet);
      setPets((prev) => [...prev, newPet]);
      
      showToast(`${petInput.name} berhasil ditambahkan!`);
      setIsAddPetModalOpen(false);
    } catch (error) {
      console.error('Failed to add pet:', error);
      showToast('Gagal menambahkan data hewan.');
    }
  };

  const handleEditPet = async (petId: string, petInput: NewPetInput) => {
    if (!user) return;

    try {
      const speciesLabel = petInput.breed.toLowerCase().includes('kucing') ? 'Kucing (Feline)' : 'Anjing (Canine)';
      const result = await updatePet(petId, {
        name: petInput.name,
        breed: petInput.breed,
        speciesLabel: speciesLabel,
        weightLabel: petInput.weight,
      });

      const updatedPet = transformToPetProfile(result.pet);
      setPets((prev) => prev.map((p) => (p.id === petId ? updatedPet : p)));

      showToast(`Data ${petInput.name} berhasil diperbarui!`);
      setSelectedPetForEdit(null);
    } catch (error) {
      console.error('Failed to update pet:', error);
      showToast('Gagal mengubah data hewan.');
    }
  };

  const handleDeletePet = async (petId: string, petName?: string) => {
    if (!user) return;

    try {
      await deletePet(petId);
      setPets((prev) => prev.filter((p) => p.id !== petId));
      setSelectedPetForEdit((current) => (current?.id === petId ? null : current));
      showToast(petName ? `Data anabul ${petName} berhasil dihapus.` : "Data anabul berhasil dihapus.");
    } catch (error) {
      console.error('Failed to delete pet:', error);
      showToast('Gagal menghapus data anabul.');
    }
  };

  const handleLogout = () => {
    logout();
    showToast("Anda telah berhasil keluar.");
    navigate(ROUTES.home);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "pets":
        return (
          <div className="space-y-space-lg">
            {petsNeedingCare.map((pet) => (
              <div
                key={pet.id}
                className="flex flex-col gap-space-md rounded-2xl bg-primary-fixed p-space-md sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-3">
                  <IconBadge icon="vaccines" tone="primarySoft" size="md" shape="circle" />
                  <div>
                    <p className="text-body-bold text-on-primary-fixed">Vaksinasi {pet.name} segera jatuh tempo</p>
                    <p className="text-body-md text-on-primary-fixed-variant">
                      Jadwalkan kunjungan agar perlindungan imunitasnya tetap optimal.
                    </p>
                  </div>
                </div>
                <ButtonLink to={ROUTES.clinic} size="sm" icon="event">
                  Jadwalkan Vaksin
                </ButtonLink>
              </div>
            ))}
            <div className="grid grid-cols-1 gap-space-md sm:grid-cols-2 lg:grid-cols-3">
              {pets.map((pet) => (
                <PetProfileCard 
                  key={pet.id} 
                  pet={pet} 
                  onEdit={(p) => setSelectedPetForEdit(p)} 
                  onDelete={(p) => {
                    if (window.confirm(`Hapus data anabul "${p.name}"? Tindakan ini tidak dapat dibatalkan.`)) {
                      handleDeletePet(p.id, p.name);
                    }
                  }}
                />
              ))}
              <AddPetCard onClick={() => setIsAddPetModalOpen(true)} />
            </div>
          </div>
        );
      case "reservations":
        return <ReservationList reservations={reservations} onCancel={handleCancelReservation} />;
      case "orders":
        return <OrderList orders={orders} />;
      case "settings":
        return (
          <ProfileSettingsForm 
            userProfile={userProfile} 
            onProfileUpdated={(updated) => {
              setUserProfile(updated);
              if (user) {
                setUser({
                  ...user,
                  name: updated.fullName,
                  email: updated.email,
                  phone: updated.phone,
                  address: updated.address,
                });
              }
            }} 
          />
        );
    }
  };

  if (isLoading || !userProfile) {
    return (
      <div className="flex w-full flex-col">
        <Section tone="low" spacing="py-space-lg">
          <div className="flex items-center justify-center py-space-xl">
            <p className="text-body-lg text-on-surface-variant">Memuat data akun...</p>
          </div>
        </Section>
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col">
      <Section tone="low" spacing="py-space-lg">
        <ProfileHeader
          profile={userProfile}
          stats={[
            { label: "Anabul", value: pets.length },
            { label: "Reservasi Aktif", value: upcomingCount },
            { label: "Pesanan", value: orders.length },
          ]}
          onLogout={handleLogout}
        />
      </Section>

      <Section tone="background" spacing="py-space-lg">
        <div className="no-scrollbar mb-space-lg overflow-x-auto">
          <ToggleGroup
            ariaLabel="Menu akun"
            options={TAB_OPTIONS}
            value={activeTab}
            onChange={setActiveTab}
            className="flex items-center gap-space-xs"
          />
        </div>
        {renderTabContent()}
      </Section>

      <AddPetModal
        isOpen={isAddPetModalOpen}
        onClose={() => setIsAddPetModalOpen(false)}
        onSave={handleAddPet}
      />

      <EditPetModal
        isOpen={Boolean(selectedPetForEdit)}
        pet={selectedPetForEdit}
        onClose={() => setSelectedPetForEdit(null)}
        onSave={handleEditPet}
        onDelete={(petId) => handleDeletePet(petId, selectedPetForEdit?.name)}
      />
    </div>
  );
}

function AddPetCard({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex min-h-[140px] flex-col items-center justify-center rounded-xl bg-surface-container-high p-4 text-center transition-all duration-200 hover:bg-surface-container w-full"
    >
      <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-surface-container-lowest text-primary shadow-sm transition-transform group-hover:scale-110">
        <Icon name="add" />
      </div>
      <span className="text-headline-sm text-on-surface">+ Anabul Baru</span>
      <span className="mt-1 text-label-sm text-on-surface-variant">Tambahkan data anabul baru Anda</span>
    </button>
  );
}
