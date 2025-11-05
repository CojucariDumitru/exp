const dispatchers = [
  {
    name: "Marcus Reed",
    email: "marcus.reed@nightfleetdispatch.com",
    shift: "Weekday Evenings",
    region: "I-95 Corridor",
    notes: "Primary point of contact for East Coast freight changes."
  },
  {
    name: "Elena Park",
    email: "elena.park@nightfleetdispatch.com",
    shift: "Weekday Overnight",
    region: "Midwest",
    notes: "Handles last-minute equipment swaps and driver swaps."
  },
  {
    name: "Jared Collins",
    email: "jared.collins@nightfleetdispatch.com",
    shift: "Weekend Evenings",
    region: "Southeast",
    notes: "Go-to for reefer temperature or trailer seal issues."
  },
  {
    name: "Priya Desai",
    email: "priya.desai@nightfleetdispatch.com",
    shift: "Weekend Overnight",
    region: "Texas Hub",
    notes: "Fastest resolution for border-related paperwork questions."
  },
  {
    name: "Tommy Alvarez",
    email: "tommy.alvarez@nightfleetdispatch.com",
    shift: "Weekday Evenings",
    region: "West Coast",
    notes: "Covers port pickups and California-specific compliance."
  },
  {
    name: "Angela Brooks",
    email: "angela.brooks@nightfleetdispatch.com",
    shift: "Weekday Overnight",
    region: "Rocky Mountains",
    notes: "Best contact for weather reroutes and chain-up advisories."
  },
  {
    name: "Mohammed Ali",
    email: "mohammed.ali@nightfleetdispatch.com",
    shift: "Weekend Evenings",
    region: "Great Lakes",
    notes: "Manages cross-border freight and customs coordination."
  },
  {
    name: "Sasha Ivanov",
    email: "sasha.ivanov@nightfleetdispatch.com",
    shift: "Weekend Overnight",
    region: "Pacific Northwest",
    notes: "Specialist for hazmat loads and tight delivery windows."
  },
  {
    name: "Kendall Moore",
    email: "kendall.moore@nightfleetdispatch.com",
    shift: "Weekday Evenings",
    region: "Southern Plains",
    notes: "Handles detention approvals and lumper reimbursements."
  },
  {
    name: "Bianca Flores",
    email: "bianca.flores@nightfleetdispatch.com",
    shift: "Weekday Overnight",
    region: "Gulf Coast",
    notes: "Expert on fuel route updates and hurricane contingencies."
  },
  {
    name: "Sean O'Hara",
    email: "sean.ohara@nightfleetdispatch.com",
    shift: "Weekend Evenings",
    region: "Appalachia",
    notes: "Reach out for pallet issues and claims documentation."
  },
  {
    name: "Nia Carter",
    email: "nia.carter@nightfleetdispatch.com",
    shift: "Weekend Overnight",
    region: "Mid-Atlantic",
    notes: "Handles high-value load escorts and secure drop requests."
  },
  {
    name: "Cruz Hernandez",
    email: "cruz.hernandez@nightfleetdispatch.com",
    shift: "Weekday Evenings",
    region: "Southwest",
    notes: "Coordinates multi-stop loads and out-of-route mileage approvals."
  },
  {
    name: "Allison Chen",
    email: "allison.chen@nightfleetdispatch.com",
    shift: "Weekday Overnight",
    region: "Upper Midwest",
    notes: "Point person for maintenance escalations afterhours."
  },
  {
    name: "Ralph Jenkins",
    email: "ralph.jenkins@nightfleetdispatch.com",
    shift: "Weekend Overnight",
    region: "Deep South",
    notes: "Handles tow requests and emergency breakdown coordination."
  }
];

const dispatcherList = document.getElementById("dispatcherList");
const searchInput = document.getElementById("searchInput");
const shiftFilter = document.getElementById("shiftFilter");
const dispatcherCount = document.getElementById("dispatcherCount");
const noResultsSection = document.getElementById("noResults");
const clearFiltersBtn = document.getElementById("clearFiltersBtn");
const mailAllBtn = document.getElementById("mailAllBtn");

const toast = document.createElement("div");
toast.className = "toast";
document.body.appendChild(toast);

const uniqueShifts = Array.from(
  new Set(dispatchers.map((dispatcher) => dispatcher.shift))
).sort();

uniqueShifts.forEach((shift) => {
  const option = document.createElement("option");
  option.value = shift;
  option.textContent = shift;
  shiftFilter.append(option);
});

