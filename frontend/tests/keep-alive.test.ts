import { beforeEach, describe, expect, it, vi } from "vitest";

const { selectMock, getServerEnvMock } = vi.hoisted(() => ({
  selectMock: vi.fn(),
  getServerEnvMock: vi.fn(),
}));

vi.mock("@/lib/env", () => ({ getServerEnv: getServerEnvMock }));
vi.mock("@/lib/server/supabase", () => ({
  getSupabaseClient: () => ({ from: () => ({ select: selectMock }) }),
}));

import { GET } from "@/app/api/keep-alive/route";

function request(token?: string) {
  return new Request("http://localhost/api/keep-alive", {
    headers: token ? { authorization: `Bearer ${token}` } : {},
  });
}

describe("GET /api/keep-alive", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    getServerEnvMock.mockReturnValue({
      isProduction: true,
      cronSecret: "test-secret",
    });
  });

  it("runs five queries when authorized", async () => {
    selectMock.mockResolvedValue({ error: null });

    const response = await GET(request("test-secret"));

    expect(response.status).toBe(200);
    expect(selectMock).toHaveBeenCalledTimes(5);
  });

  it("rejects a wrong secret without touching the database", async () => {
    const response = await GET(request("wrong"));

    expect(response.status).toBe(401);
    expect(selectMock).not.toHaveBeenCalled();
  });

  it("reports a failed query", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    selectMock.mockResolvedValue({ error: { message: "boom" } });

    const response = await GET(request("test-secret"));

    expect(response.status).toBe(500);
    expect(selectMock).toHaveBeenCalledTimes(1);
  });
});
