// Formatting helpers mirroring the prototype (docs/.../util.js): rupiah, clock,
// and Indonesian long/short dates. The backend sends some pre-formatted strings,
// but client-side flows (the booking wizard) need these too.

const HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const BULAN = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

/** "Rp1.250.000" — thousand-separated rupiah, no decimals. */
export function rp(n: number | null | undefined): string {
    return 'Rp' + String(Math.round(n || 0)).replace(/\B(?=(\d{3})+$)/g, '.');
}

export const dua = (n: number): string => String(n).padStart(2, '0');

/** Hour-of-day (supports past-midnight 24, 25…) → "08.00". */
export const jam = (x: number): string => dua(((x % 24) + 24) % 24) + '.00';

/** Parse a YYYY-MM-DD string as a UTC date (dates only, no timezone drift). */
const urai = (s: string): Date => new Date(s + 'T00:00:00Z');

/** "Senin, 22 Juni 2026" from YYYY-MM-DD. */
export function tglPanjang(s: string): string {
    const d = urai(s);

    return `${HARI[d.getUTCDay()]}, ${d.getUTCDate()} ${BULAN[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

/** "Sen 22 Jun" from YYYY-MM-DD. */
export function tglPendek(s: string): string {
    const d = urai(s);

    return `${HARI[d.getUTCDay()].slice(0, 3)} ${d.getUTCDate()} ${BULAN[d.getUTCMonth()].slice(0, 3)}`;
}

/** Shift a YYYY-MM-DD string by n days. */
export function geser(s: string, n: number): string {
    const d = urai(s);
    d.setUTCDate(d.getUTCDate() + n);

    return d.toISOString().slice(0, 10);
}

/** Today's date as YYYY-MM-DD in WITA (UTC+8). */
export function hariIni(): string {
    return new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10);
}

/** "HH:MM" → integer hour (used by the slot picker). */
export function keJam(hhmm: string): number {
    return parseInt(hhmm.slice(0, 2), 10);
}

export const HARI_PENDEK = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
export { HARI, BULAN };
