const STORAGE_KEY = "eventflow-crm-data-v2";
const AUTH_KEY = "eventflow-crm-auth-v2";

const leadStatuses = ["New", "Contacted", "Requirement Collected", "Quotation Sent", "Negotiation", "Won", "Lost"];
const followupStatuses = ["Pending", "Done", "Missed"];
const eventStatuses = ["Planning", "Confirmed", "Completed"];
const taskStatuses = ["Pending", "In Progress", "Completed", "Overdue"];
const paymentStatuses = ["Paid", "Unpaid", "Partial"];
const quoteStatuses = ["Draft", "Sent", "Accepted", "Rejected"];

function uid() {
  return window.crypto?.randomUUID ? crypto.randomUUID() : `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

const seedData = {
  leads: [
    {
      id: uid(),
      clientName: "Priya Mehra",
      phone: "9876543210",
      email: "priya@example.com",
      eventType: "Wedding",
      eventDate: "2026-12-14",
      city: "Delhi",
      budget: 850000,
      guests: 350,
      source: "Instagram",
      assignedTo: "Aman",
      status: "Quotation Sent",
      followUp: "2026-07-02",
      notes: "Royal pastel theme. Wants decor, photography, anchor, and bridal entry options."
    },
    {
      id: uid(),
      clientName: "Rohan Arora",
      phone: "9811122233",
      email: "rohan@example.com",
      eventType: "Birthday",
      eventDate: "2026-07-21",
      city: "Noida",
      budget: 75000,
      guests: 80,
      source: "Referral",
      assignedTo: "Ritika",
      status: "Contacted",
      followUp: "2026-07-01",
      notes: "Rooftop birthday with DJ, lights, snacks, and basic decor."
    },
    {
      id: uid(),
      clientName: "Apex Finserv",
      phone: "9999988888",
      email: "events@apexfinserv.in",
      eventType: "Corporate Event",
      eventDate: "2026-08-05",
      city: "Gurugram",
      budget: 420000,
      guests: 180,
      source: "Website",
      assignedTo: "Kabir",
      status: "Requirement Collected",
      followUp: "2026-06-30",
      notes: "Annual townhall. Stage, LED wall, AV, anchor, branding, lunch."
    },
    {
      id: uid(),
      clientName: "Kunal & Aditi",
      phone: "9898989898",
      email: "kunaladiti@example.com",
      eventType: "Engagement",
      eventDate: "2026-10-19",
      city: "Ghaziabad",
      budget: 250000,
      guests: 160,
      source: "Justdial",
      assignedTo: "Aman",
      status: "Won",
      followUp: "2026-07-04",
      notes: "Advance received. Convert to full planning timeline."
    },
    {
      id: uid(),
      clientName: "Delhi Heights School",
      phone: "9871203333",
      email: "admin@delhiheights.edu",
      eventType: "School Event",
      eventDate: "2026-09-12",
      city: "Delhi",
      budget: 180000,
      guests: 500,
      source: "Walk-in",
      assignedTo: "Ritika",
      status: "Negotiation",
      followUp: "2026-07-03",
      notes: "Annual function. Needs stage, sound, LED, seating, and backstage support."
    }
  ],
  followups: [
    {
      id: uid(),
      leadName: "Apex Finserv",
      phone: "9999988888",
      date: "2026-06-30",
      time: "16:30",
      assignedTo: "Kabir",
      status: "Pending",
      notes: "Confirm final guest count and whether lunch is required."
    },
    {
      id: uid(),
      leadName: "Priya Mehra",
      phone: "9876543210",
      date: "2026-07-02",
      time: "17:00",
      assignedTo: "Aman",
      status: "Pending",
      notes: "Explain quotation packages and collect venue photos."
    },
    {
      id: uid(),
      leadName: "Rohan Arora",
      phone: "9811122233",
      date: "2026-07-01",
      time: "12:00",
      assignedTo: "Ritika",
      status: "Done",
      notes: "Client wants a revised DJ + decor package."
    }
  ],
  events: [
    {
      id: uid(),
      name: "Kunal & Aditi Engagement",
      clientName: "Kunal & Aditi",
      eventType: "Engagement",
      date: "2026-10-19",
      venue: "The Grand Iris",
      city: "Ghaziabad",
      budget: 250000,
      guests: 160,
      manager: "Aman",
      status: "Confirmed"
    },
    {
      id: uid(),
      name: "Apex Annual Townhall",
      clientName: "Apex Finserv",
      eventType: "Corporate Event",
      date: "2026-08-05",
      venue: "Cyber Hub Hall 2",
      city: "Gurugram",
      budget: 420000,
      guests: 180,
      manager: "Ritika",
      status: "Planning"
    },
    {
      id: uid(),
      name: "Delhi Heights Annual Function",
      clientName: "Delhi Heights School",
      eventType: "School Event",
      date: "2026-09-12",
      venue: "School Auditorium",
      city: "Delhi",
      budget: 180000,
      guests: 500,
      manager: "Kabir",
      status: "Planning"
    }
  ],
  tasks: [
    {
      id: uid(),
      title: "Finalize floral decor theme",
      eventName: "Kunal & Aditi Engagement",
      assignedTo: "Aman",
      dueDate: "2026-07-10",
      priority: "High",
      status: "In Progress",
      notes: "Share two moodboards with client."
    },
    {
      id: uid(),
      title: "Book AV team",
      eventName: "Apex Annual Townhall",
      assignedTo: "Ritika",
      dueDate: "2026-07-03",
      priority: "Medium",
      status: "Pending",
      notes: "Need mic, projector, LED wall quote."
    },
    {
      id: uid(),
      title: "Confirm school stage layout",
      eventName: "Delhi Heights Annual Function",
      assignedTo: "Kabir",
      dueDate: "2026-07-08",
      priority: "Medium",
      status: "Pending",
      notes: "Collect stage dimensions and backstage entry points."
    },
    {
      id: uid(),
      title: "Send engagement invite design",
      eventName: "Kunal & Aditi Engagement",
      assignedTo: "Aman",
      dueDate: "2026-07-05",
      priority: "Low",
      status: "Completed",
      notes: "Client approved gold-white theme."
    }
  ],
  vendors: [
    {
      id: uid(),
      name: "BloomCraft Decor",
      category: "Decorator",
      phone: "9810001111",
      city: "Delhi",
      rate: "₹1.5L onwards",
      rating: "4.7",
      notes: "Best for weddings and engagement stages. Payment: 40% advance."
    },
    {
      id: uid(),
      name: "LensMagic Studios",
      category: "Photography",
      phone: "9822223333",
      city: "Noida",
      rate: "₹80K onwards",
      rating: "4.5",
      notes: "Strong candid team. Reliable delivery."
    },
    {
      id: uid(),
      name: "Royal Rasoi",
      category: "Catering",
      phone: "9833334444",
      city: "Gurugram",
      rate: "₹1,200/plate",
      rating: "4.6",
      notes: "Reliable for corporate and premium family events."
    },
    {
      id: uid(),
      name: "SonicWave AV",
      category: "Lights & Sound",
      phone: "9818181818",
      city: "Delhi NCR",
      rate: "₹45K onwards",
      rating: "4.4",
      notes: "Good LED wall and conference AV setup."
    }
  ],
  quotations: [
    {
      id: uid(),
      quoteNo: "EF-2026-001",
      clientName: "Priya Mehra",
      eventName: "Priya Mehra Wedding",
      date: "2026-06-29",
      validTill: "2026-07-06",
      status: "Sent",
      items: [
        { name: "Premium wedding decoration", amount: 150000 },
        { name: "Photography + candid team", amount: 80000 },
        { name: "Sound, lights and entry setup", amount: 50000 },
        { name: "Event management fee", amount: 70000 }
      ],
      notes: "Package excludes venue rent and catering."
    },
    {
      id: uid(),
      quoteNo: "EF-2026-002",
      clientName: "Apex Finserv",
      eventName: "Apex Annual Townhall",
      date: "2026-06-30",
      validTill: "2026-07-08",
      status: "Draft",
      items: [
        { name: "Stage and branding setup", amount: 90000 },
        { name: "AV and LED wall", amount: 140000 },
        { name: "Anchor + event crew", amount: 55000 },
        { name: "Management fee", amount: 45000 }
      ],
      notes: "Add catering after final guest count."
    }
  ],
  payments: [
    {
      id: uid(),
      clientName: "Kunal & Aditi",
      eventName: "Kunal & Aditi Engagement",
      type: "Client Advance",
      amount: 75000,
      mode: "UPI",
      dueDate: "2026-06-28",
      status: "Paid",
      notes: "Advance received."
    },
    {
      id: uid(),
      clientName: "Apex Finserv",
      eventName: "Apex Annual Townhall",
      type: "Client Balance",
      amount: 220000,
      mode: "Bank Transfer",
      dueDate: "2026-07-15",
      status: "Unpaid",
      notes: "Collect after PO confirmation."
    },
    {
      id: uid(),
      clientName: "EventFlow Internal",
      eventName: "Kunal & Aditi Engagement",
      type: "Vendor Payment",
      amount: 55000,
      mode: "Bank Transfer",
      dueDate: "2026-07-04",
      status: "Partial",
      notes: "Decorator advance pending."
    }
  ]
};

const state = {
  data: loadData(),
  currentView: "dashboard",
  leadStatusFilter: "All",
  globalQuery: "",
  modalType: null
};

const views = {
  dashboard: document.getElementById("dashboardView"),
  leads: document.getElementById("leadsView"),
  followups: document.getElementById("followupsView"),
  events: document.getElementById("eventsView"),
  tasks: document.getElementById("tasksView"),
  vendors: document.getElementById("vendorsView"),
  quotations: document.getElementById("quotationsView"),
  payments: document.getElementById("paymentsView"),
  reports: document.getElementById("reportsView"),
  settings: document.getElementById("settingsView")
};

const pageMeta = {
  dashboard: ["Overview", "Dashboard"],
  leads: ["Sales pipeline", "Leads"],
  followups: ["Reminder engine", "Follow-ups"],
  events: ["Planning board", "Events"],
  tasks: ["Execution", "Tasks"],
  vendors: ["Partner network", "Vendors"],
  quotations: ["Proposal desk", "Quotations"],
  payments: ["Finance", "Payments"],
  reports: ["Insights", "Reports"],
  settings: ["Prototype", "Settings"]
};

function clone(value) {
  if (window.structuredClone) return structuredClone(value);
  return JSON.parse(JSON.stringify(value));
}

function loadData() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return clone(seedData);

  try {
    const parsed = JSON.parse(saved);
    return {
      leads: parsed.leads || [],
      followups: parsed.followups || [],
      events: parsed.events || [],
      tasks: parsed.tasks || [],
      vendors: parsed.vendors || [],
      quotations: parsed.quotations || [],
      payments: parsed.payments || []
    };
  } catch {
    return clone(seedData);
  }
}

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.data));
}

function escapeHTML(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function formatCurrency(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(Number(value || 0));
}

function formatDate(value) {
  if (!value) return "—";
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  }).format(new Date(`${value}T00:00:00`));
}

function formatTime(value) {
  if (!value) return "—";
  const [hour = "00", minute = "00"] = String(value).split(":");
  const date = new Date();
  date.setHours(Number(hour), Number(minute), 0, 0);
  return new Intl.DateTimeFormat("en-IN", { hour: "numeric", minute: "2-digit" }).format(date);
}

function slug(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function searchableText(item, keys) {
  return keys.map((key) => item[key]).join(" ").toLowerCase();
}

function matchesGlobal(item, keys) {
  if (!state.globalQuery) return true;
  return searchableText(item, keys).includes(state.globalQuery);
}

function filteredCollection(collection, keys) {
  return collection.filter((item) => matchesGlobal(item, keys));
}

function countBy(items, key) {
  return items.reduce((acc, item) => {
    const value = item[key] || "Unknown";
    acc[value] = (acc[value] || 0) + 1;
    return acc;
  }, {});
}

function sum(items, key) {
  return items.reduce((total, item) => total + Number(item[key] || 0), 0);
}

function quoteTotal(quote) {
  return (quote.items || []).reduce((total, item) => total + Number(item.amount || 0), 0);
}

function daysFromToday(value) {
  if (!value) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const date = new Date(`${value}T00:00:00`);
  return Math.round((date - today) / 86400000);
}

function dueLabel(value) {
  const diff = daysFromToday(value);
  if (diff === null) return "No date";
  if (diff < 0) return `${Math.abs(diff)} day${Math.abs(diff) === 1 ? "" : "s"} overdue`;
  if (diff === 0) return "Today";
  if (diff === 1) return "Tomorrow";
  return `In ${diff} days`;
}

function whatsappLink(phone, name = "") {
  const digits = String(phone || "").replace(/\D/g, "");
  const normalized = digits.length === 10 ? `91${digits}` : digits;
  const message = encodeURIComponent(`Hi ${name || "there"}, this is regarding your event inquiry with EventFlow.`);
  return normalized ? `https://wa.me/${normalized}?text=${message}` : "#";
}

