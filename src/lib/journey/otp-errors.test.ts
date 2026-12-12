import { describe, expect, it } from 'vitest';
import { classifyOtpSendError } from './otp-errors';

describe('classifyOtpSendError', () => {
  it('does not blame the email when the service is down', () => {
    // fetch failed (DNS gone / project paused): no status
    expect(classifyOtpSendError({ name: 'AuthRetryableFetchError', status: 0 }, 'sign_up')).toBe('unavailable');
    // SMTP could not send
    expect(classifyOtpSendError({ status: 500, code: 'unexpected_failure' }, 'sign_up')).toBe('unavailable');
    expect(classifyOtpSendError({ status: 503 }, 'sign_in')).toBe('unavailable');
  });

  it('flags a bad address', () => {
    expect(classifyOtpSendError({ status: 400, code: 'email_address_invalid' }, 'sign_up')).toBe('bad_email');
  });

  it('spots rate limits', () => {
    expect(classifyOtpSendError({ status: 429 }, 'sign_up')).toBe('rate_limited');
    expect(classifyOtpSendError({ status: 400, code: 'over_email_send_rate_limit' }, 'sign_in')).toBe('rate_limited');
  });

  it('says "no account" only on sign-in, and only when Supabase says so', () => {
    expect(classifyOtpSendError({ status: 422, code: 'otp_disabled' }, 'sign_in')).toBe('no_account');
    expect(classifyOtpSendError({ status: 422, code: 'otp_disabled' }, 'sign_up')).toBe('unavailable');
  });
});
