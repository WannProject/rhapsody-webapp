import { Head, Link } from '@inertiajs/react';
import { RButton } from '@/components/rhapsody/ui';
import { rp } from '@/lib/format';

type LandingProps = {
    studio: {
        name: string;
        opensAt: string;
        closesAt: string;
        hourlyRate: number;
        slotDurationMinutes: number;
    };
};

// Real services offered by the studio (from the booking flow), with plain descriptions.
const services = [
    {
        name: 'Booking studio',
        desc: 'Sewa ruang studio per jam untuk latihan atau rekaman mandiri.',
    },
    {
        name: 'Live recording',
        desc: 'Rekam satu band main bareng dalam satu sesi, langsung dapat hasil kasarnya.',
    },
    {
        name: 'Recording',
        desc: 'Rekam per track, vokal dan tiap alat terpisah, untuk hasil yang lebih rapi.',
    },
    {
        name: 'Production music',
        desc: 'Garap lagu dari aransemen sampai mixing bareng tim studio.',
    },
];

const steps = [
    { n: '01', title: 'Pilih jadwal', desc: 'Ketuk jam yang masih kosong di kalender studio.' },
    { n: '02', title: 'Pilih alat', desc: 'Ceklis alat studio yang mau kamu pakai, sudah termasuk sewa.' },
    { n: '03', title: 'Isi data', desc: 'Nama band dan nomor WhatsApp untuk invoice.' },
    { n: '04', title: 'Bayar', desc: 'Lewat payment gateway. Jadwal terkunci begitu pembayaran masuk.' },
];

