import { RhapsodyBottomNav } from '@/layouts/rhapsody/rhapsody-bottom-nav';
import { RhapsodySidebar } from '@/layouts/rhapsody/rhapsody-sidebar';
import { RhapsodyTopbar } from '@/layouts/rhapsody/rhapsody-topbar';

type RhapsodyLayoutProps = {
    children: React.ReactNode;
    /** Screens that render their own header (hero / `.atas`) hide the global topbar. */
    showTopbar?: boolean;
};

export default function RhapsodyLayout({ children, showTopbar = true }: RhapsodyLayoutProps) {
    return (
        <div className="min-h-screen bg-canvas text-foreground antialiased">
            <div className="mx-auto flex min-h-screen w-full max-w-[1440px]">
                <RhapsodySidebar />

                {/* Prototype phone frame: a centered white column on the canvas. */}
                <div className="flex min-w-0 flex-1 flex-col items-center">
                    <div className="flex min-h-screen w-full max-w-[480px] flex-col bg-background lg:border-x lg:border-border">
                        {showTopbar && <RhapsodyTopbar />}

                        <main className="flex flex-1 flex-col pb-24 lg:pb-0">{children}</main>
                    </div>
                </div>
            </div>

            <RhapsodyBottomNav />
        </div>
    );
}