function toast(message) {
  const el = document.getElementById("toast");
  el.textContent = message;
  el.classList.remove("hidden");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.add("hidden"), 2300);
}

function init() {
  bindAuth();
  bindNavigation();
  bindModal();
  bindGlobalSearch();
  renderAll();

  if (localStorage.getItem(AUTH_KEY)) {
    showApp();
  }
}

function bindAuth() {
  document.getElementById("loginForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const email = document.getElementById("email").value || "admin@eventflow.in";
    localStorage.setItem(AUTH_KEY, JSON.stringify({ email, loggedInAt: new Date().toISOString() }));
    showApp(email);
  });

  document.getElementById("demoLogin").addEventListener("click", () => {
    const email = "admin@eventflow.in";
    localStorage.setItem(AUTH_KEY, JSON.stringify({ email, loggedInAt: new Date().toISOString() }));
    showApp(email);
  });

  document.getElementById("logoutBtn").addEventListener("click", () => {
    localStorage.removeItem(AUTH_KEY);
    document.getElementById("loginScreen").classList.remove("hidden");
    document.getElementById("appShell").classList.add("hidden");
  });
}

function showApp(email = null) {
  const auth = JSON.parse(localStorage.getItem(AUTH_KEY) || "{}");
  document.getElementById("currentUser").textContent = email || auth.email || "Admin";
  document.getElementById("loginScreen").classList.add("hidden");
  document.getElementById("appShell").classList.remove("hidden");
  setView(state.currentView);
}

function bindNavigation() {
  document.querySelectorAll(".nav-link").forEach((button) => {
    button.addEventListener("click", () => setView(button.dataset.view));
  });

  document.getElementById("quickLeadBtn").addEventListener("click", () => openModal("lead"));
}

function bindGlobalSearch() {
  document.getElementById("globalSearch").addEventListener("input", (event) => {
    state.globalQuery = event.target.value.trim().toLowerCase();
    renderAll();
  });
}

function setView(view) {
  state.currentView = view;
  document.querySelectorAll(".nav-link").forEach((button) => {
    button.classList.toggle("active", button.dataset.view === view);
  });
  Object.entries(views).forEach(([key, element]) => {
    element.classList.toggle("active-view", key === view);
  });

  const [eyebrow, title] = pageMeta[view] || pageMeta.dashboard;
  document.getElementById("sectionEyebrow").textContent = eyebrow;
  document.getElementById("pageTitle").textContent = title;
  renderAll();
}

