import { Link, router } from '@inertiajs/react';
import { Cap, Screen } from '@/components/rhapsody/ui';
import { rp, tglPendek } from '@/lib/format';
import type { Auth } from '@/types';

type Booking = {
    code: string;
    bookingDate: string;
    startsAt: string;
    endsAt: string;
    totalPrice: number;
    statusLabel: string;
    paymentStatus: string;
    paymentStatusLabel: string;
};

type CustomerHomeProps = {
    auth: Auth;
    bookings: Booking[];
};

// Signed-in customer dashboard: greeting, the actions they came for, and their
// real upcoming bookings. Reflows from a single column (phone) to a two-column
// grid (tablet/desktop).
export function CustomerHome({ auth, bookings }: CustomerHomeProps) {
    const firstName = auth.user?.name?.split(' ')[0] ?? '';
    const upcoming = [...bookings].sort((a, b) =>
        (a.bookingDate + a.startsAt).localeCompare(b.bookingDate + b.startsAt),
    );

    return (
        <Screen>
            <header className="flex items-center justify-between gap-4 bg-primary px-5 py-6 text-primary-foreground md:px-8 md:py-8">
                <div className="flex items-center gap-4">
                    <img
                        src="/images/logo-putih.png"
                        alt="Rhapsody Music Studio"
                        width={120}
                        height={50}
                        fetchPriority="high"
                        className="h-10 w-auto md:h-12"
                    />
                    <div>
                        <h1 className="font-display text-[22px] md:text-[26px]">Halo, {firstName}</h1>
                        <p className="text-[15px] text-primary-foreground/80">Mau rekaman kapan?</p>
                    </div>
                </div>
                <button
                    type="button"
                    onClick={() => router.post('/logout')}
                    className="min-h-11 shrink-0 font-semibold underline underline-offset-4 lg:hidden"
                >
                    Keluar
                </button>
            </header>

            <div className="flex flex-1 flex-col gap-6 p-5 md:p-8">
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    <Link
                        href="/bookings"
                        className="flex min-h-[96px] flex-col justify-center gap-1 rounded-[18px] bg-primary p-5 text-primary-foreground sm:col-span-2 lg:col-span-1"
                    >
                        <span className="font-display text-[18px]">Booking sekarang</span>
                        <span className="text-[15px] text-primary-foreground/80">Pilih jam & alat, bayar online</span>
                    </Link>
                    <Link
                        href="/schedule"
                        className="flex min-h-[96px] flex-col justify-center gap-1 rounded-[18px] border-[1.5px] border-border p-5 transition-colors hover:border-primary"
                    >
                        <span className="font-display text-[18px]">Lihat jadwal</span>
                        <span className="text-[15px] text-muted-foreground">Cek slot yang masih kosong</span>
                    </Link>
                    <Link
                        href="/orders"
                        className="flex min-h-[96px] flex-col justify-center gap-1 rounded-[18px] border-[1.5px] border-border p-5 transition-colors hover:border-primary"
                    >
                        <span className="font-display text-[18px]">Booking saya</span>
                        <span className="text-[15px] text-muted-foreground">Pesanan aktif & invoice</span>
                    </Link>
                </div>

                <section>
                    <h2 className="font-display text-[20px]">Booking mendatang</h2>
                    {upcoming.length > 0 ? (
                        <div className="mt-3 grid gap-3 md:grid-cols-2">
                            {upcoming.map((b) => (
                                <Link
                                    key={b.code}
                                    href={`/bookings/${b.code}`}
                                    className="flex items-start justify-between gap-3 rounded-[18px] border-[1.5px] border-border p-4 transition-colors hover:border-primary"
                                >
                                    <span className="min-w-0">
                                        <span className="block font-display text-[17px]">
                                            {tglPendek(b.bookingDate)}
                                        </span>
                                        <span className="block text-[15px] text-muted-foreground">
                                            {b.startsAt}–{b.endsAt} · {rp(b.totalPrice)}
                                        </span>
                                        <span className="mt-0.5 block text-[14px] text-muted-foreground">{b.code}</span>
                                    </span>
                                    <Cap tone={b.paymentStatus === 'paid' ? 'solid' : 'outline'}>
                                        {b.paymentStatus === 'paid' ? b.paymentStatusLabel : b.statusLabel}
                                    </Cap>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <div className="mt-3 rounded-[18px] border-[1.5px] border-dashed border-border p-6 text-center">
                            <p className="text-muted-foreground">Belum ada booking mendatang.</p>
                            <Link
                                href="/bookings"
                                className="mt-2 inline-flex min-h-11 items-center font-semibold underline underline-offset-4"
                            >
                                Mulai booking
                            </Link>
                        </div>
                    )}
                </section>
            </div>
        </Screen>
    );
}
