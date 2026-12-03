// ===== Edit these =====
const WHATSAPP_NUMBER = "919522586183"; // country code + number, no + or spaces

const KITCHEN = {
  title: "Start earning in under 8 days",
  stats: [["8 days", "to your first earnings"], ["0", "licence or tech worries"]],
  intro: "You don’t need to be an expert in business. You cook the food. We take care of everything else.",
  points: [
    "Your only job: make the food and hand it to the delivery partner",
    "All licences handled by us, including FSSAI, GST and local permits",
    "Technology handled by us: Zomato and Swiggy listings, billing and order tracking",
    "Kitchen setup, equipment and supplier guidance from day one",
    "Daily support, so you are never figuring it out alone"
  ],
  closing: "Your food. Your income. Our full support.",
  cta: "Start my cloud kitchen",
  msg: "Hi Wishwork, I want to start a cloud kitchen and begin earning in 8 days."
};

const BANK = {
  title: "Your banking career starts within 30 days",
  stats: [["30 days", "to your joining"], ["₹35,000", "starting salary per month"]],
  intro: "We place you in a bank job in your own state, so you build your career close to home and family. From the day you contact us, we guide you step by step until you are at your desk.",
  points: [
    "Job in the banking sector within 30 days",
    "Posting in your own state",
    "Starting salary of ₹35,000 per month",
    "Help with your profile, documents and applications",
    "Interview preparation and guidance until you join"
  ],
  closing: "A respected career, a steady salary, and a home you don’t have to leave.",
  cta: "Get my banking job",
  msg: "Hi Wishwork, I want a job in the banking sector in my state. Please guide me."
};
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

function show(d, accent) {
  title.textContent = d.title;
  body.replaceChildren();

  const stats = el("div", "stats");
  d.stats.forEach(([big, small]) => {
    const s = el("div", "stat");
    s.append(el("strong", "", big), el("span", "", small));
    stats.append(s);
  });

  const ul = el("ul", "list");
  d.points.forEach(t => ul.append(el("li", "", t)));

  const a = el("a", "cta", d.cta + " →");
  a.href = wa(d.msg); a.target = "_blank"; a.rel = "noopener";

  body.append(stats, el("p", "", d.intro), ul, el("p", "closing", d.closing), a);
  dlg.style.setProperty("--accent", accent);
  dlg.showModal();
  dlg.scrollTop = 0;
}

document.querySelector('[data-open="kitchen"]').addEventListener("click", () => show(KITCHEN, "var(--emerald)"));
document.querySelector('[data-open="jobs"]').addEventListener("click", () => show(BANK, "var(--gold)"));
document.getElementById("close").addEventListener("click", () => dlg.close());
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
document.getElementById("yr").textContent = new Date().getFullYear();
