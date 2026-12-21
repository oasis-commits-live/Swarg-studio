import { useState } from 'react';
import { PLAYER_PLATFORMS, SATYUGA_HERO_IMAGE } from '../data/agencyData';
import {
  hasFormErrors,
  validateNewsletterForm,
  type NewsletterValidationErrors,
} from '../utils/studioForms';

interface UpdatesSectionProps {
  syncedWaitlistEmail?: string | null;
  onWaitlistJoined?: (email: string) => void;
}

export function UpdatesSection({
  syncedWaitlistEmail,
  onWaitlistJoined,
}: UpdatesSectionProps) {
  const [email, setEmail] = useState('');
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(['PC / Steam']);
  const [errors, setErrors] = useState<NewsletterValidationErrors>({});
  const [localSubscribedEmail, setLocalSubscribedEmail] = useState<string | null>(null);
  const [bgError, setBgError] = useState(false);

  const confirmedEmail = localSubscribedEmail ?? syncedWaitlistEmail ?? null;

  const togglePlatform = (platform: string) => {
    setSelectedPlatforms((prev) =>
      prev.includes(platform)
        ? prev.filter((item) => item !== platform)
        : [...prev, platform],
    );
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateNewsletterForm({
      email,
      platforms: selectedPlatforms,
    });
    if (hasFormErrors(validation)) {
      setErrors(validation);
      return;
    }

    const clean = email.trim();
    setErrors({});
    setLocalSubscribedEmail(clean);
    onWaitlistJoined?.(clean);
  };

  return (
    <section
      id="waitlist"
      aria-labelledby="waitlist-heading"
      className="relative scroll-mt-16 overflow-hidden border-t border-[#F6E9CE]/10 bg-[#090705] py-28 sm:py-36"
    >
      <div aria-hidden="true" className="absolute inset-0">
        {bgError ? (
          <div className="h-full w-full bg-[#090705]" />
        ) : (
          <img
            src={SATYUGA_HERO_IMAGE}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setBgError(true)}
            className="h-full w-full object-cover opacity-25"
          />
        )}
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#090705_0%,rgba(9,7,5,0.68)_50%,#090705_100%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[760px] px-5 text-center sm:px-8">
        <p className="text-base sm:text-lg font-medium text-[#F7C664]">
          सत्युग प्रतीक्षा कर रहा है
        </p>

        <h2
          id="waitlist-heading"
          className="mt-3 font-editorial text-[clamp(2.8rem,7vw,5.4rem)] font-bold uppercase leading-[0.95] tracking-tight text-[#F6E9CE] text-balance"
        >
          Satyuga is <span className="text-[#F7C664]">waiting.</span>
        </h2>

        <p className="mx-auto mt-5 max-w-lg font-serif text-base leading-relaxed text-[#CBB692]">
          Satyuga is in development for PC and consoles. Join the waitlist and
          we&apos;ll send one message the day you can step inside.
        </p>

        {confirmedEmail ? (
          <div
            role="status"
            aria-live="polite"
            className="mx-auto mt-10 max-w-md rounded-2xl border border-[#F7C664]/45 bg-[#120D08]/95 p-6 text-center"
          >
            <p className="text-xs font-semibold tracking-wider text-[#F7C664] uppercase">
              You Are on the List
            </p>
            <p className="mt-2 font-serif text-sm text-[#F6E9CE]">
              Playtest and premiere updates will go to{' '}
              <span className="font-semibold">{confirmedEmail}</span>
              {selectedPlatforms.length > 0
                ? ` (${selectedPlatforms.join(', ')}).`
                : '.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setLocalSubscribedEmail(null);
                setEmail('');
              }}
              className="mt-5 inline-flex min-h-[40px] items-center rounded-full border border-[#F6E9CE]/20 px-4 py-2 text-xs font-semibold text-[#F6E9CE] hover:border-[#F7C664] hover:text-[#F7C664] transition-colors cursor-pointer"
            >
              Change Email
            </button>
          </div>
        ) : (
          <form
            noValidate
            onSubmit={handleSubmit}
            className="mx-auto mt-10 max-w-lg space-y-5"
          >
            <div
              role="group"
              aria-label="Preferred gaming platforms"
              className="flex flex-wrap items-center justify-center gap-2"
            >
              {PLAYER_PLATFORMS.map((platform) => {
                const active = selectedPlatforms.includes(platform);
                return (
                  <button
                    key={platform}
                    type="button"
                    aria-pressed={active}
                    onClick={() => togglePlatform(platform)}
                    className={`min-h-[38px] rounded-full border px-4 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? 'border-[#F7C664] bg-[#241A0F] text-[#F7C664]'
                        : 'border-[#F6E9CE]/15 bg-[#0D0906]/80 text-[#A8977D] hover:border-[#F6E9CE]/35 hover:text-[#F6E9CE]'
                    }`}
                  >
                    {platform}
                  </button>
                );
              })}
            </div>

            <div>
              <label htmlFor="player-email" className="sr-only">
                Email Address
              </label>
              <div className="flex items-center rounded-full border border-[#F6E9CE]/20 bg-[#0D0906]/95 p-1.5 focus-within:border-[#F7C664]">
                <input
                  id="player-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@domain.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors({});
                  }}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'player-email-error' : undefined}
                  className="min-w-0 flex-1 bg-transparent px-4 py-2.5 text-sm text-[#F6E9CE] placeholder:text-[#786955] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-full bg-[#F7C664] px-6 py-2.5 text-xs font-bold text-[#0D0906] whitespace-nowrap hover:bg-[#FFD985] transition-colors cursor-pointer"
                >
                  Join Waitlist
                </button>
              </div>
              {errors.email ? (
                <p id="player-email-error" className="mt-2 text-xs text-[#FCA5A5]">
                  {errors.email}
                </p>
              ) : (
                <p className="mt-3 text-xs text-[#8C7B63]">
                  One email when it&apos;s playable. No spam, ever.
                </p>
              )}
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
