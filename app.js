const STORAGE_KEY = "eventflow-crm-data-v1";
const AUTH_KEY = "eventflow-crm-auth-v1";

const leadStatuses = ["New", "Contacted", "Quoted", "Won", "Lost"];
const eventStatuses = ["Planning", "Confirmed", "Completed"];
const taskStatuses = ["Pending", "In Progress", "Completed", "Overdue"];
const paymentStatuses = ["Paid", "Unpaid", "Partial"];

const seedData = {
  leads: [
    {
      id: crypto.randomUUID(),
      clientName: "Priya Mehra",
      phone: "9876543210",
      eventType: "Wedding",
      eventDate: "2026-12-14",
      city: "Delhi",
      budget: 850000,
      guests: 350,
      source: "Instagram",
      status: "Quoted",
      followUp: "2026-07-02",
      notes: "Royal pastel theme, wants quotation with decor + photography."
    },
    {
      id: crypto.randomUUID(),
      clientName: "Rohan Arora",
      phone: "9811122233",
      eventType: "Birthday",
      eventDate: "2026-07-21",
      city: "Noida",
      budget: 75000,
      guests: 80,
      source: "Referral",
      status: "Contacted",
      followUp: "2026-07-01",
      notes: "Rooftop birthday with DJ and lights."
    },
    {
      id: crypto.randomUUID(),
      clientName: "Apex Finserv",
      phone: "9999988888",
      eventType: "Corporate Event",
      eventDate: "2026-08-05",
      city: "Gurugram",
      budget: 420000,
      guests: 180,
      source: "Website",
      status: "New",
      followUp: "2026-06-30",
      notes: "Annual townhall, stage, AV, anchor, lunch."
    },
    {
      id: crypto.randomUUID(),
      clientName: "Kunal & Aditi",
      phone: "9898989898",
      eventType: "Engagement",
      eventDate: "2026-10-19",
      city: "Ghaziabad",
      budget: 250000,
      guests: 160,
      source: "Justdial",
      status: "Won",
      followUp: "2026-07-04",
      notes: "Advance received. Convert to event planning timeline."
    }
  ],
  events: [
    {
      id: crypto.randomUUID(),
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
      id: crypto.randomUUID(),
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
    }
  ],
  tasks: [
    {
      id: crypto.randomUUID(),
      title: "Finalize floral decor theme",
      eventName: "Kunal & Aditi Engagement",
      assignedTo: "Aman",
      dueDate: "2026-07-10",
      priority: "High",
      status: "In Progress",
      notes: "Share two moodboards with client."
    },
    {
      id: crypto.randomUUID(),
      title: "Book AV team",
      eventName: "Apex Annual Townhall",
      assignedTo: "Ritika",
      dueDate: "2026-07-03",
      priority: "Medium",
      status: "Pending",
      notes: "Need mic, projector, LED wall quote."
    }
  ],
  vendors: [
    {
      id: crypto.randomUUID(),
      name: "BloomCraft Decor",
      category: "Decorator",
      phone: "9810001111",
      city: "Delhi",
      rate: "₹1.5L onwards",
      rating: "4.7",
      notes: "Good for weddings and engagements."
    },
    {
      id: crypto.randomUUID(),
      name: "LensMagic Studios",
      category: "Photography",
      phone: "9822223333",
      city: "Noida",
      rate: "₹80K onwards",
      rating: "4.5",
      notes: "Strong candid team."
    },
    {
      id: crypto.randomUUID(),
      name: "Royal Rasoi",
      category: "Catering",
      phone: "9833334444",
      city: "Gurugram",
      rate: "₹1,200/plate",
      rating: "4.6",
      notes: "Reliable for corporate events."
    }
  ],
  payments: [
    {
      id: crypto.randomUUID(),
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
      id: crypto.randomUUID(),
      clientName: "Apex Finserv",
      eventName: "Apex Annual Townhall",
      type: "Client Balance",
      amount: 220000,
      mode: "Bank Transfer",
      dueDate: "2026-07-15",
      status: "Unpaid",
      notes: "Collect after PO confirmation."
    }
  ]
};

const state = {
  data: loadData(),
  currentView: "dashboard",
  leadQuery: "",
  leadStatusFilter: "All",
  globalQuery: "",
  modalType: null
};

