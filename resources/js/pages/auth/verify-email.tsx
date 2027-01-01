import { Form, Head } from '@inertiajs/react';
import TextLink from '@/components/text-link';
import { ErrorBox, RButton } from '@/components/rhapsody/ui';
import { logout } from '@/routes';
import { send } from '@/routes/verification';

export default function VerifyEmail({ status }: { status?: string }) {
    return (
        <>
            <Head title="Verifikasi email" />

            {status === 'verification-link-sent' && (
                <ErrorBox className="mb-5 border-success text-success">
                    Tautan verifikasi baru sudah dikirim ke email yang kamu daftarkan.
                </ErrorBox>
            )}

            <Form {...send.form()} className="flex flex-col gap-4">
                {({ processing }) => (
                    <>
                        <RButton variant="ghost" disabled={processing}>
                            {processing ? 'Mengirim' : 'Kirim ulang email verifikasi'}
                        </RButton>

                        <TextLink href={logout()} className="mx-auto block text-[15px]">
                            Keluar
                        </TextLink>
                    </>
                )}
            </Form>
        </>
    );
}

VerifyEmail.layout = {
    title: 'Verifikasi email',
    description: 'Klik tautan yang kami kirim ke emailmu untuk verifikasi.',
};