function bindModal() {
  const modal = document.getElementById("crmModal");
  document.getElementById("closeModal").addEventListener("click", () => modal.close());
  document.getElementById("cancelModal").addEventListener("click", () => modal.close());

  document.getElementById("modalForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());
    saveModalPayload(payload);
    modal.close();
  });
}

function openModal(type) {
  state.modalType = type;
  const modal = document.getElementById("crmModal");
  const title = document.getElementById("modalTitle");
  const eyebrow = document.getElementById("modalEyebrow");
  const fields = document.getElementById("modalFields");

  const schema = getFormSchema(type);
  title.textContent = schema.title;
  eyebrow.textContent = schema.eyebrow;
  fields.innerHTML = schema.fields.map(createField).join("");
  document.getElementById("modalForm").reset();
  modal.showModal();
}

function createField(field) {
  const full = field.full ? " full" : "";
  const required = field.required ? "required" : "";
  const placeholder = field.placeholder ? `placeholder="${escapeHTML(field.placeholder)}"` : "";
  const value = field.value ? `value="${escapeHTML(field.value)}"` : "";
  const help = field.help ? `<span class="table-subtitle">${escapeHTML(field.help)}</span>` : "";

  if (field.type === "select") {
    return `
      <label class="${full}">${escapeHTML(field.label)}
        <select name="${escapeHTML(field.name)}" ${required}>
          ${field.options.map((option) => `<option value="${escapeHTML(option)}">${escapeHTML(option)}</option>`).join("")}
        </select>
        ${help}
      </label>
    `;
  }

  if (field.type === "textarea") {
    return `
      <label class="${full}">${escapeHTML(field.label)}
        <textarea name="${escapeHTML(field.name)}" ${placeholder}>${field.defaultText ? escapeHTML(field.defaultText) : ""}</textarea>
        ${help}
      </label>
    `;
  }

  return `
    <label class="${full}">${escapeHTML(field.label)}
      <input type="${escapeHTML(field.type)}" name="${escapeHTML(field.name)}" ${required} ${placeholder} ${value} />
      ${help}
    </label>
  `;
}

function getFormSchema(type) {
  const today = new Date().toISOString().slice(0, 10);

  const schemas = {
    lead: {
      eyebrow: "Sales",
      title: "Add New Lead",
      fields: [
        { label: "Client name", name: "clientName", type: "text", placeholder: "Rahul Sharma", required: true },
        { label: "Phone", name: "phone", type: "tel", placeholder: "9876543210", required: true },
        { label: "Email", name: "email", type: "email", placeholder: "client@example.com" },
        { label: "Event type", name: "eventType", type: "select", options: ["Wedding", "Birthday", "Corporate Event", "Engagement", "School Event", "College Fest", "Product Launch", "Other"] },
        { label: "Event date", name: "eventDate", type: "date", value: today },
        { label: "City", name: "city", type: "text", placeholder: "Delhi" },
        { label: "Budget", name: "budget", type: "number", placeholder: "500000" },
        { label: "Guests", name: "guests", type: "number", placeholder: "250" },
        { label: "Source", name: "source", type: "select", options: ["Instagram", "Website", "Referral", "Justdial", "Walk-in", "WhatsApp", "Google", "Other"] },
        { label: "Assigned to", name: "assignedTo", type: "text", placeholder: "Aman" },
        { label: "Status", name: "status", type: "select", options: leadStatuses },
        { label: "Follow-up date", name: "followUp", type: "date", value: today },
        { label: "Notes", name: "notes", type: "textarea", placeholder: "Client requirements, theme, services needed...", full: true }
      ]
    },
    followup: {
      eyebrow: "Reminder",
      title: "Add Follow-up",
      fields: [
        { label: "Lead / Client name", name: "leadName", type: "text", placeholder: "Priya Mehra", required: true },
        { label: "Phone", name: "phone", type: "tel", placeholder: "9876543210" },
        { label: "Date", name: "date", type: "date", value: today, required: true },
        { label: "Time", name: "time", type: "time", value: "17:00" },
        { label: "Assigned to", name: "assignedTo", type: "text", placeholder: "Aman" },
        { label: "Status", name: "status", type: "select", options: followupStatuses },
        { label: "Notes", name: "notes", type: "textarea", placeholder: "What should the sales person ask or confirm?", full: true }
      ]
    },
    event: {
      eyebrow: "Planning",
      title: "Create Event",
      fields: [
        { label: "Event name", name: "name", type: "text", placeholder: "Sharma Wedding", required: true },
        { label: "Client name", name: "clientName", type: "text", placeholder: "Rahul Sharma", required: true },
        { label: "Event type", name: "eventType", type: "select", options: ["Wedding", "Birthday", "Corporate Event", "Engagement", "School Event", "College Fest", "Other"] },
        { label: "Date", name: "date", type: "date", value: today },
        { label: "Venue", name: "venue", type: "text", placeholder: "The Leela Palace" },
        { label: "City", name: "city", type: "text", placeholder: "Delhi" },
        { label: "Budget", name: "budget", type: "number", placeholder: "1000000" },
        { label: "Guests", name: "guests", type: "number", placeholder: "300" },
        { label: "Manager", name: "manager", type: "text", placeholder: "Aman" },
        { label: "Status", name: "status", type: "select", options: eventStatuses }
      ]
    },
    task: {
      eyebrow: "Execution",
      title: "Add Task",
      fields: [
        { label: "Task title", name: "title", type: "text", placeholder: "Book decorator", required: true },
        { label: "Event name", name: "eventName", type: "text", placeholder: "Sharma Wedding" },
        { label: "Assigned to", name: "assignedTo", type: "text", placeholder: "Aman" },
        { label: "Due date", name: "dueDate", type: "date", value: today },
        { label: "Priority", name: "priority", type: "select", options: ["Low", "Medium", "High"] },
        { label: "Status", name: "status", type: "select", options: taskStatuses },
        { label: "Notes", name: "notes", type: "textarea", placeholder: "Task details...", full: true }
      ]
    },
    vendor: {
      eyebrow: "Network",
      title: "Add Vendor",
      fields: [
        { label: "Vendor name", name: "name", type: "text", placeholder: "BloomCraft Decor", required: true },
        { label: "Category", name: "category", type: "select", options: ["Decorator", "Catering", "Photography", "DJ", "Anchor", "Venue", "Makeup", "Lights & Sound", "Florist", "Other"] },
        { label: "Phone", name: "phone", type: "tel", placeholder: "9810001111" },
        { label: "City", name: "city", type: "text", placeholder: "Delhi" },
        { label: "Rate", name: "rate", type: "text", placeholder: "₹1L onwards" },
        { label: "Rating", name: "rating", type: "number", placeholder: "4.5" },
        { label: "Notes", name: "notes", type: "textarea", placeholder: "Payment terms, quality, past work...", full: true }
      ]
    },
    quotation: {
      eyebrow: "Proposal",
      title: "Create Quotation",
      fields: [
        { label: "Quote number", name: "quoteNo", type: "text", placeholder: "EF-2026-003", value: `EF-${new Date().getFullYear()}-${String(state.data.quotations.length + 1).padStart(3, "0")}` },
        { label: "Client name", name: "clientName", type: "text", placeholder: "Rahul Sharma", required: true },
        { label: "Event name", name: "eventName", type: "text", placeholder: "Sharma Wedding" },
        { label: "Date", name: "date", type: "date", value: today },
        { label: "Valid till", name: "validTill", type: "date", value: today },
        { label: "Status", name: "status", type: "select", options: quoteStatuses },
        {
          label: "Line items",
          name: "lineItems",
          type: "textarea",
          full: true,
          defaultText: "Decoration | 150000\nCatering | 300000\nPhotography | 80000\nManagement Fee | 70000",
          help: "Write one item per line in this format: Item name | amount"
        },
        { label: "Notes", name: "notes", type: "textarea", placeholder: "Terms, exclusions, package details...", full: true }
      ]
    },
    payment: {
      eyebrow: "Finance",
      title: "Add Payment",
      fields: [
        { label: "Client name", name: "clientName", type: "text", placeholder: "Rahul Sharma", required: true },
        { label: "Event name", name: "eventName", type: "text", placeholder: "Sharma Wedding" },
        { label: "Payment type", name: "type", type: "select", options: ["Client Advance", "Client Balance", "Vendor Payment", "Refund", "Other"] },
        { label: "Amount", name: "amount", type: "number", placeholder: "50000", required: true },
        { label: "Mode", name: "mode", type: "select", options: ["UPI", "Cash", "Bank Transfer", "Card", "Cheque"] },
        { label: "Due date", name: "dueDate", type: "date", value: today },
        { label: "Status", name: "status", type: "select", options: paymentStatuses },
        { label: "Notes", name: "notes", type: "textarea", placeholder: "Transaction details...", full: true }
      ]
    }
  };

  return schemas[type];
}

