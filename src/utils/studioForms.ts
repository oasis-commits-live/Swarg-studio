export interface NewsletterFormValues {
  email: string;
  platforms: string[];
}

export interface NewsletterValidationErrors {
  email?: string;
}

export interface RoleApplicationValues {
  name: string;
  email: string;
  portfolioUrl: string;
  note: string;
}

export interface RoleApplicationErrors {
  name?: string;
  email?: string;
  portfolioUrl?: string;
  note?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateNewsletterForm(
  values: NewsletterFormValues,
): NewsletterValidationErrors {
  const errors: NewsletterValidationErrors = {};
  const trimmed = values.email.trim();
  if (!trimmed || !EMAIL_PATTERN.test(trimmed)) {
    errors.email = 'Enter a valid email address to join the dispatch.';
  }
  return errors;
}

export function validateRoleApplication(
  values: RoleApplicationValues,
): RoleApplicationErrors {
  const errors: RoleApplicationErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = 'Enter your full name (at least 2 characters).';
  }

  const trimmedEmail = values.email.trim();
  if (!trimmedEmail || !EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Enter a valid email address.';
  }

  const trimmedUrl = values.portfolioUrl.trim();
  if (trimmedUrl && !/^https?:\/\/.+\..+/i.test(trimmedUrl)) {
    errors.portfolioUrl = 'Include a valid http:// or https:// portfolio or reel URL.';
  }

  if (values.note.trim().length < 15) {
    errors.note = 'Share a short note about your craft and shipped work (at least 15 characters).';
  }

  return errors;
}

export function hasFormErrors(
  errors: NewsletterValidationErrors | RoleApplicationErrors,
): boolean {
  return Object.values(errors).some(Boolean);
}
