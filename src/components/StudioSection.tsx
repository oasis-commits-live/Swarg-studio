import { useEffect, useState } from 'react';
import {
  OPEN_ROLES,
  STUDIO_FORGE_IMAGE,
  type CareerDepartment,
  type OpenRole,
} from '../data/agencyData';
import {
  hasFormErrors,
  validateRoleApplication,
  type RoleApplicationErrors,
  type RoleApplicationValues,
} from '../utils/studioForms';

const DEPARTMENTS: readonly CareerDepartment[] = [
  'All',
  'Engineering',
  'Art & World',
  'Design',
];

const INITIAL_APP: RoleApplicationValues = {
  name: '',
  email: '',
  portfolioUrl: '',
  note: '',
};

export function StudioSection() {
  const [imageError, setImageError] = useState(false);
  const [department, setDepartment] = useState<CareerDepartment>('All');
  const [applyingRole, setApplyingRole] = useState<OpenRole | null>(null);
  const [formValues, setFormValues] = useState<RoleApplicationValues>(INITIAL_APP);
  const [errors, setErrors] = useState<RoleApplicationErrors>({});
  const [submittedRoleTitle, setSubmittedRoleTitle] = useState<string | null>(null);

  useEffect(() => {
    if (!applyingRole) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setApplyingRole(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [applyingRole]);

  const filteredRoles =
    department === 'All'
      ? OPEN_ROLES
      : OPEN_ROLES.filter((role) => role.department === department);

  const openModal = (role: OpenRole) => {
    setApplyingRole(role);
    setFormValues(INITIAL_APP);
    setErrors({});
    setSubmittedRoleTitle(null);
  };

  const updateField = (field: keyof RoleApplicationValues, value: string) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!applyingRole) return;
    const validation = validateRoleApplication(formValues);
    if (hasFormErrors(validation)) {
      setErrors(validation);
      return;
    }
    setErrors({});
    setSubmittedRoleTitle(applyingRole.title);
  };

  return (
    <section
      id="studio"
      aria-labelledby="studio-heading"
      className="scroll-mt-16 bg-[#090705] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        {/* Editorial Studio Portrait & Story Split (Insyd "Made by" layout) */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5 overflow-hidden rounded-2xl border border-[#F6E9CE]/12 bg-[#14100B]">
            {imageError ? (
              <div className="flex aspect-[4/3] items-center justify-center p-8 text-sm text-[#B6A58B]">
                Swarg Studio
              </div>
            ) : (
              <img
                src={STUDIO_FORGE_IMAGE}
                alt="Brass astronomical chakra rings inside the Swarg artisan studio forge"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="aspect-[4/3] h-full w-full object-cover"
              />
            )}
          </div>

          <div className="lg:col-span-7 lg:pl-4">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#F7C664] uppercase">
              Made by Swarg
            </p>
            <h2
              id="studio-heading"
              className="mt-2 font-editorial text-[clamp(2.2rem,4.5vw,3.75rem)] font-bold uppercase leading-[1.0] tracking-tight text-[#F6E9CE] text-balance"
            >
              An independent Indian studio building its own worlds.
            </h2>
            <p className="mt-5 max-w-2xl font-serif text-base sm:text-lg leading-relaxed text-[#CBB692]">
              Swarg is founded on a single ambition: to turn Bharat&apos;s living
              epics, sacred architecture, and martial traditions into deeply
              playable original games—crafted completely in-house, starting with
              Satyuga.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-6 text-sm font-medium text-[#F7C664]">
              <a
                href="#careers"
                className="underline underline-offset-8 decoration-[#F7C664]/50 hover:text-[#FFD985] transition-colors"
              >
                Open roles at Swarg
              </a>
              <a
                href="mailto:studioswarg@gmail.com"
                className="text-[#CBB692] hover:text-[#F6E9CE] transition-colors"
              >
                studioswarg@gmail.com
              </a>
            </div>
          </div>
        </div>

        {/* Clean Hairline Open Roles Directory */}
        <div id="careers" className="mt-24 scroll-mt-20 border-t border-[#F6E9CE]/12 pt-16">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#F7C664] uppercase">
                Careers · Join the Team
              </p>
              <h3 className="mt-2 font-editorial text-3xl sm:text-5xl font-bold uppercase tracking-tight text-[#F6E9CE]">
                Build Satyuga with us.
              </h3>
            </div>

            <div
              role="group"
              aria-label="Filter open roles by department"
              className="flex flex-wrap items-center gap-1.5 rounded-full border border-[#F6E9CE]/15 bg-[#120E09] p-1"
            >
              {DEPARTMENTS.map((dept) => {
                const active = dept === department;
                return (
                  <button
                    key={dept}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setDepartment(dept)}
                    className={`min-h-[38px] rounded-full px-4 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#F7C664] text-[#0D0906]'
                        : 'text-[#B6A58B] hover:text-[#F6E9CE]'
                    }`}
                  >
                    {dept}
                  </button>
                );
              })}
            </div>
          </div>

          <ul className="mt-10 divide-y divide-[#F6E9CE]/10 border-y border-[#F6E9CE]/10">
            {filteredRoles.map((role) => (
              <li
                key={role.id}
                className="flex flex-col justify-between gap-4 py-6 sm:flex-row sm:items-center"
              >
                <div className="max-w-2xl">
                  <p className="text-xs font-medium text-[#F7C664]">
                    {role.department} · {role.location} · {role.employmentType}
                  </p>
                  <h4 className="mt-1 font-editorial text-2xl font-bold uppercase tracking-tight text-[#F6E9CE]">
                    {role.title}
                  </h4>
                  <p className="mt-1.5 font-serif text-sm text-[#A8977D]">
                    {role.summary}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => openModal(role)}
                  className="inline-flex min-h-[42px] shrink-0 items-center justify-center rounded-full border border-[#F6E9CE]/20 bg-[#14100B] px-5 py-2 text-xs font-semibold text-[#F6E9CE] whitespace-nowrap hover:border-[#F7C664] hover:text-[#F7C664] transition-colors cursor-pointer"
                >
                  Apply Now
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Role Application Modal */}
      {applyingRole && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="career-modal-title"
          onClick={() => setApplyingRole(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#090705]/90 p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#F6E9CE]/15 bg-[#120D08] p-6 sm:p-9"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#F7C664] uppercase">
                  Application · {applyingRole.department}
                </p>
                <h3
                  id="career-modal-title"
                  className="mt-1 font-editorial text-2xl sm:text-3xl font-bold uppercase text-[#F6E9CE]"
                >
                  {applyingRole.title}
                </h3>
              </div>

              <button
                type="button"
                aria-label="Close application form"
                onClick={() => setApplyingRole(null)}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#F6E9CE]/20 text-lg text-[#F6E9CE] hover:border-[#F7C664] hover:text-[#F7C664] transition-colors cursor-pointer"
              >
                ×
              </button>
            </div>

            {submittedRoleTitle ? (
              <div role="status" aria-live="polite" className="mt-6 space-y-4">
                <p className="text-sm font-semibold text-[#F7C664]">
                  Application Received
                </p>
                <p className="font-serif text-base leading-relaxed text-[#E5D6BC]">
                  Thank you, {formValues.name}. Your application for{' '}
                  <span className="font-semibold text-[#F6E9CE]">
                    {submittedRoleTitle}
                  </span>{' '}
                  has been recorded for the Swarg team.
                </p>
                <button
                  type="button"
                  onClick={() => setApplyingRole(null)}
                  className="inline-flex min-h-[42px] items-center rounded-full bg-[#F7C664] px-5 py-2 text-xs font-bold text-[#0D0906] cursor-pointer"
                >
                  Back to Open Roles
                </button>
              </div>
            ) : (
              <form noValidate onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="career-name"
                    className="block text-xs font-semibold text-[#F6E9CE]"
                  >
                    Full Name
                  </label>
                  <input
                    id="career-name"
                    type="text"
                    placeholder="Your full name"
                    value={formValues.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'career-name-error' : undefined}
                    className="mt-2 block w-full rounded-lg border border-[#F6E9CE]/20 bg-[#090705] px-4 py-2.5 text-sm text-[#F6E9CE] placeholder:text-[#786955] focus:border-[#F7C664] focus:outline-none"
                  />
                  {errors.name && (
                    <p id="career-name-error" className="mt-1.5 text-xs text-[#FCA5A5]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="career-email"
                    className="block text-xs font-semibold text-[#F6E9CE]"
                  >
                    Email Address
                  </label>
                  <input
                    id="career-email"
                    type="email"
                    placeholder="you@domain.com"
                    value={formValues.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'career-email-error' : undefined}
                    className="mt-2 block w-full rounded-lg border border-[#F6E9CE]/20 bg-[#090705] px-4 py-2.5 text-sm text-[#F6E9CE] placeholder:text-[#786955] focus:border-[#F7C664] focus:outline-none"
                  />
                  {errors.email && (
                    <p id="career-email-error" className="mt-1.5 text-xs text-[#FCA5A5]">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="career-portfolio"
                    className="block text-xs font-semibold text-[#F6E9CE]"
                  >
                    Portfolio, GitHub, or Reel URL (Optional)
                  </label>
                  <input
                    id="career-portfolio"
                    type="url"
                    placeholder="https://artstation.com/yourhandle"
                    value={formValues.portfolioUrl}
                    onChange={(e) => updateField('portfolioUrl', e.target.value)}
                    aria-invalid={Boolean(errors.portfolioUrl)}
                    aria-describedby={
                      errors.portfolioUrl ? 'career-portfolio-error' : undefined
                    }
                    className="mt-2 block w-full rounded-lg border border-[#F6E9CE]/20 bg-[#090705] px-4 py-2.5 text-sm text-[#F6E9CE] placeholder:text-[#786955] focus:border-[#F7C664] focus:outline-none"
                  />
                  {errors.portfolioUrl && (
                    <p
                      id="career-portfolio-error"
                      className="mt-1.5 text-xs text-[#FCA5A5]"
                    >
                      {errors.portfolioUrl}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="career-note"
                    className="block text-xs font-semibold text-[#F6E9CE]"
                  >
                    About Your Craft
                  </label>
                  <textarea
                    id="career-note"
                    rows={3}
                    placeholder="Share your experience, favorite games, and what excites you about Satyuga..."
                    value={formValues.note}
                    onChange={(e) => updateField('note', e.target.value)}
                    aria-invalid={Boolean(errors.note)}
                    aria-describedby={errors.note ? 'career-note-error' : undefined}
                    className="mt-2 block w-full rounded-lg border border-[#F6E9CE]/20 bg-[#090705] px-4 py-2.5 text-sm text-[#F6E9CE] placeholder:text-[#786955] focus:border-[#F7C664] focus:outline-none"
                  />
                  {errors.note && (
                    <p id="career-note-error" className="mt-1.5 text-xs text-[#FCA5A5]">
                      {errors.note}
                    </p>
                  )}
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#F7C664] px-6 py-2.5 text-xs font-bold text-[#0D0906] hover:bg-[#FFD985] transition-colors cursor-pointer"
                  >
                    Submit Application
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
