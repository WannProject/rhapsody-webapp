import { Form, Head } from '@inertiajs/react';
import TeamInvitationAlert from '@/components/team-invitation-alert';
import TextLink from '@/components/text-link';
import { Field, PasswordField, RButton, RInput } from '@/components/rhapsody/ui';
import { login } from '@/routes';
import { store } from '@/routes/register';
import type { TeamInvitationContext } from '@/types';

type Props = {
    passwordRules: string;
    teamInvitation?: TeamInvitationContext | null;
};

export default function Register({ teamInvitation }: Props) {
    return (
        <>
            <Head title="Daftar" />
            <Form
                {...store.form()}
                resetOnSuccess={['password', 'password_confirmation']}
                disableWhileProcessing
                className="flex flex-col gap-5"
            >
                {({ processing, errors }) => (
                    <>
                        {teamInvitation && <TeamInvitationAlert invitation={teamInvitation} action="Register" />}

                        <Field label="Nama lengkap" htmlFor="name" error={errors.name}>
                            <RInput id="name" name="name" required autoFocus tabIndex={1} autoComplete="name" placeholder="Nama lengkap" />
                        </Field>

                        <Field label="Nama band" htmlFor="band_name" error={errors.band_name}>
                            <RInput id="band_name" name="band_name" required tabIndex={2} placeholder="Nama band" />
                        </Field>

                        <Field
                            label="Nama pemesan"
                            htmlFor="contact_name"
                            hint="Penanggung jawab booking."
                            error={errors.contact_name}
                        >
                            <RInput id="contact_name" name="contact_name" required tabIndex={3} placeholder="Nama penanggung jawab" />
                        </Field>

                        <Field label="Email" htmlFor="email" error={errors.email}>
                            <RInput id="email" type="email" name="email" required tabIndex={4} autoComplete="email" placeholder="email@example.com" />
                        </Field>

                        <Field label="No. WhatsApp" htmlFor="whatsapp_number" error={errors.whatsapp_number}>
                            <RInput id="whatsapp_number" type="tel" name="whatsapp_number" required tabIndex={5} autoComplete="tel" placeholder="08xx" />
                        </Field>

                        <PasswordField
                            id="password"
                            label="Password"
                            tabIndex={6}
                            autoComplete="new-password"
                            error={errors.password}
                        />
                        <PasswordField
                            id="password_confirmation"
                            label="Konfirmasi password"
                            tabIndex={7}
                            autoComplete="new-password"
                            error={errors.password_confirmation}
                        />

                        <RButton type="submit" tabIndex={8} disabled={processing} data-test="register-user-button">
                            {processing ? 'Memproses' : 'Buat akun'}
                        </RButton>

                        <p className="text-center text-[15px] text-muted-foreground">
                            Sudah punya akun?{' '}
                            <TextLink
                                href={teamInvitation ? login.url({ query: { invitation: teamInvitation.code } }) : login()}
                                data-test="team-invitation-login-link"
                                tabIndex={9}
                            >
                                Masuk
                            </TextLink>
                        </p>
                    </>
                )}
            </Form>
        </>
    );
}

Register.layout = {
    title: 'Buat akun',
    description: 'Isi data di bawah untuk mulai booking studio.',
};
