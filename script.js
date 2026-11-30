document.addEventListener("DOMContentLoaded", () => {
  /* ==================== 1. MOBILE MENU TOGGLE ==================== */
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });

  /* ==================== 2. APPOINTMENT SLOT & FORM ==================== */
  const dateInput = document.getElementById("consultDate");
  const today = new Date().toISOString().split("T")[0];
  dateInput.setAttribute("min", today);
  dateInput.value = today;

  const slotButtons = document.querySelectorAll(".slot-btn");
  const selectedSlotInput = document.getElementById("selectedSlot");

  slotButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      slotButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      selectedSlotInput.value = btn.dataset.slot;
    });
  });

  const appointmentForm = document.getElementById("appointmentForm");
  const confirmationBox = document.getElementById("bookingConfirmation");

  appointmentForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("patientName").value.trim();
    const phone = document.getElementById("patientPhone").value.trim();
    const mode = document.getElementById("consultType").value;
    const date = dateInput.value;
    const slot = selectedSlotInput.value;

    confirmationBox.textContent = `Appointment Confirmed for ${name} (${mode}) on ${date} at ${slot}. Confirmation sent to ${phone}.`;
    confirmationBox.classList.remove("hidden");
    appointmentForm.reset();
    dateInput.value = today;
  });

  /* ==================== 3. MODULAR CHATBOT WIDGET ==================== */
  const chatWindow = document.getElementById("chatWindow");
  const chatToggleBtn = document.getElementById("chatToggleBtn");
  const openChatHero = document.getElementById("openChatHero");
  const closeChatBtn = document.getElementById("closeChatBtn");
  const chatForm = document.getElementById("chatForm");
  const chatInput = document.getElementById("chatInput");
  const chatMessages = document.getElementById("chatMessages");

  function openChat() {
    chatWindow.classList.remove("hidden");
    chatInput.focus();
  }

  chatToggleBtn.addEventListener("click", () => {
    chatWindow.classList.toggle("hidden");
  });

  openChatHero.addEventListener("click", openChat);
  closeChatBtn.addEventListener("click", () =>
    chatWindow.classList.add("hidden"),
  );

  function appendMessage(text, sender) {
    const div = document.createElement("div");
    div.className = `msg ${sender}`;
    div.textContent = text;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  /**
   * REPLACE THIS FUNCTION LATER WITH YOUR CUSTOM CHATBOT API CALL
   * Example:
   * async function getBotReply(userMessage) {
   *   const res = await fetch("https://your-api-endpoint.com/chat", {
   *     method: "POST",
   *     headers: { "Content-Type": "application/json" },
   *     body: JSON.stringify({ message: userMessage })
   *   });
   *   const data = await res.json();
   *   return data.reply;
   * }
   */
  async function getBotReply(userMessage) {
    const q = userMessage.toLowerCase();

    if (q.includes("fee") || q.includes("cost") || q.includes("charge")) {
      return "In-clinic consultation is ₹800 and online video consultation is ₹600.";
    }
    if (q.includes("time") || q.includes("hour") || q.includes("open")) {
      return "Clinic hours are Monday to Saturday, 10:00 AM – 2:00 PM and 5:00 PM – 8:00 PM.";
    }
    if (q.includes("book") || q.includes("appointment") || q.includes("slot")) {
      return "You can book directly in the 'Book Your Consultation' section on this page or call +91 98765 43210.";
    }
    if (
      q.includes("address") ||
      q.includes("location") ||
      q.includes("where")
    ) {
      return "CareWell Medical Plaza, 2nd Floor, Sector 14, Main Road.";
    }

    return "Thank you for your question. For medical advice or slot confirmation, please book a consultation above or call our clinic desk.";
  }

  chatForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const userText = chatInput.value.trim();
    if (!userText) return;

    appendMessage(userText, "user");
    chatInput.value = "";

    const reply = await getBotReply(userText);
    appendMessage(reply, "bot");
  });
});
