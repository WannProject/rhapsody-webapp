import { Form, Head } from '@inertiajs/react';
import { Field, PasswordField, RButton, RInput } from '@/components/rhapsody/ui';
import { update } from '@/routes/password';

type Props = {
    token: string;
    email: string;
    passwordRules: string;
};

export default function ResetPassword({ token, email }: Props) {
    return (
        <>
            <Head title="Reset password" />

            <Form
                {...update.form()}
                transform={(data) => ({ ...data, token, email })}
                resetOnSuccess={['password', 'password_confirmation']}
                className="flex flex-col gap-5"
            >
                {({ processing, errors }) => (
                    <>
                        <Field label="Email" htmlFor="email" error={errors.email}>
                            <RInput
                                id="email"
                                type="email"
                                name="email"
                                autoComplete="email"
                                value={email}
                                readOnly
                                className="bg-muted"
                            />
                        </Field>

                        <PasswordField
                            id="password"
                            label="Password baru"
                            autoComplete="new-password"
                            autoFocus
                            error={errors.password}
                        />
                        <PasswordField
                            id="password_confirmation"
                            label="Konfirmasi password"
                            autoComplete="new-password"
                            error={errors.password_confirmation}
                        />

                        <RButton type="submit" disabled={processing} data-test="reset-password-button">
                            {processing ? 'Menyimpan' : 'Reset password'}
                        </RButton>
                    </>
                )}
            </Form>
        </>
    );
}

ResetPassword.layout = {
    title: 'Reset password',
    description: 'Masukkan password baru Anda.',
};
