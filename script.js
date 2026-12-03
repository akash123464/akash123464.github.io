// ===== Edit these =====
const WHATSAPP_NUMBER = "919522586183"; // country code + number, no + or spaces

const JOBS = [
  { title: "Relationship Manager", place: "Bhind, Madhya Pradesh" },
  { title: "Bank Clerk / Customer Service Executive", place: "Gwalior, Madhya Pradesh" },
  { title: "Loan Officer", place: "Morena, Madhya Pradesh" },
  { title: "Business Correspondent", place: "Bhind, Madhya Pradesh" }
];

const KITCHEN_POINTS = [
  "Location, kitchen layout and equipment",
  "FSSAI, GST and local licences",
  "Zomato and Swiggy listings, billing and inventory tools",
  "Staffing, supplies and daily operations"
];
// ======================

const wa = t => "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(t);
const dlg = document.getElementById("dlg");
const title = document.getElementById("dlg-title");
const body = document.getElementById("dlg-body");

function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text) n.textContent = text;
  return n;
}
function cta(label, msg) {
  const a = el("a", "cta", label + " →");
  a.href = wa(msg); a.target = "_blank"; a.rel = "noopener";
  return a;
}

function openKitchen() {
  title.textContent = "Start your cloud kitchen";
  body.replaceChildren();
  body.append(el("p", "", "You bring the food idea. We set up the kitchen and run it for you."));
  const ul = el("ul", "list");
  KITCHEN_POINTS.forEach(t => ul.append(el("li", "", t)));
  body.append(ul, cta("Talk to us on WhatsApp", "Hi Wishwork, I want to start a cloud kitchen business."));
  dlg.style.setProperty("--accent", "var(--emerald)");
  dlg.showModal();
}

function openJobs() {
  title.textContent = "Banking sector jobs";
  body.replaceChildren();
  if (JOBS.length === 0) {
    body.append(el("p", "", "No openings right now. Message us and we will tell you when one opens."),
      cta("Message us", "Hi Wishwork, please tell me about banking jobs."));
  } else {
    body.append(el("p", "", "Tap Apply to message us on WhatsApp."));
    JOBS.forEach(j => {
      const row = el("div", "job");
      const info = el("div");
      info.append(el("b", "", j.title), el("span", "", j.place));
      row.append(info, cta("Apply", "Hi Wishwork, I want to apply for: " + j.title + " (" + j.place + ")"));
      body.append(row);
    });
  }
  dlg.style.setProperty("--accent", "var(--gold)");
  dlg.showModal();
}

document.querySelector('[data-open="kitchen"]').addEventListener("click", openKitchen);
document.querySelector('[data-open="jobs"]').addEventListener("click", openJobs);
document.getElementById("close").addEventListener("click", () => dlg.close());
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
document.getElementById("yr").textContent = new Date().getFullYear();
