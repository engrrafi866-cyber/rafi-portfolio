(() => {
  "use strict";
  const currentYear = String(new Date().getFullYear());
  document.querySelectorAll("[data-current-year]").forEach((element) => {
    element.textContent = currentYear;
  });

  const clock = document.querySelector("[data-live-clock]");
  if (clock) {
    const formatter = new Intl.DateTimeFormat("en-BD", {
      timeZone: "Asia/Dhaka",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true
    });
    const updateClock = () => {
      const now = new Date();
      clock.dateTime = now.toISOString();
      clock.textContent = formatter.format(now);
    };
    updateClock();
    window.setInterval(updateClock, 1000);
  }

  const mobileMenu = document.querySelector("[data-mobile-menu]");
  mobileMenu?.querySelectorAll(".mobile-nav a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.open = false;
    });
  });
})();
