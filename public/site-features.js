(() => {
  "use strict";
  const currentYear = String(new Date().getFullYear());
  document.querySelectorAll("[data-current-year]").forEach((element) => {
    element.textContent = currentYear;
  });

  const clock = document.querySelector("[data-live-clock]");
  if (clock) {
    let formatter = null;
    try {
      formatter = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Dhaka",
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
      });
    } catch (error) {
      formatter = null;
    }
    const updateClock = () => {
      const now = new Date();
      clock.dateTime = now.toISOString();
      if (formatter) {
        clock.textContent = formatter.format(now);
      } else {
        const dhakaTime = new Date(now.getTime() + 6 * 60 * 60 * 1000);
        const hours = dhakaTime.getUTCHours();
        const hour = hours % 12 || 12;
        const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        const pad = (value) => String(value).padStart(2, "0");
        clock.textContent = `${pad(dhakaTime.getUTCDate())} ${months[dhakaTime.getUTCMonth()]} ${dhakaTime.getUTCFullYear()}, ${pad(hour)}:${pad(dhakaTime.getUTCMinutes())}:${pad(dhakaTime.getUTCSeconds())} ${hours >= 12 ? "PM" : "AM"}`;
      }
    };
    updateClock();
    window.setInterval(updateClock, 1000);
  }

  const mobileMenu = document.querySelector("[data-mobile-menu]");
  if (mobileMenu) {
    const mobileLinks = mobileMenu.querySelectorAll(".mobile-nav a");
    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.open = false;
      });
    });
  }
})();