export default function Landing({ studio }: LandingProps) {
    return (
        <div className="min-h-screen bg-background text-foreground">
            <Head title="Rhapsody Music Studio — Booking studio rekaman" />

            <header className="border-b border-border">
                <nav className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-4">
                    <Link href="/" className="font-display text-[20px] font-bold tracking-tight">
                        RHAPSODY
                    </Link>
                    <div className="hidden items-center gap-6 md:flex">
                        <a href="#layanan" className="font-semibold text-muted-foreground hover:text-foreground">
                            Layanan
                        </a>
                        <a href="#cara" className="font-semibold text-muted-foreground hover:text-foreground">
                            Cara booking
                        </a>
                        <a href="#studio" className="font-semibold text-muted-foreground hover:text-foreground">
                            Studio
                        </a>
                    </div>
                    <div className="flex items-center gap-2">
                        <Link
                            href="/login"
                            className="flex min-h-11 items-center px-3 font-semibold hover:text-muted-foreground"
                        >
                            Masuk
                        </Link>
                        <RButton asChild className="hidden w-auto px-5 sm:flex">
                            <Link href="/register">Daftar</Link>
                        </RButton>
                    </div>
                </nav>
            </header>

            <main>
                {/* Hero */}
                <section className="bg-primary text-primary-foreground">
                    <div className="mx-auto grid max-w-5xl gap-8 px-5 py-14 md:grid-cols-[1.1fr_0.9fr] md:items-center md:py-20">
                        <div>
                            <h1 className="font-display text-[34px] leading-[1.1] md:text-[52px]">
                                Sesi rekaman kamu, dibooking dari HP.
                            </h1>
                            <p className="mt-5 max-w-md text-[17px] text-primary-foreground/80 md:text-[19px]">
                                Pilih jam, pilih alat, bayar online. Jadwal di {studio.name} langsung
                                terkunci begitu pembayaran masuk, tanpa bolak-balik chat.
                            </p>
                            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                                <RButton asChild variant="white" className="sm:w-auto sm:px-7">
                                    <Link href="/login">Booking sekarang</Link>
                                </RButton>
                                <RButton asChild variant="ghost" className="border-white bg-transparent text-white sm:w-auto sm:px-7">
                                    <Link href="/schedule">Lihat jadwal studio</Link>
                                </RButton>
                            </div>
                        </div>
                        <div className="flex justify-center md:justify-end">
                            <img
                                src="/images/logo-putih.png"
                                alt={studio.name}
                                width={360}
                                height={150}
                                fetchPriority="high"
                                className="w-[260px] max-w-full md:w-[360px]"
                            />
                        </div>
                    </div>
                </section>

                {/* Services */}
                <section id="layanan" className="mx-auto max-w-5xl scroll-mt-16 px-5 py-14 md:py-20">
                    <h2 className="font-display text-[26px] md:text-[34px]">Yang bisa kamu kerjakan</h2>
                    <p className="mt-2 max-w-lg text-muted-foreground">
                        Empat layanan, dari latihan sampai produksi lagu utuh.
                    </p>
                    <div className="mt-8 grid gap-px overflow-hidden rounded-[18px] border border-border bg-border sm:grid-cols-2">
                        {services.map((s) => (
                            <div key={s.name} className="bg-background p-6 md:p-7">
                                <h3 className="font-display text-[19px]">{s.name}</h3>
                                <p className="mt-2 text-[15px] text-muted-foreground">{s.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* How it works */}
                <section id="cara" className="bg-muted">
                    <div className="mx-auto max-w-5xl scroll-mt-16 px-5 py-14 md:py-20">
                        <h2 className="font-display text-[26px] md:text-[34px]">Cara booking</h2>
                        <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                            {steps.map((step) => (
                                <li key={step.n}>
                                    <span className="font-display text-[15px] text-muted-foreground">{step.n}</span>
                                    <h3 className="mt-1 font-display text-[19px]">{step.title}</h3>
                                    <p className="mt-2 text-[15px] text-muted-foreground">{step.desc}</p>
                                </li>
                            ))}
                        </ol>
                    </div>
                </section>

                {/* Studio facts (real) */}
                <section id="studio" className="mx-auto max-w-5xl scroll-mt-16 px-5 py-14 md:py-20">
                    <div className="grid gap-8 md:grid-cols-2 md:items-center">
                        <div>
                            <h2 className="font-display text-[26px] md:text-[34px]">{studio.name}</h2>
                            <p className="mt-3 max-w-md text-muted-foreground">
                                Booking online, bayar di muka, datang sesuai jam yang kamu pilih.
                            </p>
                        </div>
                        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[18px] border border-border bg-border">
                            <div className="bg-background p-5">
                                <dt className="text-[14px] text-muted-foreground">Jam buka</dt>
                                <dd className="mt-1 font-display text-[22px]">
                                    {studio.opensAt}–{studio.closesAt}
                                </dd>
                            </div>
                            <div className="bg-background p-5">
                                <dt className="text-[14px] text-muted-foreground">Tarif per jam</dt>
                                <dd className="mt-1 font-display text-[22px]">{rp(studio.hourlyRate)}</dd>
                            </div>
                        </dl>
                    </div>
                </section>

                {/* Closing CTA */}
                <section className="bg-primary text-primary-foreground">
                    <div className="mx-auto flex max-w-5xl flex-col items-start gap-6 px-5 py-14 md:flex-row md:items-center md:justify-between md:py-16">
                        <h2 className="font-display text-[26px] md:text-[32px]">Siap masuk studio?</h2>
                        <RButton asChild variant="white" className="sm:w-auto sm:px-7">
                            <Link href="/login">Booking sekarang</Link>
                        </RButton>
                    </div>
                </section>
            </main>

            <footer className="border-t border-border">
                <div className="mx-auto flex max-w-5xl flex-col gap-3 px-5 py-8 text-[15px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
                    <span>© {new Date().getFullYear()} {studio.name}</span>
                    <div className="flex gap-5">
                        <Link href="/schedule" className="hover:text-foreground">Jadwal</Link>
                        <Link href="/login" className="hover:text-foreground">Masuk</Link>
                        <Link href="/register" className="hover:text-foreground">Daftar</Link>
                    </div>
                </div>
            </footer>
        </div>
    );
}
