import { Head, usePage } from '@inertiajs/react';
import RhapsodyLayout from '@/layouts/rhapsody-layout';
import Landing from '@/pages/landing';
import { CustomerHome } from '@/pages/rhapsody/customer-home';
import { HomeScreen } from '@/pages/rhapsody/home-screen';
import { UserRole } from '@/types/user-role';
import type { Auth } from '@/types';

type WelcomeProps = {
    studio: {
        name: string;
        opensAt: string;
        closesAt: string;
        hourlyRate: number;
        slotDurationMinutes: number;
    };
    scheduleSlots?: Array<{
        time: string;
        endsAt: string;
        available: boolean;
        price: string;
        statusLabel?: string;
    }>;
    bookings?: Array<{
        code: string;
        customerName: string;
        bookingDate: string;
        startsAt: string;
        endsAt: string;
        totalPrice: number;
        status: string;
        statusLabel: string;
        paymentStatus: string;
        paymentStatusLabel: string;
        notes: string | null;
    }>;
    stats?: {
        totalBookings: number;
        pendingBookings: number;
        confirmedBookings: number;
        paidBookings: number;
    };
    auth: Auth;
};

export default function Welcome() {
    const props = usePage<WelcomeProps>().props;
    const role = props.auth.user?.role;

    // Guests get the marketing landing; it renders its own full-page chrome.
    if (!props.auth.user) {
        return <Landing studio={props.studio} />;
    }

    if (role === UserRole.Admin || role === UserRole.SuperAdmin) {
        // Admin dashboard reskin is Phase 2 — keep the existing screen for now.
        return (
            <>
                <Head title="RHAPSODY | Dashboard" />
                <RhapsodyLayout>
                    <HomeScreen serverProps={props} />
                </RhapsodyLayout>
            </>
        );
    }

    return (
        <>
            <Head title="RHAPSODY | Beranda" />
            <RhapsodyLayout showTopbar={false}>
                <CustomerHome auth={props.auth} bookings={props.bookings ?? []} />
            </RhapsodyLayout>
        </>
    );
}
