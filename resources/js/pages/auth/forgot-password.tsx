import { Form, Head } from '@inertiajs/react';
import TextLink from '@/components/text-link';
import { ErrorBox, Field, RButton, RInput } from '@/components/rhapsody/ui';
import { login } from '@/routes';
import { email } from '@/routes/password';

export default function ForgotPassword({ status }: { status?: string }) {
    return (
        <>
            <Head title="Lupa password" />

            <div className="flex flex-col gap-5">
                {status && <ErrorBox className="border-success text-success">{status}</ErrorBox>}

                <Form {...email.form()} className="flex flex-col gap-5">
                    {({ processing, errors }) => (
                        <>
                            <Field label="Email" htmlFor="email" error={errors.email}>
                                <RInput
                                    id="email"
                                    type="email"
                                    name="email"
                                    autoComplete="off"
                                    autoFocus
                                    placeholder="email@example.com"
                                />
                            </Field>

                            <RButton disabled={processing} data-test="email-password-reset-link-button">
                                {processing ? 'Mengirim' : 'Kirim tautan reset'}
                            </RButton>
                        </>
                    )}
                </Form>

                <p className="text-center text-[15px] text-muted-foreground">
                    Atau, kembali ke <TextLink href={login()}>masuk</TextLink>
                </p>
            </div>
        </>
    );
}

ForgotPassword.layout = {
    title: 'Lupa password',
    description: 'Masukkan email untuk menerima tautan reset password.',
};
