document.addEventListener("DOMContentLoaded", () => {
  const STORAGE_KEY = "galentine_guests";

  /* RSVP FORM LOGIC */
  /* RSVP FORM LOGIC WITH FEEDBACK */
const form = document.getElementById("rsvpForm");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const input = document.getElementById("guestName");
    const button = form.querySelector("button");
    const name = input.value.trim();

    if (!name) return;

    let guests =
      JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

    /* Prevent duplicate names */
    if (guests.includes(name)) {
      alert("You're already on the list 💖");
      return;
    }

    guests.push(name);
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(guests)
    );

    /* UX feedback */
    button.disabled = true;
    button.textContent = "Saved 💕";

    const successMsg = document.createElement("p");
    successMsg.textContent = "You're officially invited 💌";
    successMsg.style.marginTop = "1rem";
    successMsg.style.color = "#ff4f9a";

    form.appendChild(successMsg);

    /* Optional redirect */
    setTimeout(() => {
      window.location.href = "guests.html";
    }, 1500);
  });
}

  /* GUEST LIST DISPLAY */
  /* ADMIN GUEST LIST */
const guestList = document.getElementById("guestList");
const adminToggle = document.getElementById("adminToggle");

let adminMode = false;

function renderGuestList() {
  guestList.innerHTML = "";

  const guests =
    JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

  guests.forEach((guest, index) => {
    const li = document.createElement("li");
    li.textContent = guest;

    if (adminMode) {
      const removeBtn = document.createElement("button");
      removeBtn.textContent = "✕";
      removeBtn.className = "remove-btn";

      removeBtn.addEventListener("click", () => {
        removeGuest(index);
      });

      li.appendChild(removeBtn);
    }

    guestList.appendChild(li);
  });
}

function removeGuest(index) {
  const guests =
    JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

  guests.splice(index, 1);
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(guests)
  );

  renderGuestList();
}

if (guestList) {
  renderGuestList();
}

if (adminToggle) {
  adminToggle.addEventListener("click", () => {
    if (!adminMode) {
      const code = prompt("Enter admin code:");

      if (code !== "4ppl3 p13") {
        alert("Incorrect code ❌");
        adminToggle.style.display = "none";
        return;
      }
    }

    adminMode = !adminMode;
    adminToggle.textContent = adminMode
      ? "Exit Admin 🔓"
      : "Admin Mode 🔒";

    renderGuestList();

    
  });

}

  /* COUNTDOWN TIMER */
  const countdownEl = document.getElementById("countdown");

  if (countdownEl) {
    const eventDate = new Date(
      "February 14, 2026 19:00:00"
    ).getTime();

    setInterval(() => {
      const now = Date.now();
      const diff = eventDate - now;

      if (diff <= 0) {
        countdownEl.textContent =
          "It’s Galentine’s Time 💖";
        return;
      }

      const days = Math.floor(
        diff / (1000 * 60 * 60 * 24)
      );
      const hours = Math.floor(
        (diff % (1000 * 60 * 60 * 24)) /
          (1000 * 60 * 60)
      );
      const minutes = Math.floor(
        (diff % (1000 * 60 * 60)) /
          (1000 * 60)
      );
      const seconds = Math.floor(
        (diff % (1000 * 60)) / 1000
      );

      countdownEl.textContent =
        `${days}d ${hours}h ${minutes}m ${seconds}s 💕`;
    }, 1000);
  }
});
