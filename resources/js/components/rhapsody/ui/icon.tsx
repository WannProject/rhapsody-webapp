import { cn } from '@/lib/utils';

// Stroke icon set ported from the prototype (docs/.../util.js `P{}`). Rendered as
// currentColor strokes so they inherit text color on any surface.
const PATHS = {
    kiri: 'M15 5l-7 7 7 7',
    kanan: 'M9 5l7 7-7 7',
    grafik: 'M5 20V11M12 20V4M19 20v-6',
    kal: 'M4 10h16M8 3v4M16 3v4',
    chat: 'M4 5h16v11H11l-5 4v-4H4z',
    keluar: 'M10 4H5v16h5M14 8l4 4-4 4M18 12H9',
    foto: 'M4 15l5-4 4 3 3-2 4 3',
    orang: '',
    studio: 'M6 21V4h12v17M3 21h18M14 12v1',
    colok: 'M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4',
    kirim: 'M4 12h15M13 6l6 6-6 6',
    naik: 'M12 16V5M7 10l5-5 5 5M4 16v3h16v-3',
    home: 'M4 11l8-7 8 7M6 10v10h12V10',
    rupiah: 'M8 6h5a3 3 0 0 1 0 6H8m0 0v6m0-9h8',
    cek: 'M5 12l5 5 9-11',
} as const;

// A few icons need extra sub-shapes beyond a single path.
const EXTRA: Partial<Record<IconName, string>> = {
    kal: '<rect x="4" y="5" width="16" height="15" rx="2"/>',
    foto: '<rect x="4" y="6" width="16" height="12" rx="1"/>',
    orang: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>',
};

export type IconName = keyof typeof PATHS;

export function Icon({
    name,
    className,
    size = 24,
}: {
    name: IconName;
    className?: string;
    size?: number;
}) {
    return (
        <svg
            viewBox="0 0 24 24"
            width={size}
            height={size}
            aria-hidden="true"
            className={cn('shrink-0', className)}
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            dangerouslySetInnerHTML={{
                __html: (EXTRA[name] ?? '') + (PATHS[name] ? `<path d="${PATHS[name]}"/>` : ''),
            }}
        />
    );
}
