import { router, useForm } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import {
    Bawah,
    Card,
    Cap,
    Field,
    Icon,
    Isi,
    Notice,
    Panel,
    Pill,
    RButton,
    RInput,
    RTextarea,
    Screen,
    ScreenHeader,
} from '@/components/rhapsody/ui';
import { geser, hariIni, HARI_PENDEK, rp, tglPanjang } from '@/lib/format';
import type { Auth } from '@/types';

type Slot = {
    time: string;
    endsAt: string;
    available: boolean;
    price: string;
    status: 'available' | 'held' | 'booked' | 'blocked';
    statusLabel: string;
};
type EquipmentOption = {
    id: number;
    name: string;
    category: string;
    stock: number;
    additionalPrice: number;
    isMicrophone: boolean;
};
type PaymentMethodItem = {
    id: number;
    type: string;
    typeLabel: string;
    name: string;
    instructions: string | null;
};
type Studio = {
    name: string;
    opensAt: string;
    closesAt: string;
    slotDurationMinutes: number;
    hourlyRate: number;
};

type Step = 'layanan' | 'jadwal' | 'alat' | 'data' | 'bayar';

// Services are a presentation-only concept (no backend field), recorded into notes.
const LAYANAN = [
    { name: 'Booking studio', desc: 'Sewa ruang per jam untuk latihan atau rekaman mandiri.' },
    { name: 'Live recording', desc: 'Satu band main bareng, direkam dalam satu sesi.' },
    { name: 'Recording', desc: 'Rekam per track untuk hasil yang lebih rapi.' },
    { name: 'Production music', desc: 'Dari aransemen sampai mixing bareng tim studio.' },
];

