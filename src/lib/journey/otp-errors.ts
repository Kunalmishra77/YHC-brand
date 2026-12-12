/*
 * What went wrong when Supabase Auth could not send an email code (ADR-36). Only a bad address is
 * the customer's problem; outages (project paused, network, SMTP) must not blame their email.
 */

export type OtpSendProblem = 'rate_limited' | 'bad_email' | 'no_account' | 'unavailable';

export interface AuthErrorLike {
  status?: number | undefined;
  code?: string | undefined;
  name?: string | undefined;
}

const BAD_EMAIL = new Set(['email_address_invalid', 'email_address_not_authorized', 'validation_failed']);
const NO_ACCOUNT = new Set(['otp_disabled', 'user_not_found', 'signup_disabled']);

export function classifyOtpSendError(error: AuthErrorLike, mode: 'sign_up' | 'sign_in'): OtpSendProblem {
  const code = error.code ?? '';
  if (error.status === 429 || (code.startsWith('over_') && code.endsWith('_rate_limit'))) return 'rate_limited';
  if (BAD_EMAIL.has(code)) return 'bad_email';
  if (mode === 'sign_in' && NO_ACCOUNT.has(code)) return 'no_account';
  // Network errors (no status), 5xx (SMTP failure, paused project) and anything unknown.
  return 'unavailable';
}

export const OTP_SEND_MESSAGE: Record<OtpSendProblem, string> = {
  rate_limited: 'Please wait a minute before asking for a new code.',
  bad_email: 'Please check the email address. It does not look right.',
  no_account: 'We could not find a scan with this email. Please start with your details instead.',
  unavailable: 'We could not send the code right now. Please try again in a few minutes.',
};
