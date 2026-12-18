// ===== Edit these before publishing =====
const CONFIG = {
  whatsapp: "918148142825",            // country code + number, no + or spaces
  email: "hello@explorewithus.example", // replace with your real email
  instagram: "https://www.instagram.com/",
  facebook: "https://www.facebook.com/"
};

document.addEventListener("DOMContentLoaded", () => {
  const openWhatsApp = text => window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  document.getElementById("igLink").href = CONFIG.instagram;
  document.getElementById("fbLink").href = CONFIG.facebook;
  document.getElementById("waLink").href = `https://wa.me/${CONFIG.whatsapp}`;
  const emailLink = document.getElementById("contactEmail");
  emailLink.href = `mailto:${CONFIG.email}`; emailLink.textContent = CONFIG.email;

  // Hero video: respect reduced motion + pause button
  const heroVideo = document.getElementById("heroVideo");
  const videoToggle = document.getElementById("videoToggle");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { heroVideo.pause(); videoToggle.textContent = "▶"; videoToggle.setAttribute("aria-label", "Play video"); }
  videoToggle.addEventListener("click", () => {
    const paused = heroVideo.paused;
    paused ? heroVideo.play() : heroVideo.pause();
    videoToggle.textContent = paused ? "❚❚" : "▶";
    videoToggle.setAttribute("aria-label", paused ? "Pause video" : "Play video");
  });

  // Gallery filter + lightbox
  const chips = [...document.querySelectorAll(".chip")];
  const galleryItems = [...document.querySelectorAll(".gallery-item")];
  chips.forEach(chip => chip.addEventListener("click", () => {
    chips.forEach(x => x.classList.toggle("active", x === chip));
    galleryItems.forEach(item => item.hidden = chip.dataset.filter !== "All" && item.dataset.dest !== chip.dataset.filter);
  }));
  const lightbox = document.getElementById("lightbox");
  document.querySelectorAll(".gallery-open").forEach(btn => btn.addEventListener("click", () => {
    document.getElementById("lightboxImg").src = btn.dataset.full;
    document.getElementById("lightboxImg").alt = btn.dataset.cap;
    document.getElementById("lightboxCap").textContent = btn.dataset.cap;
    lightbox.showModal();
  }));
  document.getElementById("lightboxClose").addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", e => { if (e.target === lightbox) lightbox.close(); });

  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "×" : "☰";
  });
  mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  }));

  // Destination search
  const searchInput = document.getElementById("destinationSearch");
  const destinationCards = [...document.querySelectorAll(".destination-card")];
  const resultCount = document.getElementById("resultCount");
  const emptyState = document.getElementById("emptyState");
  searchInput.addEventListener("input", () => {
    const term = searchInput.value.trim().toLowerCase();
    let visible = 0;
    destinationCards.forEach(card => {
      const matches = card.dataset.name.toLowerCase().includes(term);
      card.hidden = !matches;
      if (matches) visible++;
    });
    resultCount.textContent = `${visible} ${visible === 1 ? "place" : "places"} to explore`;
    emptyState.hidden = visible !== 0;
  });

  // Select a destination and fill the booking form.
  document.querySelectorAll(".discover-btn").forEach(button => {
    button.addEventListener("click", () => {
      document.getElementById("bookingDestination").value = button.dataset.destination;
      document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
    });
  });

  // Package selection
  document.querySelectorAll(".select-package").forEach(button => {
    button.addEventListener("click", () => {
      document.getElementById("selectedPackage").value = button.dataset.package;
      const packageToDestination = {
        "Dubai Explorer": "Dubai",
        "Singapore Holiday": "Singapore",
        "Japan Discovery": "Japan",
        "Australia Adventure": "Australia"
      };
      document.getElementById("bookingDestination").value = packageToDestination[button.dataset.package];
      document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
    });
  });

  // Prevent selecting a past travel date.
  const travelDate = document.getElementById("travelDate");
  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split("T")[0];
  travelDate.min = localToday;

  // Booking enquiry opens WhatsApp
  document.getElementById("bookingForm").addEventListener("submit", event => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const destination = document.getElementById("bookingDestination").value;
    const date = document.getElementById("travelDate").value;
    const persons = document.getElementById("persons").value;
    const pkg = document.getElementById("selectedPackage").value.trim();
    document.getElementById("bookingMessage").textContent = `Thanks, ${name}! Opening WhatsApp with your ${destination} enquiry. Just press send there.`;
    openWhatsApp(`Hello Explore With Us, I'd like a trip quote.\nName: ${name}\nEmail: ${email}\nDestination: ${destination}\nTravel date: ${date}\nPersons: ${persons}${pkg ? `\nPackage: ${pkg}` : ""}`);
    form.reset();
    travelDate.min = localToday;
  });

  // Contact form opens WhatsApp
  document.getElementById("contactForm").addEventListener("submit", event => {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    openWhatsApp(`Hello Explore With Us,\nName: ${document.getElementById("contactName").value.trim()}\nContact: ${document.getElementById("contactReach").value.trim()}\nMessage: ${document.getElementById("contactText").value.trim()}`);
    document.getElementById("contactMessage").textContent = "Opening WhatsApp. Just press send there.";
    event.currentTarget.reset();
  });

  // Simple scripted chat assistant (no external AI service connected)
  const chatLauncher = document.getElementById("chatLauncher");
  const chatPanel = document.getElementById("chatPanel");
  const chatClose = document.getElementById("chatClose");
  const chatMessages = document.getElementById("chatMessages");
  const chatForm = document.getElementById("chatForm");
  const chatInput = document.getElementById("chatInput");

  function toggleChat(open) {
    chatPanel.hidden = !open;
    chatLauncher.setAttribute("aria-expanded", String(open));
    if (open) chatInput.focus();
  }
  chatLauncher.addEventListener("click", () => toggleChat(chatPanel.hidden));
  chatClose.addEventListener("click", () => toggleChat(false));

  function addMessage(text, type) {
    const message = document.createElement("div");
    message.className = type === "user" ? "user-message" : "bot-message";
    message.textContent = text;
    chatMessages.appendChild(message);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }
  function getReply(question) {
    const q = question.toLowerCase();
    if (q.includes("package") || q.includes("price") || q.includes("cost")) {
      return "Our packages per person: Dubai Explorer 5D/4N from ₹45,999, Singapore Holiday 4D/3N from ₹39,999, Japan Discovery 6D/5N from ₹69,999 and Australia Adventure 7D/6N from ₹89,999. Final quotes depend on dates and availability.";
    }
    if (q.includes("book") || q.includes("booking") || q.includes("reserve")) {
      return "Fill in the Plan your next trip form with your name, destination, date and number of persons. It opens WhatsApp with your details, so our team can reply with a quote.";
    }
    if (q.includes("destination") || q.includes("place") || q.includes("where")) {
      return "You can explore Dubai, Singapore, China, Vietnam, Japan, London, Brazil and India, and we also plan Australia trips. Use the destination search to find a place quickly.";
    }
    if (q.includes("contact") || q.includes("email") || q.includes("phone")) {
      return "Call or WhatsApp +91 81481 42825. Our office is in Redhills, Chennai, open Monday to Saturday, 9 AM to 6 PM.";
    }
    if (q.includes("hello") || /\bhi\b/.test(q) || q.includes("hey")) {
      return "Hi there! 😊 Are you looking for destination ideas, package prices or help with booking?";
    }
    return "I can help with destinations, tour packages, prices and booking steps. Try asking “Show me tour packages” or “How do I book a trip?”";
  }
  function sendChat(text) {
    const clean = text.trim();
    if (!clean) return;
    addMessage(clean, "user");
    chatInput.value = "";
    window.setTimeout(() => addMessage(getReply(clean), "bot"), 350);
  }
  chatForm.addEventListener("submit", event => {
    event.preventDefault();
    sendChat(chatInput.value);
  });
  document.querySelectorAll(".chat-suggestions button").forEach(button => {
    button.addEventListener("click", () => sendChat(button.dataset.question));
  });

  document.getElementById("year").textContent = new Date().getFullYear();
});