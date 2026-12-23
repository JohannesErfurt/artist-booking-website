import { type CreateEmailOptions, Resend } from "resend";
import { siteConfig } from "@/content/site";
import type { BookingRequest } from "@/content/types";
import { getServerEnv, hasResendConfig } from "@/lib/env";
import {
  BOOKING_COPY_SUBJECT,
  type BookingNotificationOptions,
  buildBookingCopyHtml,
  buildBookingCopyText,
  buildBookingNotificationHtml,
  buildBookingNotificationSubject,
  buildBookingNotificationText,
} from "@/lib/server/email-template";

export type BookingNotificationResult =
  | { success: true; skipped: false; error: null }
  | { success: false; skipped: boolean; error: string };

type EnvConfig = ReturnType<typeof getServerEnv>;

async function sendEmail(
  buildEmail: (env: EnvConfig) => CreateEmailOptions,
): Promise<BookingNotificationResult> {
  const env = getServerEnv();

  if (!hasResendConfig(env)) {
    return {
      success: false,
      skipped: true,
      error: "Resend is not configured.",
    };
  }

  const resend = new Resend(env.resendApiKey);

  try {
    const { error } = await resend.emails.send(buildEmail(env));

    if (error) {
      return { success: false, skipped: false, error: error.message };
    }
  } catch (error) {
    return {
      success: false,
      skipped: false,
      error: error instanceof Error ? error.message : "Unknown email error.",
    };
  }

  return { success: true, skipped: false, error: null };
}

export function sendBookingNotification(
  booking: BookingRequest,
  options: BookingNotificationOptions = {},
): Promise<BookingNotificationResult> {
  return sendEmail((env) => ({
    from: env.bookingNotificationFrom,
    to: env.bookingNotificationTo,
    // Replying to the notification reaches the person who sent the request.
    replyTo: booking.email,
    subject: buildBookingNotificationSubject(booking),
    html: buildBookingNotificationHtml(booking, options),
    text: buildBookingNotificationText(booking, options),
  }));
}

export function sendBookingCopy(
  booking: BookingRequest,
): Promise<BookingNotificationResult> {
  return sendEmail((env) => ({
    from: env.bookingNotificationFrom,
    to: booking.email,
    // The public contact address, not the possibly private notification inbox.
    replyTo: siteConfig.contactEmail,
    subject: BOOKING_COPY_SUBJECT,
    html: buildBookingCopyHtml(booking),
    text: buildBookingCopyText(booking),
  }));
}
