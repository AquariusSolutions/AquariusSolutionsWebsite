import type { Metadata } from "next";
import Link from "next/link";
import { AquariusGlyph } from "../../components/aquarius-glyph";
import { BrandMark } from "../../components/brand-mark";

const EFFECTIVE_DATE = "December 4, 2026";
const CONTACT_EMAIL = "info@aquariussolutions.com.do";

const DESCRIPTION =
  "What Venus Love collects (profile, photos, cycle dates, chats, approximate location), why, who processes it, and how to delete it.";

export const metadata: Metadata = {
  title: "Venus Love Privacy Policy",
  description: DESCRIPTION,
  alternates: { canonical: "/privacy/venus-love" },
  openGraph: {
    type: "article",
    url: "/privacy/venus-love",
    title: "Venus Love Privacy Policy · Aquarius Solutions",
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

export default function VenusLovePrivacy() {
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
          Venus Love Privacy Policy
        </h1>
        <p className="mt-4 text-white/50">Effective {EFFECTIVE_DATE}</p>

        <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-[15px] leading-7 text-white/65 backdrop-blur-sm">
          <strong className="text-foreground">Venus Love</strong> helps couples plan dates and
          stay in sync with her cycle, and lets single adults meet and chat. It
          is published by{" "}
          <strong className="text-foreground">Aquarius Solutions, S.R.L.</strong>{" "}
          We do not sell your data, show ads, or use your data for
          advertising.
        </div>

        <Section title="1. What we collect">
          <ul className="ml-5 list-disc space-y-2">
            <li>
              <strong className="text-foreground">Account</strong> — a guest
              (anonymous) account by default, or your email address, or your
              Google name, email and profile picture if you sign in with
              Google.
            </li>
            <li>
              <strong className="text-foreground">Profile</strong> — the name,
              birthday, gender, relationship status, bio, hobbies, likes and
              what you are looking for that you enter, and up to 5 photos.
            </li>
            <li>
              <strong className="text-foreground">Cycle information</strong> — the
              period start and end dates and cycle settings you or your partner
              enter. This is sensitive health information about a person, so
              it should only be entered with her knowledge and consent.
            </li>
            <li>
              <strong className="text-foreground">Couple data</strong> — date plans,
              notes about your partner, your &ldquo;Love Code&rdquo;,
              birthday and anniversary, your favorite places and places you
              want to visit, and the dreams you share.
            </li>
            <li>
              <strong className="text-foreground">Discover (singles only)</strong> —
              your preferences (who you want to see, age range, distance), your
              approximate location, and your likes, passes, matches, blocks and
              reports.
            </li>
            <li>
              <strong className="text-foreground">Messages</strong> — chats with your
              partner and with your matches.
            </li>
            <li>
              <strong className="text-foreground">Device token</strong> — if you allow
              notifications, a push token so we can alert this device about new
              messages, matches and partner updates.
            </li>
          </ul>
        </Section>

        <Section title="2. Location">
          <p>
            Location is used only for Discover, only after you turn Discover
            on and allow it, and only while the app is open. It is rounded to
            about 1 km before it leaves your device. Your exact location is
            never stored, and other people only see an approximate distance,
            never where you are.
          </p>
        </Section>

        <Section title="3. Photos and moderation">
          <p>
            Every photo you upload is checked automatically with Google Cloud
            Vision SafeSearch before anyone can see it. Photos that look like
            nudity, sexual, violent or graphic content are rejected and
            deleted; the uploaded copy is always deleted after the check.
            Approved photos are visible to your linked partner and, if you use
            Discover, to other singles and your matches.
          </p>
        </Section>

        <Section title="4. Who can see your data">
          <ul className="ml-5 list-disc space-y-2">
            <li>
              Your private data is readable only by your account.
            </li>
            <li>
              When you link with a partner, you both see the couple&apos;s
              shared space: profiles, cycle information, shared date plans,
              places, dreams and your anniversary. Surprise plans stay private to whoever made
              them.
            </li>
            <li>
              In Discover, other singles who fit your preferences (and whose
              preferences you fit) see your Discover card: name, age, gender,
              bio, hobbies, likes, photos and approximate distance. You can
              hide yourself at any time.
            </li>
            <li>
              Messages are visible only to the two people in the chat.
            </li>
          </ul>
        </Section>

        <Section title="5. Service providers">
          <p>We use these providers to run the app:</p>
          <ul className="ml-5 list-disc space-y-2">
            <li>
              <strong className="text-foreground">Google Firebase</strong>{" "}
              (Authentication, Realtime Database, Cloud Storage, Cloud
              Functions) to sign you in and store and sync your data, in the
              United States.
            </li>
            <li>
              <strong className="text-foreground">Google Cloud Vision</strong> to check
              photos before they are published.
            </li>
            <li>
              <strong className="text-foreground">Expo push service</strong> (650
              Industries) to deliver push notifications to your device.
            </li>
          </ul>
        </Section>

        <Section title="6. Notifications">
          <p>
            Reminders about dates, cycle days and special days are scheduled
            on your device. Alerts for new messages, matches and partner
            updates are sent by our server. You can turn each kind off in the
            app under Profile, or turn notifications off in your device
            settings.
          </p>
        </Section>

        <Section title="7. Keeping and deleting your data">
          <p>
            We keep your data while you have an account. Signing out removes
            it from your device. Deleting your account in the app (Profile →
            Delete account) permanently deletes your profile, photos, cycle
            information, plans, places, dreams, Discover card, likes, matches and chats from
            our servers. Reports you sent about other people may be kept for
            safety review. To ask for deletion another way, email us at the
            address below. Step-by-step instructions:{" "}
            <Link
              href="/privacy/venus-love/delete-account"
              className="text-pearl underline-offset-4 hover:underline"
            >
              delete your Venus Love account
            </Link>
            .
          </p>
        </Section>

        <Section title="8. Health information">
          <p>
            Cycle predictions, fertile windows and phases are estimates
            calculated from the dates entered. They are not medical advice
            and must never be used as birth control or to plan a pregnancy.
          </p>
        </Section>

        <Section title="9. Age">
          <p>
            Venus Love is not directed to children under 13. Discover and
            chatting with matches are only for adults aged 18 or older.
          </p>
        </Section>

        <Section title="10. Changes">
          <p>
            If this policy changes, we will update the &ldquo;Effective&rdquo;
            date above and, for important changes, ask you to accept the new
            terms in the app.
          </p>
        </Section>

        <Section title="11. Contact">
          <p>
            Questions or requests? Contact us at{" "}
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
            Venus Love, de Aquarius Solutions, S.R.L., guarda los datos que
            introduces (cuenta, perfil, hasta 5 fotos, fechas del ciclo,
            planes, mensajes y, solo en Discover, tu ubicación aproximada
            redondeada a cerca de 1 km) para que la app funcione. No vendemos
            tus datos ni mostramos anuncios.
          </p>
          <p>
            Tus datos privados solo los ve tu cuenta; tu pareja vinculada ve
            el espacio compartido de la pareja, y en Discover otros solteros
            ven tu tarjeta. Las fotos se revisan con Google Cloud Vision antes
            de publicarse. Usamos Google Firebase para guardar los datos y el
            servicio de notificaciones de Expo para avisos de mensajes.
          </p>
          <p>
            Las predicciones del ciclo son estimaciones: no son consejo
            médico ni un método anticonceptivo. Puedes borrar tu cuenta y
            todos tus datos desde Perfil en la app. Contacto:{" "}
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
