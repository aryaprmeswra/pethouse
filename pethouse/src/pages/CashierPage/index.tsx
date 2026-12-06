import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { useToast } from "@/context/ToastContext";
import { fetchCashierTickets, updateCashierTicket, type CashierTicket } from "@/services/cashierService";

const STATUS_LABELS: Record<CashierTicket["status"], string> = {
  pending: "Menunggu DP", confirmed: "Terkonfirmasi", in_progress: "Sedang ditangani",
  completed: "Selesai ditangani", paid: "Lunas", cancelled: "Dibatalkan", expired: "DP hangus",
};

export function CashierPage() {
  const [tickets, setTickets] = useState<CashierTicket[]>([]);
  const { showToast } = useToast();
  const load = async () => { try { setTickets((await fetchCashierTickets()).tickets); } catch (e: any) { showToast(e?.message ?? "Gagal memuat tiket kasir"); } };
  useEffect(() => { void load(); }, []);
  const update = async (ticket: CashierTicket, status: CashierTicket["status"]) => {
    try { const result = await updateCashierTicket(ticket.id, status); setTickets((items) => items.map((item) => item.id === ticket.id ? result.ticket : item)); showToast(`Status ${ticket.bookingCode} diperbarui.`); }
    catch (e: any) { showToast(e?.message ?? "Gagal memperbarui status"); }
  };
  return <Section tone="low"><div className="mx-auto w-full max-w-6xl"><h1 className="mb-2 text-display-md-mobile text-on-surface sm:text-display-md">Dashboard Kasir & Admin</h1><p className="mb-space-xl text-body-lg text-on-surface-variant">Kelola tiket reservasi, progres penanganan, dan pelunasan offline.</p><div className="space-y-4">{tickets.length === 0 ? <Card padding="lg"><p>Belum ada tiket reservasi.</p></Card> : tickets.map((ticket) => <Card key={ticket.id} padding="lg"><div className="flex flex-col justify-between gap-4 md:flex-row"><div><div className="flex items-center gap-3"><h2 className="text-headline-sm">{ticket.bookingCode}</h2><Badge tone={ticket.status === "paid" ? "secondaryContainer" : "primaryFixed"}>{STATUS_LABELS[ticket.status]}</Badge></div><p className="mt-2 text-body-md">{ticket.petName} • {ticket.ownerName} • {ticket.serviceName}</p><p className="text-label-md text-on-surface-variant">Jadwal: {ticket.scheduledAt} · Total: Rp {ticket.estimatedTotal.toLocaleString("id-ID")} · DP: Rp {ticket.depositPaid.toLocaleString("id-ID")}</p><div className="mt-2 flex flex-wrap gap-2 text-label-sm"><Badge tone={ticket.depositStatus === "paid" ? "secondaryContainer" : "neutral"}>DP: {ticket.depositStatus}</Badge><Badge tone={ticket.settlementStatus === "paid" ? "secondaryContainer" : "neutral"}>Pelunasan: {ticket.settlementStatus}</Badge>{ticket.finalAmount !== null && <Badge tone="neutral">Final: Rp {ticket.finalAmount.toLocaleString("id-ID")}</Badge>}</div></div><div className="flex flex-wrap gap-2">{ticket.status === "confirmed" && <Button size="sm" onClick={() => update(ticket, "in_progress")}>Mulai Tangani</Button>}{ticket.status === "in_progress" && <Button size="sm" onClick={() => update(ticket, "completed")}>Tandai Selesai</Button>}{ticket.status === "completed" && <Button size="sm" onClick={() => update(ticket, "paid")} icon="payments">Terima Pelunasan</Button>}</div></div></Card>)}</div></div></Section>;
}
