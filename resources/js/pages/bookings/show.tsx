import { Head, Link } from '@inertiajs/react';
import { toast } from 'sonner';
import {
    Bawah,
    Baris,
    Cap,
    Icon,
    Isi,
    Notice,
    Panel,
    RButton,
    Row,
    Screen,
    ScreenHeader,
} from '@/components/rhapsody/ui';
import RhapsodyLayout from '@/layouts/rhapsody-layout';
import { rp, tglPanjang } from '@/lib/format';

type Equipment = {
    id: number;
    name: string;
    category: string;
    quantity: number;
    unitPrice: number;
    subtotal: number;
};

type Booking = {
    code: string;
    customerName: string;
    customerEmail: string;
    customerPhone: string | null;
    bandName: string | null;
    contactName: string | null;
    whatsappNumber: string | null;
    bookingDate: string;
    startsAt: string;
    endsAt: string;
    durationMinutes: number;
    basePrice: number;
    additionalPrice: number;
    totalPrice: number;
    status: string;
    statusLabel: string;
    isActive: boolean;
    isTerminal: boolean;
    paymentStatus: string;
    paymentStatusLabel: string;
    paymentMethodId: number | null;
    paymentMethodName: string | null;
    notes: string | null;
    customerEquipmentNotes: string | null;
    adminNotes: string | null;
    paymentLinkUrl: string | null;
    createdAt: string | null;
    equipments: Equipment[];
};

type Props = {
    booking: Booking;
    isAdmin: boolean;
};

function formatDuration(minutes: number): string {
    const hours = Math.floor(minutes / 60);
    const rest = minutes % 60;

    if (hours && rest) {
return `${hours} jam ${rest} menit`;
}

    if (hours) {
return `${hours} jam`;
}

    return `${rest} menit`;
}

export default function BookingDetail({ booking, isAdmin }: Props) {
    const paid = booking.paymentStatus === 'paid';
    const equipmentNames = booking.equipments.map((e) => e.name).join(', ') || 'Tanpa alat';

    return (
        <>
            <Head title={`RHAPSODY | ${booking.code}`} />
            <RhapsodyLayout showTopbar={false}>
                <Screen>
                    <ScreenHeader
                        title={booking.code}
                        subtitle="Detail booking"
                        back={
                            <Link
                                href="/orders"
                                aria-label="Kembali"
                                className="flex h-11 w-11 shrink-0 items-center justify-center"
                            >
                                <Icon name="kiri" />
                            </Link>
                        }
                    />
                    <Isi>
                        <Baris className="items-start">
                            <div>
                                <h2 className="font-display text-[22px]">
                                    {booking.bandName || booking.customerName}
                                </h2>
                                <span className="text-[15px] text-muted-foreground">{booking.customerName}</span>
                            </div>
                            <Cap tone={paid ? 'solid' : 'outline'}>
                                {paid ? booking.paymentStatusLabel : booking.statusLabel}
                            </Cap>
                        </Baris>

                        {booking.paymentLinkUrl && !paid && (
                            <Notice title="Pembayaran belum selesai">
                                <p className="mt-1 text-[15px] font-normal">
                                    Selesaikan pembayaran sebelum invoice kedaluwarsa.
                                </p>
                                <RButton asChild variant="ghost" className="mt-3">
                                    <a href={booking.paymentLinkUrl} target="_blank" rel="noopener noreferrer">
                                        Bayar sekarang
                                    </a>
                                </RButton>
                            </Notice>
                        )}

                        <div>
                            <Row label="No. WhatsApp">
                                {booking.whatsappNumber ?? booking.customerPhone ?? '-'}
                            </Row>
                            <Row label="Email">{booking.customerEmail}</Row>
                            <Row label="Alat">{equipmentNames}</Row>
                            {booking.customerEquipmentNotes && (
                                <Row label="Bawa sendiri">{booking.customerEquipmentNotes}</Row>
                            )}
                            <Row label="Tanggal">{tglPanjang(booking.bookingDate)}</Row>
                            <Row label="Jam">
                                {booking.startsAt} – {booking.endsAt} ({formatDuration(booking.durationMinutes)})
                            </Row>
                            <Row label="Metode bayar">{booking.paymentMethodName ?? 'Belum dipilih'}</Row>
                        </div>

                        <Panel>
                            <Row label="Sewa studio" className="border-b-0 py-1">
                                {rp(booking.basePrice)}
                            </Row>
                            <Row label="Tambahan alat" className="border-b-0 py-1">
                                {rp(booking.additionalPrice)}
                            </Row>
                            <div className="mt-2 flex items-center justify-between border-t border-border pt-3">
                                <b>Total</b>
                                <b className="font-display text-[18px]">{rp(booking.totalPrice)}</b>
                            </div>
                        </Panel>

                        {(booking.notes || (isAdmin && booking.adminNotes)) && (
                            <div>
                                {booking.notes && <Row label="Catatan">{booking.notes}</Row>}
                                {isAdmin && booking.adminNotes && (
                                    <Row label="Catatan admin">{booking.adminNotes}</Row>
                                )}
                            </div>
                        )}

                        <Bawah>
                            <RButton
                                variant="ghost"
                                onClick={() => toast('Chat admin belum tersedia di versi ini.')}
                            >
                                <Icon name="chat" /> Chat admin studio
                            </RButton>
                        </Bawah>
                    </Isi>
                </Screen>
            </RhapsodyLayout>
        </>
    );
}
