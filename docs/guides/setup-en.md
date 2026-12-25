# Set up HoopLab with your own accounts (English summary)

This is a short English summary of [kurulum.md](kurulum.md), the full guide in Turkish. HoopLab has no central service: the database lives in your own Supabase project and Google Health access in your own Google Cloud project, so the data, quotas and any costs are yours.

**The wizard, the app and most console output are in Turkish.** This page tells you what the labels and prompts mean.

To try the app without setting anything up, tap **Demoyu aç** ("open the demo") on the sign-in screen. It uses synthetic data and no server.

## What it costs

Supabase and Google Cloud work on their free plans. The AI coach is optional and pay-as-you-go; the owner measured a few US dollars a month. The Apple Developer Program (99 USD a year) is needed only for TestFlight. The PWA can be hosted on a free plan. Prices change; sources and dates are in [COSTS](../COSTS.md) (Turkish).

Details: [Ne kadar tutar?](kurulum.md#ne-kadar-tutar)

## What you need

- Git and Node.js 22 or newer
- A Supabase account (free plan; at most 2 active free projects per account)
- The Google account your Fitbit device is linked to
- An iPhone with **Expo Go** from the App Store
- Optional, for the AI coach: an Anthropic Console account and API key ([platform.claude.com](https://platform.claude.com)). It is billed separately from a Claude subscription.

On Windows, if PowerShell says "running scripts is disabled", use `npm.cmd` and `npx.cmd`.

Details: [Gerekenler](kurulum.md#gerekenler)

## 1. Get the code and create the projects

```bash
git clone https://github.com/emir-eid/hooplab.git
cd hooplab
npm install
```

**Supabase:** create a project at [supabase.com/dashboard](https://supabase.com/dashboard) (**New project**; save the database password in a password manager), then run `npx supabase login` once. That login has full access to all projects in your account; run `npx supabase logout` on a shared computer.

Details: [Repo](kurulum.md#1-repo), [Supabase projesi](kurulum.md#2-supabase-projesi)

## 2. Google Cloud OAuth client

Follow sections 1 to 4a of the [Google Health guide](google-health-baglantisi.md) (Turkish): create a project, enable the Google Health API, set up the OAuth consent screen (Testing mode, add yourself as a test user) and create a **Web application** client (not Desktop). The authorised redirect URI is:

```
https://<your-supabase-project-ref>.supabase.co/functions/v1/ghealth-callback
```

The project ref is under Project Settings → General; the wizard also prints the exact address. Download the client's JSON file and keep it **outside the repository**: it contains the client secret.

Details: [Google Cloud](kurulum.md#3-google-cloud-fitbit-verisi-için)

## 3. Run the setup wizard

```bash
npm run setup -- --google-json <path-to-the-downloaded-json>
```

It checks the current state, then installs what is missing, asking before changes. Answer yes with `e` (or `y`).

| Label | Meaning |
|---|---|
| `tamam` | done |
| `kurulacak` | the wizard will install it |
| `senin adımın` | your step, in a web console |
| `bekliyor` | waiting for an earlier step |
| `atlandı` | optional part not set up (not an error) |

What it asks for:

- which Supabase project to link (by number)
- optionally, the Anthropic API key (hidden input; empty leaves the coach off)
- optionally, your PWA address (empty means no PWA)
- the Google JSON path, if you did not pass it
- yes or no before each change

It writes the app's connection values to `apps/mobile/.env.local` (publishable key only), applies the database schema, stores the server secrets, generates the Web Push keys (backup in `../private/push/vapid.json`, outside the repository) and deploys the Edge Functions. Docker is not required. You can run it again at any time.

Details: [Kurulum sihirbazı](kurulum.md#4-kurulum-sihirbazı)

## 4. Your steps

The wizard lists them under "Senin yapman gerekenler". For a new project they are usually:

1. **Create your sign-in user:** Supabase dashboard → Authentication → Users → **Add user → Create new user**, with **Auto Confirm User** ticked.
2. **Turn off sign-ups:** Authentication → Sign In / Providers → **Allow new users to sign up** off. Otherwise anyone who finds your project address can create an account. Keep the email provider itself enabled.
3. **Fix the Google redirect URI** if the wizard reports a different one, then download the JSON again.

Then verify. This command changes nothing:

```bash
npm run setup:check
```

Every item should be `tamam`, or `atlandı` for optional parts you skipped.

Details: [Senin adımların](kurulum.md#5-senin-adımların)

## 5. Open the app with Expo Go

```bash
npm run mobile
```

1. Scan the QR code with the iPhone camera (same Wi-Fi). On a different network: once `npm i -g @expo/ngrok@4.1.3`, then `npm run mobile:tunnel` and open the printed `exp://…` link on the phone.
2. Sign in with the user you created.
3. **Ben → Google Health → Google Health'e bağlan** ("Me → Google Health → Connect"). On "Google hasn't verified this app" choose **Advanced → Go to …** and allow all requested permissions.

The last 90 days arrive within a few minutes, then it syncs hourly. Expo Go works only while your computer is running.

In Testing mode Google drops the permission every 7 days (tap **Yeniden bağlan**, "Reconnect"); publishing the OAuth app "In production" removes that limit.

Details: [Uygulama](kurulum.md#6-uygulama), [Haftalık](kurulum.md#haftalık), [Sorun giderme](kurulum.md#sorun-giderme) (troubleshooting)

## Optional: PWA (home screen, no computer)

After the wizard has finished:

1. `npm run pwa:build` produces static files in `apps/mobile/dist-pwa`.
2. Publish them over `https` at the root of a domain. Vercel example, from the repository root:

   ```bash
   npx vercel login
   npx vercel project add <project-name>
   npx vercel deploy apps/mobile/dist-pwa --project <project-name> --prod --yes
   ```

   Other static hosts work too, but you must make extensionless URLs resolve to their `.html` files. The address is public, so keep sign-ups off.
3. Put `HOOPLAB_PWA_ORIGIN=https://<your-pwa-address>` in `apps/mobile/.env.local` and run `npm run setup` again. It sets the address Google sign-in returns to. Nothing changes in the Google client.
4. On the iPhone open the address in Safari → Share → **Add to Home Screen**, then open it from that icon.
5. For notifications (iOS 16.4 or later): **Ben → Bildirimler**, then **Deneme bildirimi gönder** to send a test.

The PWA has no haptics. Details: [PWA](kurulum.md#isteğe-bağlı-pwa-iphoneda-ana-ekrandan-bilgisayarsız)

## Optional: TestFlight

Needs an Apple Developer Program membership and an Expo account; no Mac. Run EAS commands as `npm run eas -- <command>`.

1. `npm run eas -- login`, then `npm run eas -- init`.
2. Move the project ID and owner that `init` wrote into `apps/mobile/app.json` to `apps/mobile/.env.local` (`HOOPLAB_EAS_PROJECT_ID`, `HOOPLAB_EAS_OWNER`) and delete them from `app.json`. Add your own `HOOPLAB_IOS_BUNDLE_ID`.
3. Create the same three values and the two `EXPO_PUBLIC_SUPABASE_*` values as EAS "production" environment variables (`npm run eas -- env:create`).
4. First build, interactive, in your own terminal (it asks for your Apple sign-in): `npm run eas -- build --platform ios --profile production --auto-submit`
5. Save the printed "ASC App ID" as `HOOPLAB_ASC_APP_ID`; later submissions can add `--non-interactive`.
6. Install from the TestFlight app. A build expires after 90 days.

Details: [TestFlight](kurulum.md#isteğe-bağlı-testflight-ile-kalıcı-kurulum)
