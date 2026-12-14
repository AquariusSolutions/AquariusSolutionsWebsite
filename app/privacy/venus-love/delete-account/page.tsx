import type { Metadata } from "next";
import Link from "next/link";
import { AquariusGlyph } from "../../../components/aquarius-glyph";
import { BrandMark } from "../../../components/brand-mark";

const CONTACT_EMAIL = "info@aquariussolutions.com.do";

const DESCRIPTION =
  "How to delete your Venus Love account and all its data, from the app or by email.";

export const metadata: Metadata = {
  title: "Delete your Venus Love account",
  description: DESCRIPTION,
  alternates: { canonical: "/privacy/venus-love/delete-account" },
  openGraph: {
    type: "article",
    url: "/privacy/venus-love/delete-account",
    title: "Delete your Venus Love account · Aquarius Solutions",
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

export default function VenusLoveDeleteAccount() {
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
          Delete your Venus Love account
        </h1>
        <p className="mt-4 text-white/50">
          Venus Love is published by Aquarius Solutions, S.R.L.
        </p>

        <Section title="Delete it in the app">
          <ol className="list-decimal space-y-2 pl-5">
            <li>Open Venus Love and sign in to the account you want to delete.</li>
            <li>Open the menu and tap <strong className="text-foreground">Profile</strong>.</li>
            <li>
              Scroll to <strong className="text-foreground">Account</strong> and tap{" "}
              <strong className="text-foreground">Delete account</strong>.
            </li>
            <li>Confirm. If you signed in with a password, you may be asked to enter it again.</li>
          </ol>
          <p>The deletion happens right away.</p>
        </Section>

        <Section title="Can't open the app?">
          <p>
            Email{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=Delete%20my%20Venus%20Love%20account`}
              className="text-pearl underline-offset-4 hover:underline"
            >
              {CONTACT_EMAIL}
            </a>{" "}
            from the address of your account (or tell us the name and email on
            it) with the subject “Delete my Venus Love account”. We delete it
            within 30 days and reply to confirm.
          </p>
        </Section>

        <Section title="What is deleted">
          <p>
            Your account and sign-in, profile and photos, cycle log, planned
            dates, date ideas, places, dreams, Love Code, settings, Discover
            card, likes, matches and chats, and your notification tokens. If
            you were linked with a partner, the link is removed; your partner
            keeps only what they created themselves.
          </p>
        </Section>

        <Section title="What is kept">
          <p>
            Reports you sent about other people may be kept for up to 12
            months for safety review. Nothing else is kept. Server backups
            roll over within 30 days.
          </p>
        </Section>

        <Section title="En español">
          <p>
            Para eliminar tu cuenta: abre Venus Love → Perfil → Cuenta →
            Eliminar cuenta y confirma. Se borran al instante tu perfil, fotos,
            ciclo, citas, ideas, lugares, sueños, matches y chats. Si no puedes
            abrir la app, escríbenos a{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-pearl underline-offset-4 hover:underline"
            >
              {CONTACT_EMAIL}
            </a>{" "}
            y la eliminamos en un plazo de 30 días.
          </p>
        </Section>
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
