import { Link, router } from '@inertiajs/react';
import { RButton, Screen } from '@/components/rhapsody/ui';
import type { Auth } from '@/types';

type CustomerHomeProps = {
    auth: Auth;
};

// Prototype `L.beranda` — hero + ads carousel + floating "Booking sekarang" CTA.
export function CustomerHome({ auth }: CustomerHomeProps) {
    const isAuth = !!auth.user;

    return (
        <Screen>
            <section className="flex flex-col items-center gap-6 bg-primary px-5 pb-8 pt-2.5 text-primary-foreground">
                <div className="flex w-full items-center justify-between">
                    {isAuth ? (
                        <button
                            type="button"
                            onClick={() => router.post('/logout')}
                            className="min-h-11 font-semibold underline underline-offset-4"
                        >
                            Keluar
                        </button>
                    ) : (
                        <Link href="/login" className="min-h-11 font-semibold underline underline-offset-4">
                            Masuk
                        </Link>
                    )}
                    {isAuth && (
                        <Link href="/orders" className="min-h-11 font-semibold underline underline-offset-4">
                            Booking saya
                        </Link>
                    )}
                </div>

                <img
                    src="/images/logo-putih.png"
                    alt="Rhapsody Music Studio"
                    className="w-[300px] max-w-[84%]"
                />
                <h1 className="font-display text-[30px]">Booking studio</h1>
            </section>

            <div className="flex flex-1 flex-col gap-3.5 p-5">
                {/* Ads carousel — UI stub until the banner backend exists (Phase 2). */}
                <section aria-label="Iklan">
                    <div className="overflow-hidden rounded-2xl">
                        <div className="flex aspect-[350/188] items-end bg-muted p-[22px] text-foreground">
                            <span className="font-display max-w-[250px] text-[21px]">
                                Pasang iklan Anda di sini
                            </span>
                        </div>
                    </div>
                </section>
            </div>

            <div className="sticky bottom-0 mt-auto px-5 pb-5 pt-2.5">
                <RButton
                    asChild
                    className="min-h-[58px] text-[18px] shadow-[0_10px_26px_rgba(0,0,0,0.34)]"
                >
                    <Link href={isAuth ? '/bookings' : '/login'}>Booking sekarang</Link>
                </RButton>
            </div>
        </Screen>
    );
}
