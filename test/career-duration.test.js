const test = require("node:test");
const assert = require("node:assert");
const { formatCareerDuration } = require("../assets/js/career-duration.js");

test("should show the base duration when the date is in the base month", () => {
  assert.strictEqual(formatCareerDuration(new Date(2026, 11, 31)), "7년 7개월");
});

test("should add one month when the next month starts", () => {
  assert.strictEqual(formatCareerDuration(new Date(2027, 0, 1)), "7년 8개월");
});

test("should omit months when the duration is a whole number of years", () => {
  assert.strictEqual(formatCareerDuration(new Date(2027, 4, 1)), "8년");
});

test("should not go below the base duration when the clock is in the past", () => {
  assert.strictEqual(formatCareerDuration(new Date(2025, 0, 1)), "7년 7개월");
});