function parseQuoteItems(text) {
  const items = String(text || "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [name, amount] = line.split("|").map((value) => value.trim());
      return { name: name || "Custom item", amount: Number(String(amount || "0").replace(/[^0-9.-]/g, "")) || 0 };
    });

  return items.length ? items : [{ name: "Event management fee", amount: 0 }];
}

function saveModalPayload(payload) {
  const id = uid();
  const type = state.modalType;

  if (type === "lead") {
    state.data.leads.unshift({ id, ...payload, budget: Number(payload.budget || 0), guests: Number(payload.guests || 0) });
    if (payload.followUp) {
      state.data.followups.unshift({
        id: uid(),
        leadName: payload.clientName,
        phone: payload.phone,
        date: payload.followUp,
        time: "17:00",
        assignedTo: payload.assignedTo,
        status: "Pending",
        notes: `Follow up for ${payload.eventType || "event"} enquiry.`
      });
    }
    toast("Lead added to pipeline");
  }

  if (type === "followup") {
    state.data.followups.unshift({ id, ...payload });
    toast("Follow-up added");
  }

  if (type === "event") {
    state.data.events.unshift({ id, ...payload, budget: Number(payload.budget || 0), guests: Number(payload.guests || 0) });
    toast("Event created");
  }

  if (type === "task") {
    state.data.tasks.unshift({ id, ...payload });
    toast("Task added");
  }

  if (type === "vendor") {
    state.data.vendors.unshift({ id, ...payload });
    toast("Vendor added");
  }

  if (type === "quotation") {
    const { lineItems, ...quote } = payload;
    state.data.quotations.unshift({ id, ...quote, items: parseQuoteItems(lineItems) });
    toast("Quotation created");
  }

  if (type === "payment") {
    state.data.payments.unshift({ id, ...payload, amount: Number(payload.amount || 0) });
    toast("Payment entry added");
  }

  saveData();
  renderAll();
}

function renderAll() {
  renderDashboard();
  renderLeads();
  renderFollowups();
  renderEvents();
  renderTasks();
  renderVendors();
  renderQuotations();
  renderPayments();
  renderReports();
  renderSettings();
}

function metricCard(label, value, note, icon = "↗") {
  return `
    <article class="metric-card">
      <div class="metric-topline">
        <span class="label">${escapeHTML(label)}</span>
        <span class="metric-icon">${escapeHTML(icon)}</span>
      </div>
      <strong class="value">${escapeHTML(value)}</strong>
      <p>${escapeHTML(note)}</p>
    </article>
  `;
}

function renderDashboard() {
  const { leads, followups, events, tasks, payments, quotations } = state.data;
  const newLeads = leads.filter((lead) => lead.status === "New").length;
  const activeEvents = events.filter((event) => event.status !== "Completed").length;
  const pendingFollowups = followups.filter((followup) => followup.status === "Pending").length;
  const paid = payments.filter((payment) => payment.status === "Paid");
  const pendingPayments = payments.filter((payment) => payment.status !== "Paid");
  const paidAmount = sum(paid, "amount");
  const pendingAmount = sum(pendingPayments, "amount");
  const pipelineValue = sum(leads.filter((lead) => lead.status !== "Lost"), "budget");
  const wonCount = leads.filter((lead) => lead.status === "Won").length;
  const conversionRate = leads.length ? Math.round((wonCount / leads.length) * 100) : 0;
  const completedTasks = tasks.filter((task) => task.status === "Completed").length;
  const taskCompletion = tasks.length ? Math.round((completedTasks / tasks.length) * 100) : 0;
  const paymentHealth = paidAmount + pendingAmount ? Math.round((paidAmount / (paidAmount + pendingAmount)) * 100) : 0;
  const health = Math.round((conversionRate * 0.35) + (taskCompletion * 0.35) + (paymentHealth * 0.30));
  const upcomingEvents = events
    .filter((event) => daysFromToday(event.date) >= 0)
    .sort((a, b) => new Date(`${a.date}T00:00:00`) - new Date(`${b.date}T00:00:00`))
    .slice(0, 4);
  const nextFollowups = followups
    .filter((followup) => followup.status === "Pending")
    .sort((a, b) => new Date(`${a.date}T${a.time || "00:00"}`) - new Date(`${b.date}T${b.time || "00:00"}`))
    .slice(0, 5);

  views.dashboard.innerHTML = `
    <div class="dashboard-hero">
      <section class="hero-panel">
        <span class="soft-pill">Professional MVP workspace</span>
        <h2>Lead pipeline, follow-ups, quotations, events, vendors, and payments in one place.</h2>
        <p>Use this prototype to show event planners exactly how their WhatsApp, Excel, UPI screenshots, vendor calls, and client follow-ups can become one clean CRM.</p>
        <div class="hero-actions">
          <button class="primary-btn" onclick="openModal('lead')">+ Capture Lead</button>
          <button class="secondary-btn" onclick="openModal('quotation')">Create Quotation</button>
          <button class="secondary-btn" onclick="setView('followups')">Today’s Follow-ups</button>
        </div>
      </section>

      <section class="health-panel card">
        <div class="section-head">
          <h2>Business Health</h2>
          <span class="badge ${health >= 70 ? "won" : health >= 45 ? "negotiation" : "lost"}">${health >= 70 ? "Strong" : health >= 45 ? "Watch" : "Risk"}</span>
        </div>
        <div class="health-ring" style="--ring:${health}%">
          <div>
            <strong>${health}%</strong>
            <span>Score</span>
          </div>
        </div>
        <div class="health-list">
          <div><span>Lead conversion</span><strong>${conversionRate}%</strong></div>
          <div><span>Task completion</span><strong>${taskCompletion}%</strong></div>
          <div><span>Collection ratio</span><strong>${paymentHealth}%</strong></div>
        </div>
      </section>
    </div>

    <div class="grid-cards">
      ${metricCard("New Leads", String(newLeads), `${leads.length} total leads`, "◈")}
      ${metricCard("Active Events", String(activeEvents), `${events.length} events created`, "□")}
      ${metricCard("Pending Follow-ups", String(pendingFollowups), "Calls/reminders to complete", "◎")}
      ${metricCard("Pipeline Value", formatCurrency(pipelineValue), "Open + won lead budgets", "₹")}
    </div>

    <div class="panel-grid">
      <section class="card">
        <div class="section-head">
          <h2>Lead Pipeline</h2>
          <button class="mini-btn" onclick="setView('leads')">Open leads</button>
        </div>
        <div class="pipeline-grid">
          ${leadStatuses.map((status) => renderPipelineStage(status)).join("")}
        </div>
      </section>

      <section class="card">
        <div class="section-head">
          <h2>Follow-up Queue</h2>
          <button class="mini-btn" onclick="openModal('followup')">+ Add</button>
        </div>
        <div class="activity-list">
          ${nextFollowups.map((followup) => `
            <div class="timeline-item">
              <span class="timeline-dot"></span>
              <div>
                <strong>${escapeHTML(followup.leadName)}</strong>
                <p>${escapeHTML(dueLabel(followup.date))} · ${escapeHTML(formatTime(followup.time))} · ${escapeHTML(followup.assignedTo || "Unassigned")}</p>
              </div>
            </div>
          `).join("") || `<div class="empty-state">No pending follow-ups right now.</div>`}
        </div>
      </section>
    </div>

    <div class="panel-grid">
      <section class="card">
        <div class="section-head">
          <h2>Upcoming Events</h2>
          <button class="mini-btn" onclick="openModal('event')">+ Event</button>
        </div>
        <div class="activity-list">
          ${upcomingEvents.map((event) => `
            <div class="activity-item">
              <span class="activity-dot"></span>
              <div>
                <strong>${escapeHTML(event.name)}</strong>
                <p>${escapeHTML(formatDate(event.date))} · ${escapeHTML(event.venue || "Venue TBD")} · ${escapeHTML(event.manager || "No manager")}</p>
              </div>
            </div>
          `).join("") || `<div class="empty-state">No upcoming events yet.</div>`}
        </div>
      </section>

      <section class="card">
        <div class="section-head">
          <h2>Finance Snapshot</h2>
          <button class="mini-btn" onclick="setView('payments')">Open payments</button>
        </div>
        <div class="chart-bars">
          ${chartRow("Collected", paidAmount, Math.max(paidAmount, pendingAmount, 1))}
          ${chartRow("Pending", pendingAmount, Math.max(paidAmount, pendingAmount, 1))}
          ${chartRow("Quote Value", quotations.reduce((total, quote) => total + quoteTotal(quote), 0), Math.max(quotations.reduce((total, quote) => total + quoteTotal(quote), 0), paidAmount, pendingAmount, 1))}
        </div>
      </section>
    </div>
  `;
}

