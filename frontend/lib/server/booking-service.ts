import { randomUUID } from "crypto";
import type { BookingRequest, BookingRequestInput } from "@/content/types";
import { hasSupabaseConfig } from "@/lib/env";
import { saveBookingRequestLocally } from "@/lib/server/local-booking-store";
import { sendBookingCopy, sendBookingNotification } from "@/lib/server/resend";
import { insertBookingRequest } from "@/lib/server/supabase";

export type BookingSubmissionResult = {
  bookingId: string;
  // "email-only": the database was unavailable, so the notification email
  // is the only record of this request.
  storage: "supabase" | "local" | "email-only";
  emailSent: boolean;
  emailError: string | null;
  // null: the visitor did not ask for a copy.
  copySent: boolean | null;
};

const SAVE_FAILED_MESSAGE =
  "Die Anfrage konnte gerade nicht gespeichert werden. Bitte versuche es später erneut oder ruf einfach an.";

export async function processBookingSubmission(
  input: BookingRequestInput,
  { sendCopy = false }: { sendCopy?: boolean } = {},
): Promise<
  | { success: true; result: BookingSubmissionResult }
  | { success: false; error: string }
> {
  let bookingId: string;
  let storage: BookingSubmissionResult["storage"];

  if (hasSupabaseConfig()) {
    const { data, error } = await insertBookingRequest(input);

    if (error || !data) {
      // E.g. a paused free-plan project. Do not give up yet: the email
      // below can still deliver the request.
      console.error(
        `[booking] Saving to Supabase FAILED: ${error ?? "no row returned"}`,
      );
      bookingId = randomUUID();
      storage = "email-only";
    } else {
      bookingId = data.id;
      storage = "supabase";
    }
  } else {
    const saved = await saveBookingRequestLocally(input);
    bookingId = saved.id;
    storage = "local";
  }

  const booking: BookingRequest = {
    id: bookingId,
    created_at: new Date().toISOString(),
    status: "new",
    ...input,
  };

  const emailResult = await sendBookingNotification(booking, {
    notStored: storage === "email-only",
  });

  // No personal data is logged, only the booking id.
  if (emailResult.skipped) {
    console.warn(
      `[booking] Notification email skipped for booking ${bookingId}: ${emailResult.error}`,
    );
  } else if (!emailResult.success) {
    console.error(
      `[booking] Notification email FAILED for booking ${bookingId} (stored in ${storage}): ${emailResult.error}`,
    );
  }

  // Neither stored nor emailed: the request is lost, so the visitor must
  // be told.
  if (storage === "email-only" && !emailResult.success) {
    console.error(
      `[booking] Booking ${bookingId} LOST: database and email both failed.`,
    );

    return { success: false, error: SAVE_FAILED_MESSAGE };
  }

  if (storage === "email-only") {
    console.warn(
      `[booking] Booking ${bookingId} delivered by email only; it is not in the database.`,
    );
  }

  // Only after the request itself was delivered: a copy must not suggest that
  // a lost request arrived. A failed copy does not fail the request.
  let copySent: boolean | null = null;

  if (sendCopy) {
    const copyResult = await sendBookingCopy(booking);
    copySent = copyResult.success;

    if (!copyResult.success) {
      console.error(
        `[booking] Copy for the visitor FAILED for booking ${bookingId}: ${copyResult.error}`,
      );
    }
  }

  return {
    success: true,
    result: {
      bookingId,
      storage,
      emailSent: emailResult.success,
      emailError: emailResult.error,
      copySent,
    },
  };
}