export function CustomerBookingWizard({
    auth,
    selectedDate,
    scheduleSlots,
    paymentMethods,
    equipments,
    studio,
}: {
    auth: Auth;
    selectedDate: string;
    scheduleSlots: Slot[];
    paymentMethods: PaymentMethodItem[];
    equipments: EquipmentOption[];
    studio: Studio;
}) {
    const [step, setStep] = useState<Step>('layanan');
    const [service, setService] = useState('');
    const [weekOffset, setWeekOffset] = useState(0);
    const [selectedTime, setSelectedTime] = useState('');
    const [equipment, setEquipment] = useState<Record<number, number>>({});

    const form = useForm<{
        booking_date: string;
        starts_at: string;
        payment_method_id: string;
        customer_phone: string;
        notes: string;
        customer_equipment_notes: string;
    }>({
        booking_date: selectedDate,
        starts_at: '',
        payment_method_id: paymentMethods[0] ? String(paymentMethods[0].id) : '',
        customer_phone: auth.user.whatsapp_number ?? auth.user.phone ?? '',
        notes: '',
        customer_equipment_notes: '',
    });

    const basePrice = Math.round(studio.hourlyRate * (studio.slotDurationMinutes / 60));
    const selectedEquipments = equipments.filter((e) => (equipment[e.id] ?? 0) > 0);
    const additionalPrice = selectedEquipments.reduce((t, e) => t + e.additionalPrice, 0);
    const totalPrice = basePrice + additionalPrice;
    const selectedSlot = scheduleSlots.find((s) => s.time === selectedTime) ?? null;

    const today = hariIni();
    const weekDays = useMemo(() => {
        const start = geser(today, weekOffset * 7);

        return Array.from({ length: 7 }, (_, i) => geser(start, i));
    }, [today, weekOffset]);

    const goToDate = (date: string) => {
        setSelectedTime('');
        router.get(
            '/bookings',
            { date },
            {
                only: ['scheduleSlots', 'slotBlocks', 'selectedDate'],
                preserveState: true,
                preserveScroll: true,
                replace: true,
            },
        );
    };

    const toggleEquipment = (id: number) =>
        setEquipment((cur) => {
            const next = { ...cur };

            if (next[id]) {
                delete next[id];
            } else {
                next[id] = 1;
            }

            return next;
        });

    const submit = () => {
        const notes = service
            ? form.data.notes
                ? `Layanan: ${service}. ${form.data.notes}`
                : `Layanan: ${service}`
            : form.data.notes;

        form.transform((data) => ({
            booking_date: selectedDate,
            starts_at: selectedTime,
            payment_method_id: data.payment_method_id,
            customer_phone: data.customer_phone,
            notes,
            customer_equipment_notes: data.customer_equipment_notes,
            equipment,
        }));

        form.post('/bookings', { preserveScroll: true });
    };

    // ---- step 1: service ---------------------------------------------------
    if (step === 'layanan') {
        return (
            <Screen>
                <ScreenHeader title="Pilih layanan" onBack={() => router.visit('/')} />
                <Isi>
                    <h2 className="font-display text-[22px]">Mau pakai layanan apa?</h2>
                    <div className="grid gap-3 sm:grid-cols-2">
                        {LAYANAN.map((s) => (
                            <button
                                key={s.name}
                                type="button"
                                onClick={() => {
                                    setService(s.name);
                                    setStep('jadwal');
                                }}
                                className="flex flex-col gap-1 rounded-[18px] border-[1.5px] border-border bg-background p-5 text-left transition-colors hover:border-primary"
                            >
                                <span className="font-display text-[18px]">{s.name}</span>
                                <span className="text-[15px] text-muted-foreground">{s.desc}</span>
                            </button>
                        ))}
                    </div>
                </Isi>
            </Screen>
        );
    }

    // ---- step 2: schedule --------------------------------------------------
    if (step === 'jadwal') {
        const canNext = !!selectedSlot?.available;

        return (
            <Screen>
                <ScreenHeader title="Pilih jadwal" subtitle="Langkah 1 dari 4" onBack={() => setStep('layanan')} />
                <Isi>
                    <div className="flex items-center justify-between gap-3">
                        <button
                            type="button"
                            aria-label="Minggu sebelumnya"
                            disabled={weekOffset <= 0}
                            onClick={() => setWeekOffset((w) => Math.max(0, w - 1))}
                            className="flex h-11 w-11 items-center justify-center disabled:opacity-35"
                        >
                            <Icon name="kiri" />
                        </button>
                        <b>
                            {weekDays[0].slice(8)}/{weekDays[0].slice(5, 7)} – {weekDays[6].slice(8)}/
                            {weekDays[6].slice(5, 7)}
                        </b>
                        <button
                            type="button"
                            aria-label="Minggu berikutnya"
                            disabled={weekOffset >= 7}
                            onClick={() => setWeekOffset((w) => Math.min(7, w + 1))}
                            className="flex h-11 w-11 items-center justify-center disabled:opacity-35"
                        >
                            <Icon name="kanan" />
                        </button>
                    </div>

                    <div className="grid grid-cols-7 gap-1.5">
                        {weekDays.map((date) => {
                            const past = date < today;
                            const dow = new Date(date + 'T00:00:00Z').getUTCDay();

                            return (
                                <Pill
                                    key={date}
                                    disabled={past}
                                    pressed={date === selectedDate}
                                    onClick={() => goToDate(date)}
                                    className="flex min-h-[64px] flex-col items-center justify-center gap-0 bg-muted"
                                >
                                    <span className="text-[13px] font-medium">{HARI_PENDEK[dow]}</span>
                                    <span className="text-[19px] font-bold">{Number(date.slice(8))}</span>
                                </Pill>
                            );
                        })}
                    </div>

                    <div>
                        <h2>{tglPanjang(selectedDate)}</h2>
                        <p className="text-[15px] text-muted-foreground">Ketuk jam yang kosong.</p>
                    </div>

                    <div className="grid grid-cols-4 gap-2">
                        {scheduleSlots.map((slot) => {
                            const chosen = slot.time === selectedTime;

                            return (
                                <Pill
                                    key={slot.time}
                                    disabled={!slot.available}
                                    pressed={chosen}
                                    onClick={() => setSelectedTime(slot.time)}
                                    className="flex min-h-[60px] flex-col items-center justify-center gap-0 border-primary text-[17px] disabled:border-muted disabled:bg-muted disabled:text-muted-foreground"
                                >
                                    {slot.time}
                                    <span className="text-[14px] font-medium">
                                        {slot.available ? (chosen ? 'Dipilih' : 'Kosong') : slot.statusLabel}
                                    </span>
                                </Pill>
                            );
                        })}
                    </div>
                    {scheduleSlots.length === 0 && (
                        <p className="text-[15px] text-muted-foreground">Tidak ada jam untuk tanggal ini.</p>
                    )}

                    {form.errors.starts_at && (
                        <p className="text-[15px] font-medium text-destructive">{form.errors.starts_at}</p>
                    )}

                    <Bawah>
                        <Notice title={`Harga ${rp(basePrice)} / sesi`}>
                            Pembayaran lewat payment gateway setelah booking dibuat.
                        </Notice>
                        <div className="flex items-center justify-between">
                            <b>{selectedSlot ? `${selectedSlot.time} – ${selectedSlot.endsAt}` : 'Belum ada jam dipilih'}</b>
                            <b className="text-[20px]">{rp(basePrice)}</b>
                        </div>
                        <RButton disabled={!canNext} onClick={() => setStep('alat')}>
                            {canNext ? 'Lanjut pilih alat' : 'Pilih jam dulu'}
                        </RButton>
                    </Bawah>
                </Isi>
            </Screen>
        );
    }

    // ---- step 3: equipment -------------------------------------------------
    if (step === 'alat') {
        return (
            <Screen>
                <ScreenHeader title="Pilih alat" subtitle="Langkah 2 dari 4" onBack={() => setStep('jadwal')} />
                <Isi>
                    <div>
                        <h2>Alat apa yang ingin dipakai?</h2>
                        <p className="text-[15px] text-muted-foreground">
                            Ceklis yang dibutuhkan. Sudah termasuk harga sewa.
                        </p>
                    </div>
                    {equipments.map((eq) => {
                        const on = (equipment[eq.id] ?? 0) > 0;

                        return (
                            <label
                                key={eq.id}
                                className={`flex min-h-[54px] items-center gap-3.5 rounded-xl border-[1.5px] px-4 py-1.5 text-[17px] font-semibold ${
                                    on ? 'border-primary bg-muted' : 'border-[#c2c2be]'
                                }`}
                            >
                                <input
                                    type="checkbox"
                                    checked={on}
                                    onChange={() => toggleEquipment(eq.id)}
                                    className="size-6 shrink-0 accent-[#222]"
                                />
                                <span className="flex-1">{eq.name}</span>
                                <span className="text-[15px] font-medium text-muted-foreground">
                                    {eq.additionalPrice > 0 ? `+${rp(eq.additionalPrice)}` : 'Termasuk'}
                                </span>
                            </label>
                        );
                    })}
                    {equipments.length === 0 && (
                        <p className="text-[15px] text-muted-foreground">Belum ada alat yang tersedia.</p>
                    )}

                    <Field
                        label={
                            <span>
                                Bawa alat sendiri? <span className="text-muted-foreground">(opsional)</span>
                            </span>
                        }
                        htmlFor="customer_equipment_notes"
                    >
                        <RTextarea
                            id="customer_equipment_notes"
                            value={form.data.customer_equipment_notes}
                            onChange={(e) => form.setData('customer_equipment_notes', e.target.value)}
                            maxLength={200}
                            placeholder="Tulis alat yang tidak ada di daftar"
                        />
                    </Field>

                    <Bawah>
                        <b>
                            {selectedEquipments.length
                                ? `${selectedEquipments.length} alat dipilih`
                                : 'Tanpa alat studio'}
                        </b>
                        <RButton onClick={() => setStep('data')}>Lanjut isi data</RButton>
                    </Bawah>
                </Isi>
            </Screen>
        );
    }

    // ---- step 4: customer data --------------------------------------------
    if (step === 'data') {
        const phoneOk = /^(0|62)8\d{7,12}$/.test(form.data.customer_phone.replace(/\D/g, ''));

        return (
            <Screen>
                <ScreenHeader title="Data pemesan" subtitle="Langkah 3 dari 4" onBack={() => setStep('alat')} />
                <Isi>
                    <Panel className="flex items-start justify-between gap-4">
                        <div>
                            <h2>{service || 'Booking studio'}</h2>
                            {tglPanjang(selectedDate)}
                            <br />
                            {selectedSlot ? `${selectedSlot.time} – ${selectedSlot.endsAt}` : ''}
                            <p className="text-[15px] text-muted-foreground">
                                {selectedEquipments.map((e) => e.name).join(', ') || 'Tanpa alat'}
                            </p>
                        </div>
                        <b className="text-[18px]">{rp(totalPrice)}</b>
                    </Panel>

                    <Field label="Nama">
                        <RInput value={auth.user.name} readOnly className="bg-muted" />
                    </Field>
                    {auth.user.band_name && (
                        <Field label="Nama band">
                            <RInput value={auth.user.band_name} readOnly className="bg-muted" />
                        </Field>
                    )}
                    <Field label="No. WhatsApp" htmlFor="customer_phone" error={form.errors.customer_phone}>
                        <RInput
                            id="customer_phone"
                            type="tel"
                            value={form.data.customer_phone}
                            onChange={(e) => form.setData('customer_phone', e.target.value)}
                            placeholder="08xx"
                        />
                    </Field>
                    <Field label={<span>Catatan <span className="text-muted-foreground">(opsional)</span></span>} htmlFor="notes">
                        <RTextarea
                            id="notes"
                            value={form.data.notes}
                            onChange={(e) => form.setData('notes', e.target.value)}
                            maxLength={1000}
                            placeholder="Contoh: recording vocal"
                        />
                    </Field>

                    <Bawah>
                        <RButton disabled={!phoneOk} onClick={() => setStep('bayar')}>
                            {phoneOk ? 'Lanjut ke pembayaran' : 'Lengkapi no. WhatsApp'}
                        </RButton>
                    </Bawah>
                </Isi>
            </Screen>
        );
    }

    // ---- step 5: payment ---------------------------------------------------
    return (
        <Screen>
            <ScreenHeader title="Pembayaran" subtitle="Langkah 4 dari 4" onBack={() => setStep('data')} />
            <Isi>
                <Panel className="flex items-start justify-between gap-4">
                    <div>
                        <h2>{service || 'Booking studio'}</h2>
                        {tglPanjang(selectedDate)}
                        <br />
                        {selectedSlot ? `${selectedSlot.time} – ${selectedSlot.endsAt}` : ''}
                    </div>
                    <b className="text-[18px]">{rp(totalPrice)}</b>
                </Panel>

                <h2>Metode pembayaran</h2>
                <div className="flex flex-col gap-2">
                    {paymentMethods.map((m) => (
                        <Pill
                            key={m.id}
                            pressed={String(m.id) === form.data.payment_method_id}
                            onClick={() => form.setData('payment_method_id', String(m.id))}
                            className="min-h-[54px] justify-start px-4 text-left text-[17px]"
                        >
                            <span className="flex w-full items-center justify-between gap-3">
                                <span>{m.name}</span>
                                <Cap tone={String(m.id) === form.data.payment_method_id ? 'solid' : 'default'}>
                                    {m.typeLabel}
                                </Cap>
                            </span>
                        </Pill>
                    ))}
                    {paymentMethods.length === 0 && (
                        <Card>Belum ada metode pembayaran aktif. Hubungi admin studio.</Card>
                    )}
                </div>
                {form.errors.payment_method_id && (
                    <p className="text-[15px] font-medium text-destructive">{form.errors.payment_method_id}</p>
                )}

                <Bawah>
                    <div className="flex items-center justify-between border-t border-border pt-3">
                        <span className="font-semibold text-muted-foreground">Total pembayaran</span>
                        <span className="font-display text-[20px]">{rp(totalPrice)}</span>
                    </div>
                    <p className="text-[15px] text-muted-foreground">
                        Anda akan diarahkan ke halaman pembayaran untuk menyelesaikan transaksi.
                    </p>
                    <RButton disabled={form.processing || !form.data.payment_method_id} onClick={submit}>
                        {form.processing ? 'Menyimpan' : `Bayar ${rp(totalPrice)}`}
                    </RButton>
                </Bawah>
            </Isi>
        </Screen>
    );
}