function renderPipelineStage(status) {
  const stageLeads = state.data.leads.filter((lead) => lead.status === status);
  const value = sum(stageLeads, "budget");
  return `
    <article class="kanban-card">
      <h3>${escapeHTML(status)} <span>${stageLeads.length}</span></h3>
      <span class="badge ${slug(status)}">${formatCurrency(value)}</span>
      ${stageLeads.slice(0, 2).map((lead) => `
        <div class="lead-mini">
          <strong>${escapeHTML(lead.clientName)}</strong>
          <p>${escapeHTML(lead.eventType)} · ${escapeHTML(formatCurrency(lead.budget))}</p>
        </div>
      `).join("")}
    </article>
  `;
}

function chartRow(label, value, max) {
  const width = Math.max(4, Math.round((Number(value || 0) / Math.max(Number(max || 1), 1)) * 100));
  return `
    <div class="chart-row">
      <span>${escapeHTML(label)}</span>
      <div class="bar-bg"><div class="bar-fill" style="width:${width}%"></div></div>
      <strong>${escapeHTML(formatCurrency(value))}</strong>
    </div>
  `;
}

function getVisibleLeads() {
  return state.data.leads.filter((lead) => {
    const statusMatch = state.leadStatusFilter === "All" || lead.status === state.leadStatusFilter;
    return statusMatch && matchesGlobal(lead, ["clientName", "phone", "email", "eventType", "city", "source", "assignedTo", "status", "notes"]);
  });
}

