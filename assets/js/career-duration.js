// Career length shown on the about page: 7y 7m as of December 2026, +1 every month.
// Update the base values when employment status changes.
(function () {
  const BASE_YEAR = 2026;
  const BASE_MONTH_INDEX = 11; // December
  const BASE_CAREER_MONTHS = 7 * 12 + 7;

  function formatCareerDuration(now) {
    const elapsed = (now.getFullYear() - BASE_YEAR) * 12 + (now.getMonth() - BASE_MONTH_INDEX);
    const total = BASE_CAREER_MONTHS + Math.max(elapsed, 0);
    const years = Math.floor(total / 12);
    const months = total % 12;
    return months ? `${years}년 ${months}개월` : `${years}년`;
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { formatCareerDuration };
  }

  if (typeof document !== "undefined") {
    const text = formatCareerDuration(new Date());
    document.querySelectorAll(".career-duration").forEach((element) => {
      element.textContent = text;
    });
  }
})();
