import { Head, usePage } from '@inertiajs/react';
import RhapsodyLayout from '@/layouts/rhapsody-layout';
import { CustomerHome } from '@/pages/rhapsody/customer-home';
import { HomeScreen } from '@/pages/rhapsody/home-screen';
import { UserRole } from '@/types/user-role';
import type { Auth } from '@/types';

type WelcomeProps = {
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
    const isAdmin =
        props.auth.user?.role === UserRole.Admin || props.auth.user?.role === UserRole.SuperAdmin;

    return (
        <>
            <Head title="RHAPSODY | Music Booking System" />
            {isAdmin ? (
                // Admin dashboard reskin is Phase 2 — keep the existing screen for now.
                <RhapsodyLayout>
                    <HomeScreen serverProps={props} />
                </RhapsodyLayout>
            ) : (
                <RhapsodyLayout showTopbar={false}>
                    <CustomerHome auth={props.auth} />
                </RhapsodyLayout>
            )}
        </>
    );
}
