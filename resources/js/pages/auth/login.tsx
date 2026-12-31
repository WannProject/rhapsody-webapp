import { Form, Head } from '@inertiajs/react';
import { useState } from 'react';
import TeamInvitationAlert from '@/components/team-invitation-alert';
import TextLink from '@/components/text-link';
import { ErrorBox, Field, Panel, RButton, RInput, Row } from '@/components/rhapsody/ui';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
/* @chisel-registration */
import { register } from '@/routes';
/* @end-chisel-registration */
import { store } from '@/routes/login';
import { request } from '@/routes/password';
import type { TeamInvitationContext } from '@/types';

type Props = {
    status?: string;
    canResetPassword: boolean;
    teamInvitation?: TeamInvitationContext | null;
    adminCredentials?: { email: string; password: string } | null;
};

const demoCredentials = {
    email: 'customer@rhapsody.test',
    password: 'password',
};

function CredentialsPanel({ title, email, password }: { title: string; email: string; password: string }) {
    return (
        <Panel className="text-[15px]">
            <p className="font-semibold text-foreground">{title}</p>
            <div className="mt-1">
                <Row label="Email">
                    <span className="font-mono">{email}</span>
                </Row>
                <Row label="Password" className="border-b-0">
                    <span className="font-mono">{password}</span>
                </Row>
            </div>
        </Panel>
    );
}

export default function Login({ status, canResetPassword, teamInvitation, adminCredentials }: Props) {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <>
            <Head title="Masuk" />

            {teamInvitation && <TeamInvitationAlert invitation={teamInvitation} action="Log in" />}

            <Form {...store.form()} resetOnSuccess={['password']} className="flex flex-col gap-5">
                {({ processing, errors }) => (
                    <>
                        <CredentialsPanel
                            title="Akun demo untuk mencoba aplikasi"
                            email={demoCredentials.email}
                            password={demoCredentials.password}
                        />

                        {adminCredentials && (
                            <CredentialsPanel
                                title="Akun admin untuk mengelola aplikasi"
                                email={adminCredentials.email}
                                password={adminCredentials.password}
                            />
                        )}

                        <Field label="Email" htmlFor="email" error={errors.email}>
                            <RInput
                                id="email"
                                type="email"
                                name="email"
                                required
                                autoFocus
                                tabIndex={1}
                                autoComplete="email"
                                placeholder="email@example.com"
                            />
                        </Field>

                        <Field
                            label={
                                <span className="flex items-center justify-between">
                                    Password
                                    {canResetPassword && (
                                        <TextLink href={request()} className="text-[15px] font-normal" tabIndex={5}>
                                            Lupa password?
                                        </TextLink>
                                    )}
                                </span>
                            }
                            htmlFor="password"
                            error={errors.password}
                        >
                            <div className="relative">
                                <RInput
                                    id="password"
                                    name="password"
                                    type={showPassword ? 'text' : 'password'}
                                    required
                                    tabIndex={2}
                                    autoComplete="current-password"
                                    placeholder="Password"
                                    className="pr-[76px]"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword((v) => !v)}
                                    className="absolute right-1 top-[3px] h-11 px-2.5 text-[15px] font-semibold"
                                >
                                    {showPassword ? 'Tutup' : 'Lihat'}
                                </button>
                            </div>
                        </Field>

                        <label className="flex items-center gap-3">
                            <Checkbox id="remember" name="remember" tabIndex={3} />
                            <Label htmlFor="remember" className="text-[15px] text-muted-foreground">
                                Ingat saya
                            </Label>
                        </label>

                        <RButton type="submit" tabIndex={4} disabled={processing} data-test="login-button">
                            {processing ? 'Memeriksa' : 'Masuk'}
                        </RButton>

                        {status && <ErrorBox className="border-success text-success">{status}</ErrorBox>}

                        {/* @chisel-registration */}
                        <p className="text-center text-[15px] text-muted-foreground">
                            Belum punya akun?{' '}
                            <TextLink
                                href={register({ query: { invitation: teamInvitation?.code } })}
                                data-test="register-link"
                                tabIndex={5}
                            >
                                Daftar
                            </TextLink>
                        </p>
                        {/* @end-chisel-registration */}
                    </>
                )}
            </Form>
        </>
    );
}

Login.layout = {
    title: 'Masuk',
    description: 'Untuk customer, admin, dan superadmin.',
};
