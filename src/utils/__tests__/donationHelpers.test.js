import {
  canTransitionTo,
  getNextStatus,
  getAvailableActions,
  isExpired,
  formatShortDate,
} from "../donationHelpers";

describe("donationHelpers (Unit Tests)", () => {
  test("validates allowed lifecycle status transitions", () => {
    expect(canTransitionTo("Available", "Accepted")).toBe(true);
    expect(canTransitionTo("Available", "Completed")).toBe(false);
    expect(canTransitionTo("Delivered", "Completed")).toBe(true);
    expect(canTransitionTo("Completed", "Cancelled")).toBe(false);
  });

  test("returns the next lifecycle stage or null at end", () => {
    expect(getNextStatus("Available")).toBe("Accepted");
    expect(getNextStatus("Picked Up")).toBe("Delivered");
    expect(getNextStatus("Completed")).toBeNull();
    expect(getNextStatus("Unknown")).toBeNull();
  });

  test("returns available actions for a given status", () => {
    expect(getAvailableActions("Available")).toEqual(["Accepted", "Cancelled"]);
    expect(getAvailableActions("Completed")).toEqual([]);
  });

  test("detects expired vs future donations", () => {
    expect(isExpired({ expiry: "2020-01-01T00:00:00Z" })).toBe(true);
    expect(isExpired({ expiry: "2099-01-01T00:00:00Z" })).toBe(false);
    expect(isExpired({})).toBe(false);
  });

  test("formats short dates and handles empty values", () => {
    expect(formatShortDate(null)).toBe("—");
    expect(formatShortDate("2027-03-20T10:00:00.000Z")).toContain("2027");
  });
});
