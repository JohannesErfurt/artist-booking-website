import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  clearBookingDraft,
  loadBookingDraft,
  saveBookingDraft,
} from "@/lib/booking-draft";
import type { BookingRequestFormData } from "@/lib/validation/booking";

const defaults: BookingRequestFormData = {
  name: "",
  email: "",
  phone: "",
  event_date: "",
  event_location: "",
  event_type: "Geburtstag",
  guest_count: 1,
  message: "",
  send_copy: false,
  turnstileToken: undefined,
};

describe("booking draft", () => {
  let store: Map<string, string>;

  beforeEach(() => {
    store = new Map();
    vi.stubGlobal("window", {
      sessionStorage: {
        getItem: (key: string) => store.get(key) ?? null,
        setItem: (key: string, value: string) => store.set(key, value),
        removeItem: (key: string) => store.delete(key),
      },
    });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("restores saved values without the spam protection token", () => {
    saveBookingDraft({
      ...defaults,
      name: "Alex",
      guest_count: 40,
      turnstileToken: "token",
    });

    expect([...store.values()].join()).not.toContain("token");
    expect(loadBookingDraft(defaults)).toMatchObject({
      name: "Alex",
      guest_count: 40,
    });
  });

  it("returns nothing after the draft is cleared", () => {
    saveBookingDraft({ ...defaults, name: "Alex" });
    clearBookingDraft();

    expect(loadBookingDraft(defaults)).toEqual({});
  });

  it("ignores unknown fields, wrong types and broken data", () => {
    store.set("booking-draft", '{"name":5,"other":"x","message":"Hallo"}');
    expect(loadBookingDraft(defaults)).toEqual({ message: "Hallo" });

    store.set("booking-draft", "{broken");
    expect(loadBookingDraft(defaults)).toEqual({});
  });

  it("does not crash when storage is blocked", () => {
    vi.stubGlobal("window", {
      get sessionStorage() {
        throw new Error("blocked");
      },
    });

    expect(() => saveBookingDraft(defaults)).not.toThrow();
    expect(() => clearBookingDraft()).not.toThrow();
    expect(loadBookingDraft(defaults)).toEqual({});
  });
});
