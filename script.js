// ===== Edit these =====
const WHATSAPP_NUMBER = "919522586183"; // country code + number, no + or spaces

const JOBS = [
  { title: "Relationship Manager", place: "Bhind, Madhya Pradesh", type: "Full time" },
  { title: "Bank Clerk / Customer Service Executive", place: "Gwalior, Madhya Pradesh", type: "Full time" },
  { title: "Loan Officer", place: "Morena, Madhya Pradesh", type: "Full time" },
  { title: "Business Correspondent", place: "Bhind, Madhya Pradesh", type: "Field role" }
];
// ======================

const wa = text => "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text);

const list = document.getElementById("job-list");
if (JOBS.length === 0) {
  list.innerHTML = "<p class='sub'>No openings right now. Check back soon, or message us to be notified.</p>";
}
JOBS.forEach(j => {
  const el = document.createElement("div");
  el.className = "job";
  const info = document.createElement("div");
  const h = document.createElement("h3"); h.textContent = j.title;
  const p = document.createElement("p"); p.textContent = j.place + " · " + j.type;
  info.append(h, p);
  const a = document.createElement("a");
  a.className = "btn"; a.textContent = "Apply";
  a.href = wa("Hi Wishwork, I want to apply for: " + j.title + " (" + j.place + ")");
  a.target = "_blank"; a.rel = "noopener";
  el.append(info, a);
  list.append(el);
});

document.getElementById("send").addEventListener("click", () => {
  const name = document.getElementById("f-name").value.trim();
  const topic = document.getElementById("f-topic").value;
  const msg = document.getElementById("f-msg").value.trim();
  const text = "Hi Wishwork, I’m " + (name || "a visitor") + ". I’m interested in: " + topic + "." + (msg ? "\n" + msg : "");
  window.open(wa(text), "_blank", "noopener");
});

document.getElementById("yr").textContent = new Date().getFullYear();
