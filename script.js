const form = document.getElementById("event-form");
const eventList = document.getElementById("event-list");

let events = JSON.parse(localStorage.getItem("events")) || [];

function updateCountdown() {
  eventList.innerHTML = "";
  const now = new Date();

  events.forEach((event, index) => {
    const eventDate = new Date(event.date);
    const diff = eventDate - now;

    if (diff <= 0) {
      events.splice(index, 1);
      localStorage.setItem("events", JSON.stringify(events));
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    const li = document.createElement("li");
    li.textContent = `${event.name} → ${days}d ${hours}h ${minutes}m ${seconds}s`;
    eventList.appendChild(li);
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("event-name").value;
  const date = document.getElementById("event-date").value;

  events.push({ name, date });
  localStorage.setItem("events", JSON.stringify(events));
  form.reset();
  updateCountdown();
});

setInterval(updateCountdown, 1000);
updateCountdown();