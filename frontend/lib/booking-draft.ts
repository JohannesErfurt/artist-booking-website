import type { BookingRequestFormData } from "@/lib/validation/booking";

const STORAGE_KEY = "booking-draft";

// The draft lives in sessionStorage: it survives visiting another page or a
// reload, stays on the visitor's device, and is gone once the tab is closed.
// Storage can be unavailable (e.g. blocked by the browser); the form must
// keep working without it.

export function saveBookingDraft(values: BookingRequestFormData): void {
  try {
    // The spam protection token is single-use and expires, so it is left out.
    window.sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ ...values, turnstileToken: undefined }),
    );
  } catch {
    // Without storage there is simply no draft.
  }
}

// Returns only known fields whose type matches the default value.
export function loadBookingDraft(
  defaults: BookingRequestFormData,
): Partial<BookingRequestFormData> {
  try {
    const stored: unknown = JSON.parse(
      window.sessionStorage.getItem(STORAGE_KEY) ?? "{}",
    );

    if (typeof stored !== "object" || stored === null) {
      return {};
    }

    return Object.fromEntries(
      Object.entries(stored).filter(
        ([key, value]) =>
          key !== "turnstileToken" &&
          Object.hasOwn(defaults, key) &&
          typeof value === typeof defaults[key as keyof BookingRequestFormData],
      ),
    );
  } catch {
    return {};
  }
}

export function clearBookingDraft(): void {
  try {
    window.sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // Nothing stored, nothing to clear.
  }
}