const views = {
  dashboard: document.getElementById("dashboardView"),
  leads: document.getElementById("leadsView"),
  events: document.getElementById("eventsView"),
  tasks: document.getElementById("tasksView"),
  vendors: document.getElementById("vendorsView"),
  payments: document.getElementById("paymentsView"),
  reports: document.getElementById("reportsView"),
  settings: document.getElementById("settingsView")
};

const pageMeta = {
  dashboard: ["Overview", "Dashboard"],
  leads: ["Sales pipeline", "Leads"],
  events: ["Planning board", "Events"],
  tasks: ["Execution", "Tasks"],
  vendors: ["Partner network", "Vendors"],
  payments: ["Finance", "Payments"],
  reports: ["Insights", "Reports"],
  settings: ["Prototype", "Settings"]
};

function loadData() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return structuredClone(seedData);

  try {
    return JSON.parse(saved);
  } catch {
    return structuredClone(seedData);
  }
}

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.data));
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
  }).format(new Date(value));
}

function slug(value) {
  return String(value || "").toLowerCase().replace(/\s+/g, "-");
}

function toast(message) {
  const el = document.getElementById("toast");
  el.textContent = message;
  el.classList.remove("hidden");
  setTimeout(() => el.classList.add("hidden"), 2200);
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
    localStorage.setItem(AUTH_KEY, JSON.stringify({ email: "admin@eventflow.in", loggedInAt: new Date().toISOString() }));
    showApp("admin@eventflow.in");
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

  const [eyebrow, title] = pageMeta[view];
  document.getElementById("sectionEyebrow").textContent = eyebrow;
  document.getElementById("pageTitle").textContent = title;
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
  const placeholder = field.placeholder ? `placeholder="${field.placeholder}"` : "";
  const value = field.value ? `value="${field.value}"` : "";

  if (field.type === "select") {
    return `
      <label class="${full}">${field.label}
        <select name="${field.name}" ${required}>
          ${field.options.map((option) => `<option value="${option}">${option}</option>`).join("")}
        </select>
      </label>
    `;
  }

  if (field.type === "textarea") {
    return `
      <label class="${full}">${field.label}
        <textarea name="${field.name}" ${placeholder}></textarea>
      </label>
    `;
  }

  return `
    <label class="${full}">${field.label}
      <input type="${field.type}" name="${field.name}" ${required} ${placeholder} ${value} />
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
        { label: "Client name", name: "clientName", type: "text", placeholder: "Priya Mehra", required: true },
        { label: "Phone", name: "phone", type: "tel", placeholder: "9876543210", required: true },
        { label: "Event type", name: "eventType", type: "select", options: ["Wedding", "Birthday", "Corporate Event", "Engagement", "College Fest", "Product Launch", "Other"] },
        { label: "Event date", name: "eventDate", type: "date", value: today },
        { label: "City", name: "city", type: "text", placeholder: "Delhi" },
        { label: "Budget", name: "budget", type: "number", placeholder: "500000" },
        { label: "Guests", name: "guests", type: "number", placeholder: "250" },
        { label: "Source", name: "source", type: "select", options: ["Instagram", "Website", "Referral", "Justdial", "Walk-in", "WhatsApp", "Other"] },
        { label: "Status", name: "status", type: "select", options: leadStatuses },
        { label: "Follow-up date", name: "followUp", type: "date", value: today },
        { label: "Notes", name: "notes", type: "textarea", placeholder: "Client requirements, theme, services needed...", full: true }
      ]
    },
    event: {
      eyebrow: "Planning",
      title: "Create Event",
      fields: [
        { label: "Event name", name: "name", type: "text", placeholder: "Sharma Wedding", required: true },
        { label: "Client name", name: "clientName", type: "text", placeholder: "Rahul Sharma", required: true },
        { label: "Event type", name: "eventType", type: "select", options: ["Wedding", "Birthday", "Corporate Event", "Engagement", "College Fest", "Other"] },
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
        { label: "Category", name: "category", type: "select", options: ["Decorator", "Catering", "Photography", "DJ", "Anchor", "Venue", "Makeup", "Lights & Sound", "Other"] },
        { label: "Phone", name: "phone", type: "tel", placeholder: "9810001111" },
        { label: "City", name: "city", type: "text", placeholder: "Delhi" },
        { label: "Rate", name: "rate", type: "text", placeholder: "₹1L onwards" },
        { label: "Rating", name: "rating", type: "number", placeholder: "4.5" },
        { label: "Notes", name: "notes", type: "textarea", placeholder: "Payment terms, quality, past work...", full: true }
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

function saveModalPayload(payload) {
  const id = crypto.randomUUID();
  const type = state.modalType;

  if (type === "lead") {
    state.data.leads.unshift({ id, ...payload, budget: Number(payload.budget || 0), guests: Number(payload.guests || 0) });
    toast("Lead added");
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
  if (type === "payment") {
    state.data.payments.unshift({ id, ...payload, amount: Number(payload.amount || 0) });
    toast("Payment added");
  }

  saveData();
  renderAll();
}

function renderAll() {
  renderDashboard();
  renderLeads();
  renderEvents();
  renderTasks();
  renderVendors();
  renderPayments();
  renderReports();
  renderSettings();
}

function filteredCollection(items, keys) {
  if (!state.globalQuery) return items;
  return items.filter((item) => keys.some((key) => String(item[key] || "").toLowerCase().includes(state.globalQuery)));
}

function renderDashboard() {
  const { leads, events, payments, tasks } = state.data;
  const wonLeads = leads.filter((lead) => lead.status === "Won").length;
  const paidRevenue = payments.filter((payment) => payment.status === "Paid" && !payment.type.toLowerCase().includes("vendor")).reduce((sum, payment) => sum + Number(payment.amount || 0), 0);
  const pendingAmount = payments.filter((payment) => payment.status !== "Paid").reduce((sum, payment) => sum + Number(payment.amount || 0), 0);
  const pendingTasks = tasks.filter((task) => task.status !== "Completed").length;

  views.dashboard.innerHTML = `
    <div class="grid-cards">
      ${metricCard("Total Leads", leads.length, `${wonLeads} converted`)}
      ${metricCard("Active Events", events.filter((event) => event.status !== "Completed").length, "Upcoming/planning")}
      ${metricCard("Pending Tasks", pendingTasks, "Need attention")}
      ${metricCard("Revenue Received", formatCurrency(paidRevenue), `${formatCurrency(pendingAmount)} pending`)}
    </div>

    <div class="panel-grid">
      <div class="card">
        <div class="section-head">
          <h2>Lead Pipeline</h2>
          <button class="ghost-btn" onclick="setView('leads')">View Leads</button>
        </div>
        <div class="kanban">
          ${["New", "Contacted", "Quoted", "Won"].map((status) => kanbanColumn(status, leads.filter((lead) => lead.status === status))).join("")}
        </div>
      </div>

      <div class="card">
        <div class="section-head">
          <h2>Today Focus</h2>
        </div>
        <div class="list-stack">
          ${upcomingFocusItems().join("") || `<div class="empty-state">No urgent items. Add leads or tasks to fill this list.</div>`}
        </div>
      </div>
    </div>
  `;
}

function metricCard(label, value, hint) {
  return `
    <div class="card metric-card">
      <span>${label}</span>
      <strong>${value}</strong>
      <small>${hint}</small>
    </div>
  `;
}

function kanbanColumn(status, leads) {
  return `
    <div class="kanban-col">
      <h3>${status} · ${leads.length}</h3>
      ${leads.slice(0, 3).map((lead) => `
        <div class="lead-card">
          <strong>${lead.clientName}</strong>
          <small>${lead.eventType} · ${lead.city}</small>
          <small>${formatCurrency(lead.budget)} · ${formatDate(lead.eventDate)}</small>
        </div>
      `).join("") || `<div class="empty-state">No ${status.toLowerCase()} leads</div>`}
    </div>
  `;
}

function upcomingFocusItems() {
  const today = new Date().toISOString().slice(0, 10);
  const leadItems = state.data.leads
    .filter((lead) => lead.followUp && lead.status !== "Lost" && lead.status !== "Won")
    .sort((a, b) => a.followUp.localeCompare(b.followUp))
    .slice(0, 3)
    .map((lead) => `
      <div class="report-line">
        <span class="badge ${lead.followUp <= today ? "overdue" : "new"}">${lead.followUp <= today ? "Due" : "Follow-up"}</span>
        <strong>${lead.clientName}</strong>
        <p class="muted">${lead.eventType} · ${formatDate(lead.followUp)}</p>
      </div>
    `);

  const taskItems = state.data.tasks
    .filter((task) => task.status !== "Completed")
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 2)
    .map((task) => `
      <div class="report-line">
        <span class="badge ${slug(task.status)}">${task.status}</span>
        <strong>${task.title}</strong>
        <p class="muted">${task.eventName || "No event"} · ${formatDate(task.dueDate)}</p>
      </div>
    `);

  return [...leadItems, ...taskItems];
}

function renderLeads() {
  const leads = getVisibleLeads();
  views.leads.innerHTML = `
    <div class="toolbar">
      <div class="toolbar-left">
        <input id="leadSearch" placeholder="Search leads..." value="${state.leadQuery}" />
        <select id="leadStatusFilter">
          ${["All", ...leadStatuses].map((status) => `<option value="${status}" ${state.leadStatusFilter === status ? "selected" : ""}>${status}</option>`).join("")}
        </select>
      </div>
      <div class="toolbar-right">
        <button class="ghost-btn" id="exportLeadsBtn">Export CSV</button>
        <button class="primary-btn" onclick="openModal('lead')">+ Add Lead</button>
      </div>
    </div>

    ${leads.length ? `
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Client</th>
              <th>Event</th>
              <th>Date</th>
              <th>Budget</th>
              <th>Status</th>
              <th>Follow-up</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            ${leads.map(renderLeadRow).join("")}
          </tbody>
        </table>
      </div>
    ` : `<div class="empty-state">No leads found. Add your first lead to start the pipeline.</div>`}
  `;

  document.getElementById("leadSearch").addEventListener("input", (event) => {
    state.leadQuery = event.target.value.toLowerCase();
    renderLeads();
  });

  document.getElementById("leadStatusFilter").addEventListener("change", (event) => {
    state.leadStatusFilter = event.target.value;
    renderLeads();
  });

  document.getElementById("exportLeadsBtn").addEventListener("click", exportLeadsCSV);
}

function getVisibleLeads() {
  let leads = filteredCollection(state.data.leads, ["clientName", "phone", "eventType", "city", "source", "status", "notes"]);
  if (state.leadStatusFilter !== "All") {
    leads = leads.filter((lead) => lead.status === state.leadStatusFilter);
  }
  if (state.leadQuery) {
    leads = leads.filter((lead) => [lead.clientName, lead.phone, lead.eventType, lead.city, lead.source, lead.notes]
      .some((value) => String(value || "").toLowerCase().includes(state.leadQuery)));
  }
  return leads;
}

function renderLeadRow(lead) {
  return `
    <tr>
      <td>
        <strong>${lead.clientName}</strong><br />
        <span class="muted">${lead.phone} · ${lead.source}</span>
      </td>
      <td>${lead.eventType}<br /><span class="muted">${lead.city} · ${lead.guests || 0} guests</span></td>
      <td>${formatDate(lead.eventDate)}</td>
      <td>${formatCurrency(lead.budget)}</td>
      <td>
        <select onchange="updateLeadStatus('${lead.id}', this.value)">
          ${leadStatuses.map((status) => `<option value="${status}" ${lead.status === status ? "selected" : ""}>${status}</option>`).join("")}
        </select>
      </td>
      <td>${formatDate(lead.followUp)}</td>
      <td>
        <div class="actions">
          <a class="mini-btn" href="tel:${lead.phone}">Call</a>
          <a class="mini-btn" target="_blank" rel="noopener" href="https://wa.me/91${lead.phone}?text=Hi%20${encodeURIComponent(lead.clientName)},%20regarding%20your%20${encodeURIComponent(lead.eventType)}%20event%20requirement.">WhatsApp</a>
          <button class="mini-btn" onclick="deleteItem('leads', '${lead.id}')">Delete</button>
        </div>
      </td>
    </tr>
  `;
}

function updateLeadStatus(id, status) {
  const lead = state.data.leads.find((item) => item.id === id);
  if (!lead) return;
  lead.status = status;
  saveData();
  renderAll();
  toast("Lead status updated");
}

function renderEvents() {
  const events = filteredCollection(state.data.events, ["name", "clientName", "eventType", "venue", "city", "manager", "status"]);
  views.events.innerHTML = `
    <div class="toolbar">
      <p class="muted">Track confirmed and planning events with manager, venue, budget, and guests.</p>
      <button class="primary-btn" onclick="openModal('event')">+ Create Event</button>
    </div>
    <div class="grid-cards">
      ${events.map((event) => `
        <div class="card event-card">
          <span class="badge ${slug(event.status)}">${event.status}</span>
          <strong>${event.name}</strong>
          <small>${event.eventType} · ${formatDate(event.date)}</small>
          <small>${event.venue}, ${event.city}</small>
          <small>${formatCurrency(event.budget)} · ${event.guests || 0} guests</small>
          <small>Manager: ${event.manager || "Unassigned"}</small>
          <div class="actions" style="margin-top: 12px;">
            <button class="mini-btn" onclick="deleteItem('events', '${event.id}')">Delete</button>
          </div>
        </div>
      `).join("") || `<div class="empty-state">No events yet. Convert a won lead into an event.</div>`}
    </div>
  `;
}

function renderTasks() {
  const tasks = filteredCollection(state.data.tasks, ["title", "eventName", "assignedTo", "priority", "status", "notes"]);
  views.tasks.innerHTML = `
    <div class="toolbar">
      <p class="muted">Use this to manage execution work after an event is confirmed.</p>
      <button class="primary-btn" onclick="openModal('task')">+ Add Task</button>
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
                <td>${task.title}<br /><span class="muted">${task.notes || "—"}</span></td>
                <td>${task.eventName || "—"}</td>
                <td>${task.assignedTo || "—"}</td>
                <td>${formatDate(task.dueDate)}</td>
                <td>${task.priority}</td>
                <td><span class="badge ${slug(task.status)}">${task.status}</span></td>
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
      <p class="muted">Store decorators, caterers, photographers, venues, DJs, and other event partners.</p>
      <button class="primary-btn" onclick="openModal('vendor')">+ Add Vendor</button>
    </div>
    ${vendors.length ? `
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Vendor</th>
              <th>Category</th>
              <th>City</th>
              <th>Rate</th>
              <th>Rating</th>
              <th>Contact</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            ${vendors.map((vendor) => `
              <tr>
                <td>${vendor.name}<br /><span class="muted">${vendor.notes || "—"}</span></td>
                <td>${vendor.category}</td>
                <td>${vendor.city || "—"}</td>
                <td>${vendor.rate || "—"}</td>
                <td>${vendor.rating || "—"}</td>
                <td><a class="mini-btn" href="tel:${vendor.phone}">Call</a></td>
                <td><button class="mini-btn" onclick="deleteItem('vendors', '${vendor.id}')">Delete</button></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    ` : `<div class="empty-state">No vendors yet. Add preferred vendors here.</div>`}
  `;
}

function renderPayments() {
  const payments = filteredCollection(state.data.payments, ["clientName", "eventName", "type", "mode", "status", "notes"]);
  const totalPaid = payments.filter((payment) => payment.status === "Paid").reduce((sum, payment) => sum + Number(payment.amount || 0), 0);
  const totalPending = payments.filter((payment) => payment.status !== "Paid").reduce((sum, payment) => sum + Number(payment.amount || 0), 0);

  views.payments.innerHTML = `
    <div class="grid-cards" style="margin-bottom: 16px;">
      ${metricCard("Paid", formatCurrency(totalPaid), "Received/cleared")}
      ${metricCard("Pending", formatCurrency(totalPending), "Unpaid + partial")}
      ${metricCard("Payment Entries", payments.length, "Client + vendor")}
      ${metricCard("Unpaid Entries", payments.filter((payment) => payment.status !== "Paid").length, "Follow-up needed")}
    </div>
    <div class="toolbar">
      <p class="muted">Track client advances, balances, vendor payments, and refunds.</p>
      <button class="primary-btn" onclick="openModal('payment')">+ Add Payment</button>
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
                <td>${payment.clientName}</td>
                <td>${payment.eventName || "—"}</td>
                <td>${payment.type}</td>
                <td>${formatCurrency(payment.amount)}</td>
                <td>${payment.mode}</td>
                <td>${formatDate(payment.dueDate)}</td>
                <td><span class="badge ${slug(payment.status)}">${payment.status}</span></td>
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
  const eventRevenue = state.data.events.reduce((sum, event) => sum + Number(event.budget || 0), 0);
  const conversionRate = state.data.leads.length ? Math.round((state.data.leads.filter((lead) => lead.status === "Won").length / state.data.leads.length) * 100) : 0;
  const maxSourceCount = Math.max(1, ...Object.values(leadsBySource));

  views.reports.innerHTML = `
    <div class="grid-cards" style="margin-bottom: 16px;">
      ${metricCard("Conversion Rate", `${conversionRate}%`, "Won leads / total leads")}
      ${metricCard("Estimated Event Value", formatCurrency(eventRevenue), "Budget across events")}
      ${metricCard("Vendors", state.data.vendors.length, "Saved partners")}
      ${metricCard("Tasks Completed", state.data.tasks.filter((task) => task.status === "Completed").length, "Execution progress")}
    </div>

    <div class="panel-grid">
      <div class="card">
        <div class="section-head">
          <h2>Leads by Source</h2>
        </div>
        <div class="chart-bars">
          ${Object.entries(leadsBySource).map(([source, count]) => `
            <div class="chart-row">
              <span>${source}</span>
              <div class="bar-bg"><div class="bar-fill" style="width: ${(count / maxSourceCount) * 100}%"></div></div>
              <strong>${count}</strong>
            </div>
          `).join("") || `<div class="empty-state">No lead sources yet.</div>`}
        </div>
      </div>
      <div class="card">
        <div class="section-head">
          <h2>Simple SaaS Notes</h2>
        </div>
        <div class="list-stack">
          <div class="report-line"><strong>Prototype</strong><p class="muted">Static frontend, data stored in localStorage.</p></div>
          <div class="report-line"><strong>Next upgrade</strong><p class="muted">Add backend, database, real auth, and role access.</p></div>
          <div class="report-line"><strong>Validation</strong><p class="muted">Show this to event planners and ask what they still manage on WhatsApp/Excel.</p></div>
        </div>
      </div>
    </div>
  `;
}

function renderSettings() {
  views.settings.innerHTML = `
    <div class="settings-grid">
      <div class="card">
        <h2>Prototype Settings</h2>
        <p class="muted">This version is designed for GitHub + Vercel/Cloudflare Pages. It has no backend and stores demo data inside the browser.</p>
        <div class="actions">
          <button class="ghost-btn" onclick="resetDemoData()">Reset Demo Data</button>
          <button class="danger-btn" onclick="clearAllData()">Clear All Data</button>
        </div>
      </div>
      <div class="card">
        <h2>Deployment Settings</h2>
        <p class="muted">For static deploy, use these settings:</p>
        <pre class="code-block">Framework: Other / None
Build command: none
Output directory: .</pre>
      </div>
      <div class="card">
        <h2>What is working</h2>
        <p class="muted">Login screen, dashboard, add lead, lead status update, search/filter, events, tasks, vendors, payments, reports, CSV export.</p>
      </div>
      <div class="card">
        <h2>What is not production-ready</h2>
        <p class="muted">Real authentication, cloud database, backups, staff roles, payment gateway, WhatsApp API, PDF invoices, and security.</p>
      </div>
    </div>
  `;
}

function countBy(items, key) {
  return items.reduce((acc, item) => {
    const value = item[key] || "Unknown";
    acc[value] = (acc[value] || 0) + 1;
    return acc;
  }, {});
}

function deleteItem(collection, id) {
  state.data[collection] = state.data[collection].filter((item) => item.id !== id);
  saveData();
  renderAll();
  toast("Deleted");
}

function resetDemoData() {
  state.data = structuredClone(seedData);
  saveData();
  renderAll();
  toast("Demo data reset");
}

function clearAllData() {
  state.data = { leads: [], events: [], tasks: [], vendors: [], payments: [] };
  saveData();
  renderAll();
  toast("All CRM data cleared");
}

function exportLeadsCSV() {
  const rows = getVisibleLeads();
  const headers = ["Client", "Phone", "Event Type", "Event Date", "City", "Budget", "Guests", "Source", "Status", "Follow Up", "Notes"];
  const csvRows = [headers.join(",")];

  rows.forEach((lead) => {
    const values = [
      lead.clientName,
      lead.phone,
      lead.eventType,
      lead.eventDate,
      lead.city,
      lead.budget,
      lead.guests,
      lead.source,
      lead.status,
      lead.followUp,
      lead.notes
    ].map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`);
    csvRows.push(values.join(","));
  });

  const blob = new Blob([csvRows.join("\n")], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "eventflow-leads.csv";
  a.click();
  URL.revokeObjectURL(url);
  toast("Leads exported");
}

window.setView = setView;
window.openModal = openModal;
window.updateLeadStatus = updateLeadStatus;
window.deleteItem = deleteItem;
window.resetDemoData = resetDemoData;
window.clearAllData = clearAllData;

init();
