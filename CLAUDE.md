# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

**Rhapsody Studio** — a recording-studio booking system. Customers book studio
sessions; admins manage schedule/bookings/pricing; a super-admin tier manages
Xendit XenPlatform payouts. Built on the Laravel React starter kit:
**Laravel 13 + Inertia.js + React 19 + TypeScript + Tailwind v4**, SQLite in dev.

> `PRD.md` and `konteks.md` describe an *earlier intended* refactor and are
> largely out of date (e.g. they predate Xendit, the super-admin tier, and the
> current `/bookings` + `/orders` split). Trust the code over those docs.

## Commands

```bash
composer dev          # run everything: php serve + queue + pail logs + vite (use this to develop)
npm run dev           # vite only
npm run build         # production asset build (also regenerates Wayfinder output)

composer test         # full gate: config:clear + pint --test + phpstan + artisan test
php artisan test      # tests only
php artisan test --filter StudioBookingTest   # single test class/method
composer lint         # pint --parallel (apply)   | composer lint:check to verify only
composer types:check  # phpstan (larastan, level in phpstan.neon)
npm run lint          # eslint --fix               | npm run types:check for tsc
npm run format        # prettier over resources/
```

Tests run on in-memory SQLite (`phpunit.xml`). `composer ci:check` is the
JS-side gate (eslint + prettier + tsc + php test).

## Architecture

### Request flow
Routes (`routes/web.php`) → Controllers → `Inertia::render('page/name', $props)`
→ React page under `resources/js/pages/`. There is no REST API; the frontend
consumes Inertia props and posts back via Wayfinder actions.

### Wayfinder (generated — do not hand-edit)
`resources/js/routes/**`, `resources/js/actions/**`, and `resources/js/wayfinder/`
are generated from PHP routes/controllers by the Vite Wayfinder plugin on every
`dev`/`build`. Edit routes/controllers in PHP, then rebuild; never edit the
generated TS. Pages import typed route helpers from these.

### Roles & authorization (three tiers)
`App\Enums\UserRole`: `super_admin`, `admin`, `customer`. `User::isAdmin()` is
true for **both** admin and super_admin; `isSuperAdmin()` is super-admin only.
Enforced by route middleware, not policies:
- `EnsureAdmin` — admin area (reports, payment methods, studio data, slot blocks, notification logs)
- `EnsureSuperAdmin` — XenPlatform financials (clients, fee rules, platform wallet, withdrawals)
- `EnsureTeamMembership` — wraps *all* authed app routes (starter-kit teams)
- `CheckRole` (alias `role`) — generic single-role gate, rarely used directly

Booking CRUD routes are shared between customer/admin; ownership/role checks live
**inside** `Bookings\BookingController`.

### Payments — Xendit XenPlatform (split payments)
`PaymentService` orchestrates: on booking it creates a `Payment`, computes a
platform fee from the matching `PlatformFeeRule`, and (if `XenditClient::isConfigured()`)
opens a Xendit invoice against the client's sub-account with a split rule.
Payment confirmation arrives at the public `POST /webhooks/xendit`
(`WebhookController@xendit`, verified by callback token) → `PaymentService::markAsPaid`
(locks the row, flips booking status, writes a `PlatformWalletLedgerEntry`).
`PlatformWalletService` + `PlatformWithdrawal` handle payouts. All Xendit config
is in `config/xendit.php`; the app runs fine with Xendit unconfigured (that path
is simply skipped).

### Booking schedule & slots
`BookingSchedule` service computes end time, hourly/equipment pricing, and
available slots from a `StudioSetting` row. `Booking` auto-generates its `code`
(`RHP-ymd-XXXXX`) and recomputes `active_slot_key` on every save for slot-collision
detection; `held_until` supports temporary holds. Admins can block slots via `SlotBlock`.

### WhatsApp notifications (Fonnte)
`BookingWhatsApp` builds messages, dispatched async via the `SendFonnteMessage`
job → `FonnteClient`, logged to `NotificationLog`. Phone/WhatsApp numbers are
normalized through `App\Support\WhatsAppNumber` (mutators on `User` and `Booking`).

### Frontend layout resolution
`resources/js/app.tsx` picks the layout by page name: `bookings/schedule/reports/admin/*`
pages render their **own** full-page chrome (resolver returns `null`); `auth/*` →
`AuthLayout`; `settings/*` and `teams/*` → `[RhapsodyLayout, SettingsLayout]`;
everything else → `RhapsodyLayout`. Nav items and studio/seed display data live in
`resources/js/lib/rhapsody-data.ts`. shadcn/ui (new-york style) components in
`components/ui`; app-specific pieces in `components/rhapsody` and `layouts/rhapsody`.

## Conventions & gotchas

- **Built assets are committed.** `public/build/` is tracked in git — run
  `npm run build` and commit it when you change frontend code (the deploy pulls it).
- **Chisel markers.** This is a Laravel Chisel starter kit; `/* @chisel-... */`
  comment markers (e.g. `@chisel-2fa`) in PHP are feature toggles managed by
  `chisel.php` / `php artisan install:features`. Leave them intact.
- **Enums everywhere.** Status/type fields are backed enums in `app/Enums/`
  (`BookingStatus`, `PaymentStatus`, `PaymentGatewayStatus`, `SplitStatus`, etc.)
  and cast on the models — use the enum, not raw strings.
- **PHP attributes for model metadata.** Models use `#[Fillable([...])]` /
  `#[Hidden([...])]` attributes (Laravel 13) rather than `$fillable` properties.

## Deployment

Production is Docker on a VPS (Caddy → Nginx → PHP-FPM + MySQL + queue worker +
scheduler); see `DEPLOY_VPS_DOCKER.md`. cPanel path is `DEPLOY_CPANEL.md`.
**Production requires PHP 8.4** despite `composer.json` saying `^8.3` — locked
Symfony 8.x deps need 8.4.1. Use `docker-compose.prod.yml` (not the dev
`docker-compose.yml`). Seeders (`db:seed`) create an admin from `ADMIN_*` env and
a demo customer.
