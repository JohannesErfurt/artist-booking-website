import { siteConfig } from "@/content/site";
import type { BookingRequest } from "@/content/types";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

// 2026-12-01 -> 01.12.2026
function formatEventDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-");
  return year && month && day ? `${day}.${month}.${year}` : isoDate;
}

export type BookingNotificationOptions = {
  // True when the request could not be saved to the database.
  notStored?: boolean;
};

const NOT_STORED_NOTICE =
  "Achtung: Diese Anfrage konnte nicht in der Datenbank gespeichert werden. Diese E-Mail ist der einzige Nachweis – bitte nicht löschen.";

function getBookingFields(booking: BookingRequest) {
  return [
    ["Name", booking.name],
    ["E-Mail", booking.email],
    ["Telefon", booking.phone],
    ["Datum der Feier", formatEventDate(booking.event_date)],
    ["Ort der Feier", booking.event_location],
    ["Anlass", booking.event_type],
    ["Anzahl der Gäste", String(booking.guest_count)],
  ] as const;
}

export function buildBookingNotificationSubject(
  booking: BookingRequest,
): string {
  return `Neue Anfrage: ${booking.event_type} am ${formatEventDate(booking.event_date)} (${booking.name})`;
}

type EmailContent = {
  title: string;
  heading: string;
  intro?: string;
  notice?: string;
  footer: string;
};

function renderText(booking: BookingRequest, content: EmailContent): string {
  return [
    content.heading,
    "",
    ...(content.intro ? [content.intro, ""] : []),
    ...(content.notice ? [content.notice, ""] : []),
    ...getBookingFields(booking).map(([label, value]) => `${label}: ${value}`),
    "",
    "Nachricht:",
    booking.message,
    "",
    content.footer,
  ].join("\n");
}

function renderHtml(booking: BookingRequest, content: EmailContent): string {
  const intro = content.intro
    ? `<p style="margin:0 0 16px;">${escapeHtml(content.intro)}</p>`
    : "";
  const notice = content.notice
    ? `<p style="margin:0 0 16px;padding:12px;border:1px solid #d11f37;background:#fef2f3;color:#7a1626;font-size:14px;">${escapeHtml(content.notice)}</p>`
    : "";

  const rows = getBookingFields(booking)
    .map(
      ([label, value]) =>
        `<tr><th align="left" valign="top" style="padding:6px 16px 6px 0;white-space:nowrap;">${escapeHtml(label)}</th><td style="padding:6px 0;">${escapeHtml(value)}</td></tr>`,
    )
    .join("");

  // A complete document with padding on a wrapper element: mail clients that
  // size their preview to the content otherwise cut off the last line.
  return `<!DOCTYPE html>
<html lang="de">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeHtml(content.title)}</title>
  </head>
  <body style="margin:0;padding:0;">
    <div style="max-width:600px;padding:24px 16px 48px;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.5;color:#1c1412;">
      <h1 style="margin:0 0 16px;font-size:22px;line-height:1.3;">${escapeHtml(content.heading)}</h1>
      ${intro}
      ${notice}
      <table border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse;font-size:16px;">
        ${rows}
      </table>
      <h2 style="margin:24px 0 8px;font-size:18px;">Nachricht</h2>
      <p style="margin:0 0 24px;">${escapeHtml(booking.message).replaceAll("\n", "<br />")}</p>
      <p style="margin:0;padding:12px 0 0;border-top:1px solid #eadfd7;font-size:14px;color:#6b5d58;">${escapeHtml(content.footer)}</p>
      <div style="height:24px;line-height:24px;">&nbsp;</div>
    </div>
  </body>
</html>`;
}

function getNotificationContent(
  booking: BookingRequest,
  options: BookingNotificationOptions,
): EmailContent {
  return {
    title: "Neue Buchungsanfrage",
    heading: "Neue Buchungsanfrage über die Website",
    notice: options.notStored ? NOT_STORED_NOTICE : undefined,
    footer: `Zum Antworten einfach auf diese E-Mail antworten – die Antwort geht direkt an ${booking.name}.`,
  };
}

export function buildBookingNotificationText(
  booking: BookingRequest,
  options: BookingNotificationOptions = {},
): string {
  return renderText(booking, getNotificationContent(booking, options));
}

export function buildBookingNotificationHtml(
  booking: BookingRequest,
  options: BookingNotificationOptions = {},
): string {
  return renderHtml(booking, getNotificationContent(booking, options));
}

// Fixed text without visitor input: anyone can enter a foreign address.
export const BOOKING_COPY_SUBJECT = `Kopie deiner Anfrage an ${siteConfig.name}`;

const COPY_CONTENT: EmailContent = {
  title: BOOKING_COPY_SUBJECT,
  heading: "Kopie deiner Anfrage",
  intro: `Vielen Dank für deine Anfrage an ${siteConfig.name}! Hier ist eine Kopie deiner Angaben. Die Anfrage ist noch keine verbindliche Buchung.`,
  footer:
    "Fragen oder Änderungen? Antworte einfach auf diese E-Mail. Falls du diese Anfrage nicht gesendet hast, kannst du die E-Mail ignorieren.",
};

export function buildBookingCopyText(booking: BookingRequest): string {
  return renderText(booking, COPY_CONTENT);
}

export function buildBookingCopyHtml(booking: BookingRequest): string {
  return renderHtml(booking, COPY_CONTENT);
}
