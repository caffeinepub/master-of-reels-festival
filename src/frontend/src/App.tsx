import { type Variants, motion } from "motion/react";

const CATEGORIES = [
  { emoji: "🎬", name: "Best Reel" },
  { emoji: "🎤", name: "Best Singing" },
  { emoji: "💃", name: "Best Dance" },
  { emoji: "😂", name: "Best Comedy Reel" },
  { emoji: "💕", name: "Best Love Story" },
  { emoji: "📢", name: "Best Social Awareness Reel" },
  { emoji: "📺", name: "Best Advertisement" },
  { emoji: "🎨", name: "Best Animation" },
  { emoji: "🤖", name: "Best AI Reel" },
  { emoji: "📽️", name: "Best Documentary" },
  { emoji: "😱", name: "Best Thriller" },
  { emoji: "🎞️", name: "Best Editing" },
  { emoji: "✨", name: "Best VFX" },
  { emoji: "📖", name: "Best Story" },
  { emoji: "📸", name: "Best Cinematography" },
  { emoji: "📝", name: "Best Poetry" },
  { emoji: "⚖️", name: "Special Jury Mention" },
];

const RULES: { id: string; text: string }[] = [
  {
    id: "r1",
    text: "Content must be original. NO COPYRIGHT ISSUES. In case of any violation, the submitter will be held responsible.",
  },
  {
    id: "r2",
    text: "Reels in any language are acceptable. Maximum duration of reels — 60 seconds.",
  },
  {
    id: "r3",
    text: "Subtitles are compulsory, except for Marathi, Hindi, and English language reels.",
  },
  { id: "r4", text: "Entries without payment will be considered invalid." },
  { id: "r5", text: "After registration, the entry fee will not be refunded." },
  { id: "r6", text: "The decision of the jury will be final." },
  { id: "r7", text: "NO DOUBLE-MEANING JOKES. NO OBSCENE OR VULGAR CONTENT." },
  {
    id: "r8",
    text: "NO PROMOTION OF SMOKING, ALCOHOLISM, OR ANY OTHER ABUSIVE HABIT.",
  },
  {
    id: "r9",
    text: "NO POLITICAL JOKES, MOCKERY, POLITICAL CRITICISM, RELIGIOUS COMMENTS, BODY SHAMING, COLOUR DISCRIMINATION.",
  },
];

