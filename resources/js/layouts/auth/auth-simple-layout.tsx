import { Link } from '@inertiajs/react';
import { home } from '@/routes';
import type { AuthLayoutProps } from '@/types';

// Branded split auth shell: a dark brand panel on desktop, a clean centered form
// on the right; on phones the panel collapses to a compact logo header.
export default function AuthSimpleLayout({ children, title, description }: AuthLayoutProps) {
    return (
        <div className="min-h-svh bg-background lg:grid lg:grid-cols-[1fr_1.1fr]">
            <aside className="hidden flex-col justify-between bg-primary p-10 text-primary-foreground lg:flex">
                <Link href={home()} className="w-fit">
                    <img
                        src="/images/logo-putih.png"
                        alt="Rhapsody Music Studio"
                        width={200}
                        height={83}
                        className="h-12 w-auto"
                    />
                </Link>
                <div>
                    <p className="font-display text-[30px] leading-tight">
                        Studio rekaman, diatur dari satu tempat.
                    </p>
                    <p className="mt-4 max-w-sm text-primary-foreground/80">
                        Pilih jadwal, alat, dan bayar online. Masuk untuk mulai booking atau
                        mengelola studio.
                    </p>
                </div>
                <p className="text-sm text-primary-foreground/60">
                    © {new Date().getFullYear()} Rhapsody Music Studio
                </p>
            </aside>

            <main className="flex min-h-svh flex-col justify-center p-6 md:p-10">
                <div className="mx-auto w-full max-w-sm">
                    <Link href={home()} className="mb-8 flex w-fit lg:hidden">
                        <img
                            src="/images/logo-gelap.png"
                            alt="Rhapsody Music Studio"
                            width={170}
                            height={70}
                            className="h-10 w-auto"
                        />
                    </Link>

                    <div className="mb-6">
                        <h1 className="font-display text-[28px] text-primary">{title}</h1>
                        {description && <p className="mt-2 text-muted-foreground">{description}</p>}
                    </div>

                    {children}

                    <Link
                        href={home()}
                        className="mt-8 inline-flex min-h-11 items-center text-[15px] text-muted-foreground hover:text-primary"
                    >
                        ← Kembali ke beranda
                    </Link>
                </div>
            </main>
        </div>
    );
}
