import { Form, Head } from '@inertiajs/react';
import { PasswordField, RButton } from '@/components/rhapsody/ui';
import { store } from '@/routes/password/confirm';

export default function ConfirmPassword() {
    return (
        <>
            <Head title="Konfirmasi password" />

            <Form {...store.form()} resetOnSuccess={['password']} className="flex flex-col gap-5">
                {({ processing, errors }) => (
                    <>
                        <PasswordField
                            id="password"
                            label="Password"
                            autoComplete="current-password"
                            autoFocus
                            error={errors.password}
                        />

                        <RButton disabled={processing} data-test="confirm-password-button">
                            {processing ? 'Memeriksa' : 'Konfirmasi password'}
                        </RButton>
                    </>
                )}
            </Form>
        </>
    );
}

ConfirmPassword.layout = {
    title: 'Konfirmasi password',
    description: 'Ini area aman. Konfirmasi password sebelum melanjutkan.',
};
