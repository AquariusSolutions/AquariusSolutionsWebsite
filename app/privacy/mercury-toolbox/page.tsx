import type { Metadata } from "next";
import Link from "next/link";
import { AquariusGlyph } from "../../components/aquarius-glyph";
import { BrandMark } from "../../components/brand-mark";

const EFFECTIVE_DATE = "November 26, 2026";
const CONTACT_EMAIL = "info@aquariussolutions.com.do";

const DESCRIPTION =
  "Mercury - ToolBox collects no personal data. Why it asks for location, camera, microphone and activity permissions.";

export const metadata: Metadata = {
  title: "Mercury - ToolBox Privacy Policy",
  description: DESCRIPTION,
  alternates: { canonical: "/privacy/mercury-toolbox" },
  openGraph: {
    type: "article",
    url: "/privacy/mercury-toolbox",
    title: "Mercury - ToolBox Privacy Policy · Aquarius Solutions",
    description: DESCRIPTION,
  },
};

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-10">
      <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
        {title}
      </h2>
      <div className="mt-3 space-y-3 text-[15px] leading-7 text-white/65">
        {children}
      </div>
    </section>
  );
}

export default function MercuryToolboxPrivacy() {
  return (
    <div className="relative flex flex-1 flex-col overflow-hidden bg-[#0b0c0f] text-foreground">
      {/* subtle background glow, consistent with the home page */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/4 h-[30rem] w-[30rem] rounded-full bg-royal/30 blur-[130px]" />
        <div className="absolute -right-40 top-1/3 h-[26rem] w-[26rem] rounded-full bg-pearl/15 blur-[120px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(43,95,214,0.14),transparent_60%)]" />
      </div>

      {/* Nav */}
      <header className="sticky top-0 z-50 backdrop-blur-md">
        <nav className="mx-auto flex w-full max-w-3xl items-center justify-between px-6 py-5">
          <Link
            href="/"
            className="flex items-center gap-2 text-lg font-semibold tracking-tight"
          >
            <BrandMark priority className="drop-shadow-[0_0_10px_rgba(207,225,227,0.35)]" />
            Aquarius&nbsp;Solutions
          </Link>
          <Link
            href="/"
            className="text-sm text-white/60 transition-colors hover:text-white"
          >
            ← Back home
          </Link>
        </nav>
      </header>

      <main className="relative z-10 mx-auto w-full max-w-3xl flex-1 px-6 py-16">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Mercury - ToolBox Privacy Policy
        </h1>
        <p className="mt-4 text-white/50">Effective {EFFECTIVE_DATE}</p>

        <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-[15px] leading-7 text-white/65 backdrop-blur-sm">
          <strong className="text-foreground">Mercury - ToolBox</strong> is
          published by{" "}
          <strong className="text-foreground">Aquarius Solutions, S.R.L.</strong>{" "}
          It does not collect, store on any server, or share personal data.
          There are no accounts, analytics, or ads.
        </div>

        <Section title="1. Permissions and why we ask">
          <p>
            The app asks for a permission only to make a tool work, and only
            while you use that tool. Everything is processed on your device.
          </p>
          <ul className="ml-5 list-disc space-y-2">
            <li>
              <strong className="text-foreground">Location</strong> — compass
              (true north), altitude, speedometer, land area, and sun &amp;
              moon. Never sent anywhere.
            </li>
            <li>
              <strong className="text-foreground">Camera</strong> —
              flashlight, Morse code, magnifier, mirror, and QR scanner. Images
              are not saved or sent.
            </li>
            <li>
              <strong className="text-foreground">Microphone</strong> — sound
              meter and tuner. Sound is analyzed live; audio is not recorded,
              saved, or sent.
            </li>
            <li>
              <strong className="text-foreground">
                Physical activity / motion
              </strong>{" "}
              — step counter, level, vibration meter, and shake-to-roll.
            </li>
            <li>
              <strong className="text-foreground">
                Background audio (foreground service)
              </strong>{" "}
              — keeps the metronome playing while the app is in the background
              or the screen is locked, with a notification you can use to stop
              it.
            </li>
          </ul>
        </Section>

        <Section title="2. Data stored on your device">
          <p>
            Settings and tool data — theme, units, calibrations, timers, the
            counter, and world clock cities — are stored only on your device
            and are removed when you uninstall the app.
          </p>
        </Section>

        <Section title="3. Sharing">
          <p>
            We do not sell, share, or transfer any data, because the app does
            not send any data off your device.
          </p>
        </Section>

        <Section title="4. Children">
          <p>
            The app is a general-purpose utility and is not directed to
            children under 13. It collects no personal data from anyone.
          </p>
        </Section>

        <Section title="5. Changes">
          <p>
            If this policy changes, we will update the &ldquo;Effective&rdquo;
            date above.
          </p>
        </Section>

        <Section title="6. Contact">
          <p>
            Questions? Contact us at{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-pearl underline-offset-4 hover:underline"
            >
              {CONTACT_EMAIL}
            </a>
            . Our general{" "}
            <Link
              href="/privacy"
              className="text-pearl underline-offset-4 hover:underline"
            >
              Privacy Policy
            </Link>{" "}
            covers our website and other apps.
          </p>
        </Section>

        <h2 className="mt-16 text-3xl font-semibold tracking-tight">
          Política de privacidad (Español)
        </h2>
        <div className="mt-6 space-y-3 text-[15px] leading-7 text-white/65">
          <p>
            Mercury - ToolBox, de Aquarius Solutions, S.R.L., no recopila, no
            guarda en ningún servidor y no comparte datos personales. No hay
            cuentas, analíticas ni anuncios.
          </p>
          <p>
            La app solo pide permisos para que una herramienta funcione, y solo
            mientras la usas: ubicación (brújula, altitud, velocímetro, área y
            sol y luna), cámara (linterna, Morse, lupa, espejo y escáner QR;
            las imágenes no se guardan ni se envían), micrófono (sonómetro y
            afinador; el audio no se graba ni se envía), actividad física
            (podómetro, nivel, vibrómetro) y audio en segundo plano (para que
            el metrónomo siga sonando con la pantalla bloqueada).
          </p>
          <p>
            Los ajustes y datos de las herramientas se guardan solo en tu
            dispositivo y se eliminan al desinstalar la app. Contacto:{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-pearl underline-offset-4 hover:underline"
            >
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </div>
      </main>

      <footer className="border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex w-full max-w-3xl flex-col items-center justify-between gap-3 text-sm text-white/40 sm:flex-row">
          <span className="flex items-center gap-2">
            <AquariusGlyph className="text-pearl" /> Aquarius Solutions, S.R.L.
          </span>
          <span>© {new Date().getFullYear()} — Ideas that soar.</span>
        </div>
      </footer>
    </div>
  );
}