const buildDispatcherCard = (dispatcher) => {
  const card = document.createElement("article");
  card.className = "dispatcher-card";
  card.dataset.name = dispatcher.name.toLowerCase();
  card.dataset.shift = dispatcher.shift.toLowerCase();
  card.dataset.region = dispatcher.region.toLowerCase();
  card.dataset.notes = dispatcher.notes.toLowerCase();

  const tag = document.createElement("span");
  tag.className = "tag";
  tag.textContent = dispatcher.shift;

  const name = document.createElement("h3");
  name.textContent = dispatcher.name;

  const meta = document.createElement("div");
  meta.className = "dispatcher-meta";
  meta.innerHTML = `
    <span><strong>Region:</strong> ${dispatcher.region}</span>
    <span><strong>Email:</strong> <a class="email-link" href="mailto:${dispatcher.email}">${dispatcher.email}</a></span>
    <span><strong>Notes:</strong> ${dispatcher.notes}</span>
  `;

  const actions = document.createElement("div");
  actions.className = "dispatcher-actions";

  const emailBtn = document.createElement("button");
  emailBtn.className = "email-btn";
  emailBtn.type = "button";
  emailBtn.textContent = "Compose Email";
  emailBtn.addEventListener("click", () => {
    const subject = encodeURIComponent("Afterhours Support Request");
    const body = encodeURIComponent(
      `Hi ${dispatcher.name.split(" ")[0]},\n\n` +
        `I need help with the following load or situation:\n` +
        `- Truck/Trailer:\n` +
        `- Location:\n` +
        `- Issue:\n\n` +
        `Thanks,\n` +
        `Your afterhours driver`
    );
    window.location.href = `mailto:${dispatcher.email}?subject=${subject}&body=${body}`;
  });

  const copyBtn = document.createElement("button");
  copyBtn.className = "copy-btn";
  copyBtn.type = "button";
  copyBtn.textContent = "Copy Email";
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(dispatcher.email);
      showToast(`Copied ${dispatcher.email}`);
    } catch (error) {
      showToast("Clipboard permissions not available.", true);
    }
  });

  actions.append(emailBtn, copyBtn);

  card.append(tag, name, meta, actions);
  return card;
};

const renderDispatchers = (items) => {
  dispatcherList.innerHTML = "";
  items.forEach((dispatcher) => {
    dispatcherList.appendChild(buildDispatcherCard(dispatcher));
  });

  dispatcherCount.textContent = `${items.length} dispatchers`;
  const hasResults = items.length > 0;
  dispatcherList.hidden = !hasResults;
  noResultsSection.hidden = hasResults;
};

const normalize = (value) => value.trim().toLowerCase();

const filterDispatchers = () => {
  const searchTerm = normalize(searchInput.value);
  const selectedShift = shiftFilter.value;

  const filtered = dispatchers.filter((dispatcher) => {
    const matchesShift =
      selectedShift === "all" || dispatcher.shift === selectedShift;

    if (!matchesShift) {
      return false;
    }

    if (!searchTerm) {
      return true;
    }

    const combinedText = [
      dispatcher.name,
      dispatcher.email,
      dispatcher.shift,
      dispatcher.region,
      dispatcher.notes
    ]
      .join(" ")
      .toLowerCase();

    return combinedText.includes(searchTerm);
  });

  renderDispatchers(filtered);
};

const clearFilters = () => {
  searchInput.value = "";
  shiftFilter.value = "all";
  filterDispatchers();
  searchInput.focus();
};

const showToast = (message, isError = false) => {
  toast.textContent = message;
  toast.style.borderColor = isError ? "rgba(255, 107, 107, 0.6)" : "rgba(255, 255, 255, 0.12)";
  toast.classList.add("show");

  window.setTimeout(() => {
    toast.classList.remove("show");
  }, 2400);
};

searchInput.addEventListener("input", filterDispatchers);
shiftFilter.addEventListener("change", filterDispatchers);
clearFiltersBtn.addEventListener("click", clearFilters);

mailAllBtn.addEventListener("click", () => {
  const subject = encodeURIComponent("Afterhours Dispatch Update");
  const body = encodeURIComponent("Team,\n\nSharing a quick update:\n\n");
  const allEmails = dispatchers.map((dispatcher) => dispatcher.email).join(";");
  window.location.href = `mailto:${allEmails}?subject=${subject}&body=${body}`;
});

// Initial render
renderDispatchers(dispatchers);
