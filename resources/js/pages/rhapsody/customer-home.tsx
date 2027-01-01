import { Link, router } from '@inertiajs/react';
import { RButton, Screen } from '@/components/rhapsody/ui';
import type { Auth } from '@/types';

type CustomerHomeProps = {
    auth: Auth;
};

// Signed-in customer home: greeting + the two things they came to do.
export function CustomerHome({ auth }: CustomerHomeProps) {
    const firstName = auth.user?.name?.split(' ')[0] ?? '';

    return (
        <Screen>
            <section className="flex flex-col items-center gap-6 bg-primary px-5 pb-10 pt-4 text-center text-primary-foreground">
                <div className="flex w-full items-center justify-between lg:hidden">
                    <button
                        type="button"
                        onClick={() => router.post('/logout')}
                        className="min-h-11 font-semibold underline underline-offset-4"
                    >
                        Keluar
                    </button>
                    <Link href="/orders" className="min-h-11 font-semibold underline underline-offset-4">
                        Booking saya
                    </Link>
                </div>

                <img
                    src="/images/logo-putih.png"
                    alt="Rhapsody Music Studio"
                    width={280}
                    height={116}
                    fetchPriority="high"
                    className="w-[260px] max-w-[80%]"
                />
                <div>
                    <h1 className="font-display text-[26px]">Halo, {firstName}</h1>
                    <p className="mt-2 text-primary-foreground/80">Mau rekaman kapan?</p>
                </div>
            </section>

            <div className="flex flex-1 flex-col gap-3 p-5">
                <RButton asChild>
                    <Link href="/bookings">Booking sekarang</Link>
                </RButton>
                <RButton asChild variant="ghost">
                    <Link href="/schedule">Lihat jadwal studio</Link>
                </RButton>
                <RButton asChild variant="text">
                    <Link href="/orders">Lihat booking saya</Link>
                </RButton>
            </div>
        </Screen>
    );
}