const STEPS: { id: string; text: string }[] = [
  {
    id: "s1",
    text: "Make the payment and share a screenshot of the transaction.",
  },
  {
    id: "s2",
    text: "Submit your BEST AUDITION REEL in HD format to maximize your chances of winning.",
  },
  {
    id: "s3",
    text: "Share the following details: YOUR FULL NAME, REEL TITLE & LOCATION.",
  },
  {
    id: "s4",
    text: "Multiple entries are allowed. A separate entry fee is required for each entry per category.",
  },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

const stagger: Variants = {
  visible: { transition: { staggerChildren: 0.1 } },
};

function GoldDivider() {
  return (
    <div className="flex items-center justify-center gap-4 my-2">
      <div
        className="h-px flex-1 max-w-24"
        style={{ background: "oklch(0.76 0.12 78 / 50%)" }}
      />
      <span style={{ color: "oklch(0.76 0.12 78)" }} className="text-lg">
        ✦
      </span>
      <div
        className="h-px flex-1 max-w-24"
        style={{ background: "oklch(0.76 0.12 78 / 50%)" }}
      />
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-center mb-12">
      <h2
        className="font-cinzel text-3xl md:text-4xl font-bold uppercase tracking-[0.15em] mb-4"
        style={{ color: "oklch(0.76 0.12 78)" }}
      >
        {children}
      </h2>
      <div className="flex items-center justify-center gap-3">
        <div
          className="h-px w-16"
          style={{ background: "oklch(0.76 0.12 78 / 60%)" }}
        />
        <span style={{ color: "oklch(0.76 0.12 78)" }}>🎬</span>
        <div
          className="h-px w-16"
          style={{ background: "oklch(0.76 0.12 78 / 60%)" }}
        />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div
      className="min-h-screen"
      style={{
        background: "oklch(0.17 0.042 240)",
        color: "oklch(0.93 0.03 85)",
      }}
    >
      {/* HERO */}
      <section
        className="relative flex flex-col items-center justify-center overflow-hidden"
        style={{ minHeight: "100svh" }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-bg.dim_1600x900.jpg')",
          }}
        />
        <div
          className="absolute inset-0"
          style={{ background: "oklch(0.08 0.02 240 / 72%)" }}
        />

        {/* Top bar – 1st Edition only */}
        <div
          className="absolute top-0 left-0 right-0 text-center py-3 text-xs md:text-sm font-cinzel tracking-[0.25em] uppercase border-b"
          style={{
            color: "oklch(0.76 0.12 78)",
            borderColor: "oklch(0.76 0.12 78 / 40%)",
            background: "oklch(0.12 0.03 240 / 80%)",
          }}
        >
          1st Edition
        </div>

        <motion.div
          className="relative z-10 text-center px-4 max-w-5xl mx-auto pt-20"
          initial="hidden"
          animate="visible"
          variants={stagger}
        >
          <motion.div variants={fadeUp} className="mb-6">
            <img
              src="/assets/copy_of_the_masters_of_reels_-_1_-_edited-019d3ecd-daed-77b3-a097-9ab97e65a748.png"
              alt="The Master of Reels Festival Logo"
              className="w-32 h-32 md:w-40 md:h-40 object-contain mx-auto"
              style={{
                filter: "drop-shadow(0 4px 24px oklch(0.76 0.12 78 / 40%))",
              }}
            />
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="font-cinzel font-black uppercase leading-tight mb-6"
            style={{
              color: "oklch(0.82 0.11 82)",
              fontSize: "clamp(2rem, 5vw, 4.5rem)",
              textShadow: "0 4px 32px oklch(0.76 0.12 78 / 30%)",
              letterSpacing: "0.06em",
            }}
          >
            The Master of Reels
            <br />
            <span
              style={{
                fontSize: "clamp(1.4rem, 3.5vw, 3.2rem)",
                letterSpacing: "0.04em",
              }}
            >
              International Reels Festival
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="font-cinzel text-base md:text-xl tracking-widest uppercase mb-3"
            style={{ color: "oklch(0.93 0.03 85)" }}
          >
            Celebrating Innovative Storytelling
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="text-lg md:text-2xl italic"
            style={{ color: "oklch(0.82 0.11 82)" }}
          >
            &ldquo;Your creativity deserves the spotlight!&rdquo;
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8">
            <GoldDivider />
          </motion.div>
        </motion.div>
      </section>

      {/* KEY DATES & ENTRY FEES */}
      <section
        className="py-20 md:py-24 px-4"
        style={{ background: "oklch(0.19 0.044 239)" }}
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
          >
            <motion.div variants={fadeUp}>
              <SectionTitle>Key Dates &amp; Entry Fees</SectionTitle>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <motion.div
                variants={fadeUp}
                className="rounded-lg overflow-hidden border"
                style={{ borderColor: "oklch(0.76 0.12 78 / 35%)" }}
                data-ocid="dates.item.1"
              >
                <div
                  className="py-3 px-5 font-cinzel text-sm font-bold tracking-widest uppercase text-center"
                  style={{
                    background: "oklch(0.24 0.05 238)",
                    color: "oklch(0.76 0.12 78)",
                    borderBottom: "1px solid oklch(0.76 0.12 78 / 35%)",
                  }}
                >
                  Entries Open
                </div>
                <div
                  className="py-8 px-5 text-center"
                  style={{ background: "oklch(0.93 0.03 85)" }}
                >
                  <p
                    className="font-cinzel text-2xl font-bold"
                    style={{ color: "oklch(0.17 0.042 240)" }}
                  >
                    30th March
                  </p>
                  <p
                    className="font-cinzel text-lg my-1"
                    style={{ color: "oklch(0.35 0.05 238)" }}
                  >
                    to
                  </p>
                  <p
                    className="font-cinzel text-2xl font-bold"
                    style={{ color: "oklch(0.17 0.042 240)" }}
                  >
                    25th April
                  </p>
                </div>
              </motion.div>

              <motion.div
                variants={fadeUp}
                className="rounded-lg overflow-hidden border"
                style={{ borderColor: "oklch(0.76 0.12 78 / 35%)" }}
                data-ocid="dates.item.2"
              >
                <div
                  className="py-3 px-5 font-cinzel text-sm font-bold tracking-widest uppercase text-center"
                  style={{
                    background: "oklch(0.24 0.05 238)",
                    color: "oklch(0.76 0.12 78)",
                    borderBottom: "1px solid oklch(0.76 0.12 78 / 35%)",
                  }}
                >
                  Results Announced
                </div>
                <div
                  className="py-8 px-5 text-center"
                  style={{ background: "oklch(0.93 0.03 85)" }}
                >
                  <p
                    className="font-cinzel text-3xl font-bold"
                    style={{ color: "oklch(0.17 0.042 240)" }}
                  >
                    1st May
                  </p>
                  <p
                    className="font-cinzel text-2xl mt-1"
                    style={{ color: "oklch(0.35 0.05 238)" }}
                  >
                    2026
                  </p>
                </div>
              </motion.div>

              <motion.div
                variants={fadeUp}
                className="rounded-lg overflow-hidden border"
                style={{ borderColor: "oklch(0.76 0.12 78 / 35%)" }}
                data-ocid="dates.item.3"
              >
                <div
                  className="py-3 px-5 font-cinzel text-sm font-bold tracking-widest uppercase text-center"
                  style={{
                    background: "oklch(0.24 0.05 238)",
                    color: "oklch(0.76 0.12 78)",
                    borderBottom: "1px solid oklch(0.76 0.12 78 / 35%)",
                  }}
                >
                  Entry Fee
                </div>
                <div
                  className="py-6 px-5"
                  style={{ background: "oklch(0.93 0.03 85)" }}
                >
                  <div className="mb-5">
                    <p
                      className="font-cinzel text-sm font-bold uppercase tracking-wider mb-1"
                      style={{ color: "oklch(0.35 0.05 238)" }}
                    >
                      🇮🇳 India
                    </p>
                    <p
                      className="text-2xl font-bold font-cinzel"
                      style={{ color: "oklch(0.17 0.042 240)" }}
                    >
                      Rs. 300/-
                    </p>
                    <p
                      className="text-xs mt-1"
                      style={{ color: "oklch(0.4 0.04 238)" }}
                    >
                      each entry per category
                    </p>
                    <div className="mt-3 flex flex-col items-center">
                      <img
                        src="/assets/img_20260329_231433-019d3ecd-c7b8-70db-b678-5a3ce1e5e2e9.jpg"
                        alt="Google Pay QR Code – Scan to pay Rs. 300/-"
                        className="w-40 h-40 object-contain rounded border"
                        style={{ borderColor: "oklch(0.76 0.12 78 / 40%)" }}
                      />
                      <p
                        className="text-xs mt-2 text-center"
                        style={{ color: "oklch(0.4 0.04 238)" }}
                      >
                        Pay via Google Pay QR
                      </p>
                    </div>
                  </div>

                  <div
                    className="h-px w-full my-4"
                    style={{ background: "oklch(0.76 0.12 78 / 30%)" }}
                  />

                  <div>
                    <p
                      className="font-cinzel text-sm font-bold uppercase tracking-wider mb-1"
                      style={{ color: "oklch(0.35 0.05 238)" }}
                    >
                      🌍 International
                    </p>
                    <p
                      className="text-2xl font-bold font-cinzel"
                      style={{ color: "oklch(0.17 0.042 240)" }}
                    >
                      $4 USD
                    </p>
                    <p
                      className="text-xs mt-1"
                      style={{ color: "oklch(0.4 0.04 238)" }}
                    >
                      each entry per category
                    </p>
                    <a
                      href="https://www.paypal.com/ncp/payment/3J926BUUEHDUY"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm mt-2 inline-block underline underline-offset-2 hover:opacity-80 transition-opacity"
                      style={{ color: "oklch(0.45 0.1 240)" }}
                    >
                      Pay via PayPal →
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* HOW TO SUBMIT */}
      <section
        className="py-20 md:py-24 px-4"
        style={{ background: "oklch(0.17 0.042 240)" }}
      >
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
          >
            <motion.div variants={fadeUp}>
              <SectionTitle>How to Submit</SectionTitle>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="text-center mb-10 rounded-lg p-5 border"
              style={{
                background: "oklch(0.21 0.048 238)",
                borderColor: "oklch(0.76 0.12 78 / 30%)",
              }}
            >
              <p className="text-lg" style={{ color: "oklch(0.93 0.03 85)" }}>
                Please share all the following details on
              </p>
              <p
                className="font-cinzel text-2xl font-bold mt-2"
                style={{ color: "oklch(0.76 0.12 78)" }}
              >
                WhatsApp: +91 9665919185
              </p>
            </motion.div>

            <motion.ol variants={stagger} className="space-y-5">
              {STEPS.map((step, i) => (
                <motion.li
                  key={step.id}
                  variants={fadeUp}
                  className="flex gap-4 items-start rounded-lg p-5 border"
                  style={{
                    background: "oklch(0.21 0.048 238)",
                    borderColor: "oklch(0.76 0.12 78 / 25%)",
                  }}
                >
                  <span
                    className="font-cinzel text-2xl font-black flex-shrink-0 leading-none mt-0.5"
                    style={{ color: "oklch(0.76 0.12 78)" }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p
                    className="text-base leading-relaxed"
                    style={{ color: "oklch(0.88 0.03 80)" }}
                  >
                    {step.text}
                  </p>
                </motion.li>
              ))}
            </motion.ol>

            {/* Festhome submission button */}
            <motion.div variants={fadeUp} className="mt-10 text-center">
              <p
                className="text-sm mb-4 font-cinzel tracking-wider uppercase"
                style={{ color: "oklch(0.76 0.12 78)" }}
              >
                Also available on Festhome
              </p>
              <div className="flex flex-col items-center gap-3">
                <a
                  href="https://festhome.com/f/10256"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block hover:opacity-80 transition-opacity"
                >
                  <img
                    alt="Submit your film"
                    src="https://festhomedocs.com/img/logos/buttons/festhome_orange.png"
                    className="h-10"
                  />
                </a>
                <a
                  href="https://festhome.com/festival/the-master-of-reels-international-reels-festival"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs underline underline-offset-2 hover:opacity-80 transition-opacity"
                  style={{ color: "oklch(0.65 0.03 85)" }}
                >
                  View Festival on Festhome →
                </a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* AWARDS & CATEGORIES */}
      <section
        className="py-20 md:py-24 px-4"
        style={{ background: "oklch(0.19 0.044 239)" }}
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
          >
            <motion.div variants={fadeUp}>
              <SectionTitle>Awards &amp; Categories</SectionTitle>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="text-center mb-12 rounded-lg py-5 px-8 border max-w-2xl mx-auto"
              style={{
                background: "oklch(0.24 0.05 238)",
                borderColor: "oklch(0.76 0.12 78 / 50%)",
              }}
            >
              <span className="text-3xl block mb-3">🏆</span>
              <p
                className="font-cinzel text-lg font-semibold leading-relaxed"
                style={{ color: "oklch(0.93 0.03 85)" }}
              >
                Certificates will be awarded in each category to the
              </p>
              <p
                className="font-cinzel text-xl font-bold mt-1"
                style={{ color: "oklch(0.82 0.11 82)" }}
              >
                Winner &amp; 3 Runners-Up
              </p>
            </motion.div>

            <motion.div
              variants={stagger}
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4"
              data-ocid="categories.list"
            >
              {CATEGORIES.map((cat, i) => (
                <motion.div
                  key={cat.name}
                  variants={fadeUp}
                  className="rounded-lg p-4 text-center border hover:scale-105 transition-transform duration-200"
                  style={{
                    background: "oklch(0.21 0.048 238)",
                    borderColor: "oklch(0.76 0.12 78 / 40%)",
                  }}
                  data-ocid={`categories.item.${i + 1}`}
                >
                  <span className="text-2xl block mb-2">{cat.emoji}</span>
                  <p
                    className="text-xs font-cinzel font-semibold uppercase tracking-wide leading-tight"
                    style={{ color: "oklch(0.88 0.03 80)" }}
                  >
                    {cat.name}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* RULES & TERMS */}
      <section
        className="py-20 md:py-24 px-4"
        style={{ background: "oklch(0.17 0.042 240)" }}
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
          >
            <motion.div variants={fadeUp}>
              <SectionTitle>Rules &amp; Terms</SectionTitle>
            </motion.div>

            <motion.ul
              variants={stagger}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              {RULES.map((rule) => (
                <motion.li
                  key={rule.id}
                  variants={fadeUp}
                  className="flex gap-3 items-start"
                >
                  <span
                    className="text-xl flex-shrink-0 mt-0.5"
                    style={{ color: "oklch(0.76 0.12 78)" }}
                  >
                    •
                  </span>
                  <p
                    className="text-sm md:text-base leading-relaxed"
                    style={{ color: "oklch(0.88 0.03 80)" }}
                  >
                    {rule.text}
                  </p>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        className="py-12 px-4 border-t"
        style={{
          background: "oklch(0.14 0.038 240)",
          borderColor: "oklch(0.76 0.12 78 / 50%)",
        }}
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8">
            <p className="text-2xl mb-1">⚜</p>
            <h3
              className="font-cinzel text-xl md:text-2xl font-bold uppercase tracking-widest"
              style={{ color: "oklch(0.82 0.11 82)" }}
            >
              The Master of Reels
            </h3>
            <p
              className="font-cinzel text-sm tracking-wider mt-1"
              style={{ color: "oklch(0.76 0.12 78)" }}
            >
              International Reels Festival
            </p>
          </div>

          <div
            className="h-px max-w-sm mx-auto mb-8"
            style={{ background: "oklch(0.76 0.12 78 / 30%)" }}
          />

          <div className="flex flex-col sm:flex-row justify-center gap-6 sm:gap-12 text-center text-sm mb-8">
            <div>
              <span className="text-xl block mb-1">📱</span>
              <p
                style={{ color: "oklch(0.76 0.12 78)" }}
                className="font-semibold"
              >
                Submit on WhatsApp
              </p>
              <p style={{ color: "oklch(0.88 0.03 80)" }}>+91 9665919185</p>
              <p
                className="text-xs mt-0.5"
                style={{ color: "oklch(0.65 0.03 85)" }}
              >
                (IN HD FORMAT ONLY)
              </p>
            </div>
            <div>
              <span className="text-xl block mb-1">🎟️</span>
              <p
                style={{ color: "oklch(0.76 0.12 78)" }}
                className="font-semibold"
              >
                Event Co-ordinator
              </p>
              <p style={{ color: "oklch(0.88 0.03 80)" }}>Dr. Amol Desai</p>
              <p style={{ color: "oklch(0.88 0.03 80)" }}>+91 9665919185</p>
            </div>
            <div>
              <span className="text-xl block mb-1">📸</span>
              <p
                style={{ color: "oklch(0.76 0.12 78)" }}
                className="font-semibold"
              >
                Follow on Instagram
              </p>
              <a
                href="https://instagram.com/themasterofreels.irf"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:opacity-80 transition-opacity"
                style={{ color: "oklch(0.88 0.03 80)" }}
              >
                @themasterofreels.irf
              </a>
            </div>
          </div>

          <div
            className="h-px max-w-sm mx-auto mb-8"
            style={{ background: "oklch(0.76 0.12 78 / 20%)" }}
          />

          <div className="text-center space-y-2">
            <p className="text-xs" style={{ color: "oklch(0.65 0.03 85)" }}>
              &copy; 2026 The Master of Reels International Reels Festival. All
              Rights Reserved.
            </p>
            <p className="text-xs" style={{ color: "oklch(0.5 0.02 240)" }}>
              &copy; {new Date().getFullYear()}. Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:opacity-80 transition-opacity"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
