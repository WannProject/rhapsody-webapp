import { Link, router } from '@inertiajs/react';
import { Cap, Icon, Isi, ListItem, Screen, ScreenHeader } from '@/components/rhapsody/ui';
import { tglPendek } from '@/lib/format';

type BookingItem = {
    code: string;
    customerName: string;
    bandName: string | null;
    bookingDate: string;
    startsAt: string;
    endsAt: string;
    totalPrice: number;
    statusLabel: string;
    paymentStatus: string;
    paymentStatusLabel: string;
};

// Prototype `L.riwayat` — the customer's own booking history.
export function CustomerOrders({ bookings }: { bookings: BookingItem[] }) {
    return (
        <Screen>
            <ScreenHeader title="Booking saya" back={<BackHome />} />
            <Isi className="gap-0">
                {bookings.map((b) => (
                    <ListItem
                        key={b.code}
                        onClick={() => router.visit(`/bookings/${b.code}`)}
                        left={
                            <>
                                <b className="block text-[17px]">{b.bandName || b.customerName}</b>
                                <span className="block text-[15px]">
                                    {tglPendek(b.bookingDate)}, {b.startsAt}–{b.endsAt}
                                </span>
                                <span className="block text-[15px] text-muted-foreground">{b.code}</span>
                            </>
                        }
                        right={
                            <Cap tone={b.paymentStatus === 'paid' ? 'solid' : 'outline'}>
                                {b.paymentStatus === 'paid' ? b.paymentStatusLabel : b.statusLabel}
                            </Cap>
                        }
                    />
                ))}
                {bookings.length === 0 && (
                    <p className="text-muted-foreground">
                        Belum ada booking. Pilih jadwal dulu dari beranda.
                    </p>
                )}
            </Isi>
        </Screen>
    );
}

function BackHome() {
    return (
        <Link href="/" aria-label="Kembali" className="flex h-11 w-11 shrink-0 items-center justify-center">
            <Icon name="kiri" />
        </Link>
    );
}
