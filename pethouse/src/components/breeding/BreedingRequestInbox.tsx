import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { fetchBreedingRequests, respondToBreedingRequest } from "@/services/breedingService";
import { useToast } from "@/context/ToastContext";

interface RequestItem { id: string; message: string; status: string; requestedDate?: string; requestedEndDate?: string; requesterName?: string; requesterPhone?: string; }

export function BreedingRequestInbox() {
  const [requests, setRequests] = useState<RequestItem[]>([]);
  const { showToast } = useToast();
  useEffect(() => { fetchBreedingRequests().then((result: { requests: RequestItem[] }) => setRequests(result.requests)).catch(() => showToast("Inbox breeding belum terhubung ke server.")); }, [showToast]);
  const respond = async (id: string, status: "accepted" | "declined") => { try { await respondToBreedingRequest(id, status); setRequests((items) => items.map((item) => item.id === id ? { ...item, status } : item)); showToast(status === "accepted" ? "Permohonan breeding diterima." : "Permohonan breeding ditolak."); } catch (error: any) { showToast(error?.message ?? "Respons belum dapat disimpan."); } };
  if (requests.length === 0) return <Card padding="lg" className="mt-6"><p className="text-body-md text-on-surface-variant">Belum ada permohonan breeding masuk.</p></Card>;
  return <div className="mt-6 space-y-4"><h2 className="text-headline-md text-on-surface">Permohonan Breeding Masuk</h2>{requests.map((request) => <Card key={request.id} padding="lg"><div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between"><div><div className="flex items-center gap-2"><h3 className="text-headline-sm">Dari {request.requesterName ?? "Pemilik hewan"}</h3><Badge tone={request.status === "pending" ? "primaryFixed" : "neutral"}>{request.status}</Badge></div><p className="mt-2 text-body-md text-on-surface-variant">{request.message}</p><p className="mt-2 text-label-md text-on-surface-variant">Periode breeding: {request.requestedDate ?? "-"} – {request.requestedEndDate ?? "menyesuaikan"}</p><p className="text-label-md text-on-surface-variant">Kontak User A: {request.requesterPhone ?? "tersedia setelah diterima"}</p></div>{request.status === "pending" && <div className="flex gap-2"><Button size="sm" onClick={() => respond(request.id, "accepted")}>Ya, Terima</Button><Button size="sm" variant="outlineLight" onClick={() => respond(request.id, "declined")}>Tidak, Tolak</Button></div>}</div></Card>)}</div>;
}