function renderLeads() {
  const leads = getVisibleLeads();
  const allStatuses = ["All", ...leadStatuses];

  views.leads.innerHTML = `
    <div class="toolbar">
      <div>
        <strong>Lead Management</strong>
        <p class="muted">Capture event enquiries, assign owners, update status, and never miss the next follow-up.</p>
      </div>
      <div class="toolbar-actions">
        <button class="secondary-btn" onclick="exportLeadsCSV()">Export CSV</button>
        <button class="primary-btn" onclick="openModal('lead')">+ Add Lead</button>
      </div>
    </div>

    <div class="toolbar">
      <div class="filter-group">
        ${allStatuses.map((status) => `
          <button class="filter-pill ${state.leadStatusFilter === status ? "active" : ""}" onclick="setLeadFilter('${escapeHTML(status)}')">${escapeHTML(status)}</button>
        `).join("")}
      </div>
    </div>

    <div class="pipeline-grid" style="margin-bottom:16px;">
      ${leadStatuses.map((status) => renderPipelineStage(status)).join("")}
    </div>

    ${leads.length ? `
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Client</th>
              <th>Event</th>
              <th>Budget</th>
              <th>Source</th>
              <th>Status</th>
              <th>Follow-up</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            ${leads.map((lead) => `
              <tr>
                <td>
                  <span class="table-title">${escapeHTML(lead.clientName)}</span>
                  <span class="table-subtitle">${escapeHTML(lead.phone)} · ${escapeHTML(lead.city || "No city")}</span>
                </td>
                <td>
                  ${escapeHTML(lead.eventType)}
                  <span class="table-subtitle">${escapeHTML(formatDate(lead.eventDate))} · ${escapeHTML(lead.guests || 0)} guests</span>
                </td>
                <td>${escapeHTML(formatCurrency(lead.budget))}</td>
                <td>${escapeHTML(lead.source || "—")}<span class="table-subtitle">Owner: ${escapeHTML(lead.assignedTo || "Unassigned")}</span></td>
                <td>
                  <select class="status-select" onchange="updateLeadStatus('${lead.id}', this.value)">
                    ${leadStatuses.map((status) => `<option value="${escapeHTML(status)}" ${status === lead.status ? "selected" : ""}>${escapeHTML(status)}</option>`).join("")}
                  </select>
                </td>
                <td>${escapeHTML(formatDate(lead.followUp))}<span class="table-subtitle">${escapeHTML(dueLabel(lead.followUp))}</span></td>
                <td>
                  <div class="actions-row">
                    <a class="mini-btn" href="tel:${escapeHTML(lead.phone)}">Call</a>
                    <a class="mini-btn" target="_blank" rel="noreferrer" href="${whatsappLink(lead.phone, lead.clientName)}">WhatsApp</a>
                    <button class="mini-btn" onclick="deleteItem('leads', '${lead.id}')">Delete</button>
                  </div>
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    ` : `<div class="empty-state">No leads match this view. Add a lead or clear your search/filter.</div>`}
  `;
}

function renderFollowups() {
  const followups = filteredCollection(state.data.followups, ["leadName", "phone", "assignedTo", "status", "notes"])
    .sort((a, b) => new Date(`${a.date}T${a.time || "00:00"}`) - new Date(`${b.date}T${b.time || "00:00"}`));
  const pending = followups.filter((followup) => followup.status === "Pending");
  const missed = followups.filter((followup) => followup.status === "Missed");

  views.followups.innerHTML = `
    <div class="grid-cards" style="margin-bottom:16px;">
      ${metricCard("Pending", String(pending.length), "Need action", "◎")}
      ${metricCard("Done", String(followups.filter((item) => item.status === "Done").length), "Completed calls", "✓")}
      ${metricCard("Missed", String(missed.length), "Reschedule quickly", "!")}
      ${metricCard("Today", String(followups.filter((item) => dueLabel(item.date) === "Today").length), "Scheduled today", "⌁")}
    </div>

    <div class="toolbar">
      <div>
        <strong>Follow-up System</strong>
        <p class="muted">Event companies lose clients when calls are forgotten. Keep every reminder assigned and tracked.</p>
      </div>
      <button class="primary-btn" onclick="openModal('followup')">+ Add Follow-up</button>
    </div>

    ${followups.length ? `
      <div class="followup-grid">
        ${followups.map((followup) => `
          <article class="followup-card">
            <div class="card-title-row">
              <div>
                <h3>${escapeHTML(followup.leadName)}</h3>
                <p>${escapeHTML(formatDate(followup.date))} · ${escapeHTML(formatTime(followup.time))} · ${escapeHTML(dueLabel(followup.date))}</p>
              </div>
              <span class="badge ${slug(followup.status)}">${escapeHTML(followup.status)}</span>
            </div>
            <p>${escapeHTML(followup.notes || "No notes added.")}</p>
            <div class="meta-grid">
              <div><span>Owner</span><strong>${escapeHTML(followup.assignedTo || "Unassigned")}</strong></div>
              <div><span>Phone</span><strong>${escapeHTML(followup.phone || "—")}</strong></div>
            </div>
            <div class="actions-row">
              <button class="mini-btn" onclick="updateFollowupStatus('${followup.id}', 'Done')">Mark Done</button>
              <button class="mini-btn" onclick="updateFollowupStatus('${followup.id}', 'Missed')">Missed</button>
              <a class="mini-btn" href="${whatsappLink(followup.phone, followup.leadName)}" target="_blank" rel="noreferrer">WhatsApp</a>
              <button class="mini-btn" onclick="deleteItem('followups', '${followup.id}')">Delete</button>
            </div>
          </article>
        `).join("")}
      </div>
    ` : `<div class="empty-state">No follow-ups yet. Add reminders from leads or the follow-up button.</div>`}
  `;
}

function renderEvents() {
  const events = filteredCollection(state.data.events, ["name", "clientName", "eventType", "venue", "city", "manager", "status"]);

  views.events.innerHTML = `
    <div class="toolbar">
      <div>
        <strong>Event Management</strong>
        <p class="muted">Create confirmed events and track venue, date, guest count, manager, and planning status.</p>
      </div>
      <button class="primary-btn" onclick="openModal('event')">+ Create Event</button>
    </div>

    ${events.length ? `
      <div class="event-grid">
        ${events.map((event) => {
          const eventTasks = state.data.tasks.filter((task) => task.eventName === event.name);
          const completed = eventTasks.filter((task) => task.status === "Completed").length;
          const progress = eventTasks.length ? Math.round((completed / eventTasks.length) * 100) : event.status === "Completed" ? 100 : event.status === "Confirmed" ? 55 : 25;
          return `
            <article class="event-card">
              <div class="card-title-row">
                <div>
                  <h3>${escapeHTML(event.name)}</h3>
                  <p>${escapeHTML(event.clientName)} · ${escapeHTML(event.eventType)}</p>
                </div>
                <span class="badge ${slug(event.status)}">${escapeHTML(event.status)}</span>
              </div>
              <div class="meta-grid">
                <div><span>Date</span><strong>${escapeHTML(formatDate(event.date))}</strong></div>
                <div><span>Budget</span><strong>${escapeHTML(formatCurrency(event.budget))}</strong></div>
                <div><span>Venue</span><strong>${escapeHTML(event.venue || "TBD")}</strong></div>
                <div><span>Manager</span><strong>${escapeHTML(event.manager || "Unassigned")}</strong></div>
              </div>
              <div>
                <div class="section-head" style="margin-bottom:8px;"><h2>Planning Progress</h2><span class="muted">${progress}%</span></div>
                <div class="progress-track"><div class="progress-fill" style="width:${progress}%"></div></div>
              </div>
              <div class="actions-row">
                <button class="mini-btn" onclick="openModal('task')">+ Task</button>
                <button class="mini-btn" onclick="deleteItem('events', '${event.id}')">Delete</button>
              </div>
            </article>
          `;
        }).join("")}
      </div>
    ` : `<div class="empty-state">No events yet. Convert won leads into events.</div>`}
  `;
}

function renderTasks() {
  const tasks = filteredCollection(state.data.tasks, ["title", "eventName", "assignedTo", "priority", "status", "notes"]);

  views.tasks.innerHTML = `
    <div class="toolbar">
      <div>
        <strong>Task Management</strong>
        <p class="muted">Assign event execution work like decorators, AV team, stage design, invitations, and vendor confirmations.</p>
      </div>
      <button class="primary-btn" onclick="openModal('task')">+ Add Task</button>
    </div>

    <div class="kanban-grid four" style="margin-bottom:16px;">
      ${taskStatuses.map((status) => {
        const column = tasks.filter((task) => task.status === status);
        return `
          <article class="kanban-card">
            <h3>${escapeHTML(status)} <span>${column.length}</span></h3>
            ${column.slice(0, 4).map((task) => `
              <div class="task-mini">
                <strong>${escapeHTML(task.title)}</strong>
                <p>${escapeHTML(task.eventName || "No event")} · ${escapeHTML(dueLabel(task.dueDate))}</p>
              </div>
            `).join("") || `<p class="muted">No tasks.</p>`}
          </article>
        `;
      }).join("")}
    </div>

    ${tasks.length ? `
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Task</th>
              <th>Event</th>
              <th>Assigned</th>
              <th>Due</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            ${tasks.map((task) => `
              <tr>
                <td><span class="table-title">${escapeHTML(task.title)}</span><span class="table-subtitle">${escapeHTML(task.notes || "—")}</span></td>
                <td>${escapeHTML(task.eventName || "—")}</td>
                <td>${escapeHTML(task.assignedTo || "—")}</td>
                <td>${escapeHTML(formatDate(task.dueDate))}<span class="table-subtitle">${escapeHTML(dueLabel(task.dueDate))}</span></td>
                <td><span class="badge ${slug(task.priority)}">${escapeHTML(task.priority)}</span></td>
                <td>
                  <select class="status-select" onchange="updateTaskStatus('${task.id}', this.value)">
                    ${taskStatuses.map((status) => `<option value="${escapeHTML(status)}" ${status === task.status ? "selected" : ""}>${escapeHTML(status)}</option>`).join("")}
                  </select>
                </td>
                <td><button class="mini-btn" onclick="deleteItem('tasks', '${task.id}')">Delete</button></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    ` : `<div class="empty-state">No tasks yet. Add your first execution task.</div>`}
  `;
}

function renderVendors() {
  const vendors = filteredCollection(state.data.vendors, ["name", "category", "phone", "city", "rate", "rating", "notes"]);

  views.vendors.innerHTML = `
    <div class="toolbar">
      <div>
        <strong>Vendor Database</strong>
        <p class="muted">Store decorators, caterers, photographers, venues, DJs, anchors, AV teams, and other event partners.</p>
      </div>
      <button class="primary-btn" onclick="openModal('vendor')">+ Add Vendor</button>
    </div>

    ${vendors.length ? `
      <div class="vendor-grid" style="margin-bottom:16px;">
        ${vendors.map((vendor) => `
          <article class="vendor-card">
            <div class="card-title-row">
              <div>
                <h3>${escapeHTML(vendor.name)}</h3>
                <p>${escapeHTML(vendor.category)} · ${escapeHTML(vendor.city || "Delhi NCR")}</p>
              </div>
              <span class="badge won">★ ${escapeHTML(vendor.rating || "—")}</span>
            </div>
            <div class="meta-grid">
              <div><span>Rate</span><strong>${escapeHTML(vendor.rate || "Ask")}</strong></div>
              <div><span>Phone</span><strong>${escapeHTML(vendor.phone || "—")}</strong></div>
            </div>
            <p>${escapeHTML(vendor.notes || "No notes added.")}</p>
            <div class="actions-row">
              <a class="mini-btn" href="tel:${escapeHTML(vendor.phone)}">Call</a>
              <button class="mini-btn" onclick="deleteItem('vendors', '${vendor.id}')">Delete</button>
            </div>
          </article>
        `).join("")}
      </div>
    ` : `<div class="empty-state">No vendors yet. Add preferred vendors here.</div>`}
  `;
}

function renderQuotations() {
  const quotations = filteredCollection(state.data.quotations, ["quoteNo", "clientName", "eventName", "status", "notes"]);
  const totalQuoteValue = quotations.reduce((total, quote) => total + quoteTotal(quote), 0);
  const acceptedValue = quotations.filter((quote) => quote.status === "Accepted").reduce((total, quote) => total + quoteTotal(quote), 0);

  views.quotations.innerHTML = `
    <div class="grid-cards" style="margin-bottom:16px;">
      ${metricCard("Total Quotes", String(quotations.length), "Created proposals", "₹")}
      ${metricCard("Quote Value", formatCurrency(totalQuoteValue), "All quotation totals", "↗")}
      ${metricCard("Accepted Value", formatCurrency(acceptedValue), "Won proposal amount", "✓")}
      ${metricCard("Sent/Draft", String(quotations.filter((quote) => ["Sent", "Draft"].includes(quote.status)).length), "Needs follow-up", "◎")}
    </div>

    <div class="toolbar">
      <div>
        <strong>Quotation Builder</strong>
        <p class="muted">Create polished package estimates for decor, catering, photography, sound, lights, and management fee.</p>
      </div>
      <button class="primary-btn" onclick="openModal('quotation')">+ Create Quotation</button>
    </div>

    ${quotations.length ? `
      <div class="quote-grid">
        ${quotations.map((quote) => `
          <article class="quote-card">
            <div class="card-title-row">
              <div>
                <h3>${escapeHTML(quote.quoteNo || "Quotation")}</h3>
                <p>${escapeHTML(quote.clientName)} · ${escapeHTML(quote.eventName || "Event")}</p>
              </div>
              <span class="badge ${slug(quote.status)}">${escapeHTML(quote.status)}</span>
            </div>
            <div class="meta-grid">
              <div><span>Total</span><strong>${escapeHTML(formatCurrency(quoteTotal(quote)))}</strong></div>
              <div><span>Valid Till</span><strong>${escapeHTML(formatDate(quote.validTill))}</strong></div>
            </div>
            <div class="list-stack">
              ${(quote.items || []).map((item) => `
                <div class="report-line">
                  <span class="activity-dot"></span>
                  <div><strong>${escapeHTML(item.name)}</strong><p>${escapeHTML(formatCurrency(item.amount))}</p></div>
                </div>
              `).join("")}
            </div>
            <p>${escapeHTML(quote.notes || "No quotation notes added.")}</p>
            <div class="actions-row">
              <button class="mini-btn" onclick="downloadQuotation('${quote.id}')">Download</button>
              <button class="mini-btn" onclick="updateQuoteStatus('${quote.id}', 'Sent')">Mark Sent</button>
              <button class="mini-btn" onclick="updateQuoteStatus('${quote.id}', 'Accepted')">Accept</button>
              <button class="mini-btn" onclick="deleteItem('quotations', '${quote.id}')">Delete</button>
            </div>
          </article>
        `).join("")}
      </div>
    ` : `<div class="empty-state">No quotations yet. Create your first package quote.</div>`}
  `;
}

function renderPayments() {
  const payments = filteredCollection(state.data.payments, ["clientName", "eventName", "type", "mode", "status", "notes"]);
  const totalPaid = payments.filter((payment) => payment.status === "Paid").reduce((total, payment) => total + Number(payment.amount || 0), 0);
  const totalPending = payments.filter((payment) => payment.status !== "Paid").reduce((total, payment) => total + Number(payment.amount || 0), 0);

  views.payments.innerHTML = `
    <div class="grid-cards" style="margin-bottom:16px;">
      ${metricCard("Collected", formatCurrency(totalPaid), "Paid entries", "✓")}
      ${metricCard("Pending", formatCurrency(totalPending), "Unpaid + partial", "◎")}
      ${metricCard("Payment Entries", String(payments.length), "Client + vendor", "↗")}
      ${metricCard("Unpaid Entries", String(payments.filter((payment) => payment.status !== "Paid").length), "Need follow-up", "!")}
    </div>

    <div class="toolbar">
      <div>
        <strong>Payment Tracking</strong>
        <p class="muted">Track client advances, balances, vendor payments, refunds, modes, due dates, and pending amounts.</p>
      </div>
      <div class="toolbar-actions">
        <button class="secondary-btn" onclick="exportPaymentsCSV()">Export CSV</button>
        <button class="primary-btn" onclick="openModal('payment')">+ Add Payment</button>
      </div>
    </div>

    ${payments.length ? `
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Client</th>
              <th>Event</th>
              <th>Type</th>
              <th>Amount</th>
              <th>Mode</th>
              <th>Due</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            ${payments.map((payment) => `
              <tr>
                <td><span class="table-title">${escapeHTML(payment.clientName)}</span><span class="table-subtitle">${escapeHTML(payment.notes || "—")}</span></td>
                <td>${escapeHTML(payment.eventName || "—")}</td>
                <td>${escapeHTML(payment.type)}</td>
                <td>${escapeHTML(formatCurrency(payment.amount))}</td>
                <td>${escapeHTML(payment.mode)}</td>
                <td>${escapeHTML(formatDate(payment.dueDate))}<span class="table-subtitle">${escapeHTML(dueLabel(payment.dueDate))}</span></td>
                <td>
                  <select class="status-select" onchange="updatePaymentStatus('${payment.id}', this.value)">
                    ${paymentStatuses.map((status) => `<option value="${escapeHTML(status)}" ${status === payment.status ? "selected" : ""}>${escapeHTML(status)}</option>`).join("")}
                  </select>
                </td>
                <td><button class="mini-btn" onclick="deleteItem('payments', '${payment.id}')">Delete</button></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    ` : `<div class="empty-state">No payments yet. Add client advance or vendor payment entries.</div>`}
  `;
}

function renderReports() {
  const leadsBySource = countBy(state.data.leads, "source");
  const leadsByType = countBy(state.data.leads, "eventType");
  const maxSourceCount = Math.max(1, ...Object.values(leadsBySource));
  const maxTypeCount = Math.max(1, ...Object.values(leadsByType));
  const eventValue = sum(state.data.events, "budget");
  const conversionRate = state.data.leads.length ? Math.round((state.data.leads.filter((lead) => lead.status === "Won").length / state.data.leads.length) * 100) : 0;
  const totalQuoteValue = state.data.quotations.reduce((total, quote) => total + quoteTotal(quote), 0);

  views.reports.innerHTML = `
    <div class="grid-cards" style="margin-bottom:16px;">
      ${metricCard("Conversion Rate", `${conversionRate}%`, "Won leads / total leads", "◈")}
      ${metricCard("Event Value", formatCurrency(eventValue), "Budget across events", "₹")}
      ${metricCard("Quote Value", formatCurrency(totalQuoteValue), "Active proposal value", "↗")}
      ${metricCard("Tasks Completed", String(state.data.tasks.filter((task) => task.status === "Completed").length), "Execution progress", "✓")}
    </div>

    <div class="panel-grid">
      <section class="card">
        <div class="section-head">
          <h2>Leads by Source</h2>
        </div>
        <div class="chart-bars">
          ${Object.entries(leadsBySource).map(([source, count]) => `
            <div class="chart-row">
              <span>${escapeHTML(source)}</span>
              <div class="bar-bg"><div class="bar-fill" style="width:${Math.max(8, (count / maxSourceCount) * 100)}%"></div></div>
              <strong>${count}</strong>
            </div>
          `).join("") || `<div class="empty-state">No lead sources yet.</div>`}
        </div>
      </section>

      <section class="card">
        <div class="section-head">
          <h2>Event Type Demand</h2>
        </div>
        <div class="chart-bars">
          ${Object.entries(leadsByType).map(([type, count]) => `
            <div class="chart-row">
              <span>${escapeHTML(type)}</span>
              <div class="bar-bg"><div class="bar-fill" style="width:${Math.max(8, (count / maxTypeCount) * 100)}%"></div></div>
              <strong>${count}</strong>
            </div>
          `).join("") || `<div class="empty-state">No event type data yet.</div>`}
        </div>
      </section>
    </div>

    <div class="panel-grid">
      <section class="card">
        <div class="section-head"><h2>Owner Notes</h2></div>
        <div class="list-stack">
          <div class="report-line"><span class="activity-dot"></span><div><strong>Best first sale angle</strong><p>Show how follow-up reminders and lead status reduce lost enquiries from Instagram, WhatsApp, and referrals.</p></div></div>
          <div class="report-line"><span class="activity-dot"></span><div><strong>Next backend upgrade</strong><p>Add real users, roles, database, quotation PDF, WhatsApp API, and automated reminders.</p></div></div>
          <div class="report-line"><span class="activity-dot"></span><div><strong>Ideal customer</strong><p>Small wedding planners, decorators, banquet teams, and corporate event agencies in Delhi NCR.</p></div></div>
        </div>
      </section>

      <section class="card">
        <div class="section-head"><h2>Recent Activity</h2></div>
        <div class="activity-list">
          ${state.data.leads.slice(0, 4).map((lead) => `
            <div class="activity-item">
              <span class="activity-dot"></span>
              <div><strong>${escapeHTML(lead.clientName)}</strong><p>${escapeHTML(lead.status)} · ${escapeHTML(lead.eventType)} · ${escapeHTML(formatCurrency(lead.budget))}</p></div>
            </div>
          `).join("")}
        </div>
      </section>
    </div>
  `;
}

function renderSettings() {
  views.settings.innerHTML = `
    <div class="settings-grid">
      <section class="card">
        <h2>Prototype Settings</h2>
        <p class="muted">This version is a professional static frontend. It runs in Chrome and can be pushed directly to GitHub, Vercel, Netlify, or Cloudflare Pages.</p>
        <div class="actions">
          <button class="secondary-btn" onclick="resetDemoData()">Reset Demo Data</button>
          <button class="danger-btn" onclick="clearAllData()">Clear All Data</button>
        </div>
      </section>

      <section class="card">
        <h2>Deployment Settings</h2>
        <p class="muted">Use these settings for static hosting:</p>
        <pre class="code-block">Framework preset: Other / None
Build command: none
Output directory: .
Install command: npm install</pre>
      </section>

      <section class="card">
        <h2>What Works</h2>
        <p class="muted">Demo login, dashboard, lead pipeline, follow-ups, events, tasks, vendor CRM, quotation builder, payment tracker, reports, global search, CSV exports, and browser data persistence.</p>
      </section>

      <section class="card">
        <h2>Not Production Ready Yet</h2>
        <p class="muted">Real authentication, cloud database, staff roles, backups, permissions, quotation PDF, WhatsApp API, payment gateway, and server-side security are still backend upgrades.</p>
      </section>
    </div>
  `;
}

function setLeadFilter(status) {
  state.leadStatusFilter = status;
  renderLeads();
}

function updateLeadStatus(id, status) {
  const lead = state.data.leads.find((item) => item.id === id);
  if (!lead) return;
  lead.status = status;
  saveData();
  renderAll();
  toast(`Lead marked ${status}`);
}

function updateFollowupStatus(id, status) {
  const followup = state.data.followups.find((item) => item.id === id);
  if (!followup) return;
  followup.status = status;
  saveData();
  renderAll();
  toast(`Follow-up marked ${status}`);
}

function updateTaskStatus(id, status) {
  const task = state.data.tasks.find((item) => item.id === id);
  if (!task) return;
  task.status = status;
  saveData();
  renderAll();
  toast(`Task marked ${status}`);
}

function updatePaymentStatus(id, status) {
  const payment = state.data.payments.find((item) => item.id === id);
  if (!payment) return;
  payment.status = status;
  saveData();
  renderAll();
  toast(`Payment marked ${status}`);
}

function updateQuoteStatus(id, status) {
  const quote = state.data.quotations.find((item) => item.id === id);
  if (!quote) return;
  quote.status = status;
  saveData();
  renderAll();
  toast(`Quotation marked ${status}`);
}

function deleteItem(collection, id) {
  state.data[collection] = state.data[collection].filter((item) => item.id !== id);
  saveData();
  renderAll();
  toast("Deleted");
}

function resetDemoData() {
  state.data = clone(seedData);
  saveData();
  renderAll();
  toast("Demo data reset");
}

function clearAllData() {
  state.data = { leads: [], followups: [], events: [], tasks: [], vendors: [], quotations: [], payments: [] };
  saveData();
  renderAll();
  toast("All CRM data cleared");
}

function csvDownload(filename, headers, rows) {
  const csvRows = [headers.join(",")];
  rows.forEach((row) => {
    const values = row.map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`);
    csvRows.push(values.join(","));
  });

  const blob = new Blob([csvRows.join("\n")], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function exportLeadsCSV() {
  const headers = ["Client", "Phone", "Email", "Event Type", "Event Date", "City", "Budget", "Guests", "Source", "Assigned", "Status", "Follow Up", "Notes"];
  const rows = getVisibleLeads().map((lead) => [
    lead.clientName,
    lead.phone,
    lead.email,
    lead.eventType,
    lead.eventDate,
    lead.city,
    lead.budget,
    lead.guests,
    lead.source,
    lead.assignedTo,
    lead.status,
    lead.followUp,
    lead.notes
  ]);
  csvDownload("eventflow-leads.csv", headers, rows);
  toast("Leads exported");
}

function exportPaymentsCSV() {
  const headers = ["Client", "Event", "Type", "Amount", "Mode", "Due Date", "Status", "Notes"];
  const rows = state.data.payments.map((payment) => [payment.clientName, payment.eventName, payment.type, payment.amount, payment.mode, payment.dueDate, payment.status, payment.notes]);
  csvDownload("eventflow-payments.csv", headers, rows);
  toast("Payments exported");
}

function downloadQuotation(id) {
  const quote = state.data.quotations.find((item) => item.id === id);
  if (!quote) return;

  const itemLines = (quote.items || []).map((item) => `- ${item.name}: ${formatCurrency(item.amount)}`).join("\n");
  const content = `EventFlow CRM Quotation\n\nQuote No: ${quote.quoteNo}\nClient: ${quote.clientName}\nEvent: ${quote.eventName || "—"}\nDate: ${formatDate(quote.date)}\nValid Till: ${formatDate(quote.validTill)}\nStatus: ${quote.status}\n\nItems:\n${itemLines}\n\nTotal: ${formatCurrency(quoteTotal(quote))}\n\nNotes:\n${quote.notes || "—"}\n`;

  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${slug(quote.quoteNo || "eventflow-quotation")}.txt`;
  a.click();
  URL.revokeObjectURL(url);
  toast("Quotation downloaded");
}

window.setView = setView;
window.openModal = openModal;
window.setLeadFilter = setLeadFilter;
window.updateLeadStatus = updateLeadStatus;
window.updateFollowupStatus = updateFollowupStatus;
window.updateTaskStatus = updateTaskStatus;
window.updatePaymentStatus = updatePaymentStatus;
window.updateQuoteStatus = updateQuoteStatus;
window.deleteItem = deleteItem;
window.resetDemoData = resetDemoData;
window.clearAllData = clearAllData;
window.exportLeadsCSV = exportLeadsCSV;
window.exportPaymentsCSV = exportPaymentsCSV;
window.downloadQuotation = downloadQuotation;

init();
