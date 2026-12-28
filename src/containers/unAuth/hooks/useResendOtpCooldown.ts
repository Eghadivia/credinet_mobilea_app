import { useCallback, useEffect, useState } from "react";

/** Default cooldown duration before OTP can be resent again. */
export const RESEND_OTP_COOLDOWN_SECONDS = 120;

/**
 * Countdown timer for OTP resend cooldown.
 * Returns remaining seconds and a helper to restart the timer after a successful resend.
 */
export const useResendOtpCooldown = (
  initialSeconds = RESEND_OTP_COOLDOWN_SECONDS,
) => {
  const [resendCooldown, setResendCooldown] = useState(initialSeconds);

  useEffect(() => {
    if (resendCooldown <= 0) {
      return undefined;
    }

    const timer = setInterval(() => {
      setResendCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, [resendCooldown]);

  const resetCooldown = useCallback(() => {
    setResendCooldown(initialSeconds);
  }, [initialSeconds]);

  return {
    resendCooldown,
    canResend: resendCooldown <= 0,
    resetCooldown,
  };
};
