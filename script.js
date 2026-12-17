// Typing subtitle animation starting with "Passionate Designer"
const roles = [
  "Passionate Designer",
  "Web Developer",
  "UI/UX Designer",
  "Creative Thinker"
];

const typedEl = document.getElementById("typedRole");
let roleIndex = 0;
let charIndex = roles[0].length;
let isDeleting = false;

function typeLoop() {
  if (!typedEl) return;
  const currentRole = roles[roleIndex];

  if (!isDeleting) {
    charIndex++;
    typedEl.textContent = currentRole.slice(0, charIndex);
    if (charIndex === currentRole.length) {
      isDeleting = true;
      setTimeout(typeLoop, 2200);
      return;
    }
    setTimeout(typeLoop, 85);
  } else {
    charIndex--;
    typedEl.textContent = currentRole.slice(0, charIndex);
    if (charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(typeLoop, 350);
      return;
    }
    setTimeout(typeLoop, 45);
  }
}

if (typedEl) {
  setTimeout(() => {
    isDeleting = true;
    typeLoop();
  }, 2400);
}

// Navigation drawer
const menuToggle = document.getElementById("menuToggle");
const menuClose = document.getElementById("menuClose");
const navDrawer = document.getElementById("navDrawer");
const drawerBackdrop = document.getElementById("drawerBackdrop");

function openDrawer() {
  if (!navDrawer || !menuToggle || !drawerBackdrop) return;
  navDrawer.classList.add("open");
  navDrawer.setAttribute("aria-hidden", "false");
  menuToggle.setAttribute("aria-expanded", "true");
  drawerBackdrop.hidden = false;
}

function closeDrawer() {
  if (!navDrawer || !menuToggle || !drawerBackdrop) return;
  navDrawer.classList.remove("open");
  navDrawer.setAttribute("aria-hidden", "true");
  menuToggle.setAttribute("aria-expanded", "false");
  drawerBackdrop.hidden = true;
}

if (menuToggle && menuClose && navDrawer && drawerBackdrop) {
  menuToggle.addEventListener("click", openDrawer);
  menuClose.addEventListener("click", closeDrawer);
  drawerBackdrop.addEventListener("click", closeDrawer);
}

document.querySelectorAll(".drawer-link").forEach((link) => {
  if (link.id !== "drawerContactBtn") {
    link.addEventListener("click", closeDrawer);
  }
});

function goBackFromResume() {
  if (window.history.length > 1 && document.referrer) {
    window.history.back();
  } else {
    window.location.href = "index.html";
  }
}

const resumePageBody = document.querySelector(".resume-page");
if (resumePageBody) {
  resumePageBody.addEventListener("click", (e) => {
    if (!e.target.closest(".resume-page-img, .resume-toolbar")) {
      goBackFromResume();
    }
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeDrawer();
    if (resumePageBody) goBackFromResume();
  }
});

// Cursor-tracking bubble coordinates on buttons
document.querySelectorAll(".cta-btn, .secondary-btn, .menu-btn").forEach((btn) => {
  btn.addEventListener("pointermove", (e) => {
    const rect = btn.getBoundingClientRect();
    btn.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    btn.style.setProperty("--my", `${e.clientY - rect.top}px`);
  });
});

// Contact page form, role quick-select, and EmailJS delivery
// Note: EmailJS publicKey/serviceId/templateId are public client identifiers.
// Never store private API keys or secrets in frontend JavaScript.
const EMAILJS_CONFIG = {
  publicKey: "",
  serviceId: "",
  templateId: "",
  recipientEmail: "pavanmanikanta@example.com"
};

const pageContactForm = document.getElementById("pageContactForm");

if (pageContactForm) {
  const fullNameInput = document.getElementById("fullName");
  const emailInput = document.getElementById("emailAddress");
  const roleSelect = document.getElementById("senderRole");
  const subjectInput = document.getElementById("messageSubject");
  const messageInput = document.getElementById("messageBody");
  const sendBtn = document.getElementById("sendMessageBtn");
  const btnLabel = sendBtn.querySelector(".btn-label");
  const statusBox = document.getElementById("pageFormStatus");
  const audienceCards = document.querySelectorAll(".audience-card");

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setFieldError(inputEl, errorId, message) {
    const group = inputEl.closest(".field-group");
    const errEl = document.getElementById(errorId);
    if (message) {
      group.classList.add("has-error");
      errEl.textContent = message;
      return false;
    }
    group.classList.remove("has-error");
    errEl.textContent = "";
    return true;
  }

  function validateForm() {
    const v1 = setFieldError(
      fullNameInput,
      "fullNameError",
      fullNameInput.value.trim().length >= 2 ? "" : "Please enter your full name."
    );
    const v2 = setFieldError(
      emailInput,
      "emailAddressError",
      emailPattern.test(emailInput.value.trim()) ? "" : "Please enter a valid email address."
    );
    const v3 = setFieldError(
      roleSelect,
      "senderRoleError",
      roleSelect.value ? "" : "Please select your role."
    );
    const v4 = setFieldError(
      subjectInput,
      "messageSubjectError",
      subjectInput.value.trim().length >= 3 ? "" : "Please enter a subject."
    );
    const v5 = setFieldError(
      messageInput,
      "messageBodyError",
      messageInput.value.trim().length >= 10 ? "" : "Please write a message (at least 10 characters)."
    );
    return v1 && v2 && v3 && v4 && v5;
  }

  [
    [fullNameInput, "fullNameError"],
    [emailInput, "emailAddressError"],
    [roleSelect, "senderRoleError"],
    [subjectInput, "messageSubjectError"],
    [messageInput, "messageBodyError"]
  ].forEach(([el, errId]) => {
    el.addEventListener("input", () => setFieldError(el, errId, ""));
    el.addEventListener("change", () => setFieldError(el, errId, ""));
  });

  audienceCards.forEach((card) => {
    card.addEventListener("click", () => {
      audienceCards.forEach((c) => c.classList.remove("selected"));
      card.classList.add("selected");
      roleSelect.value = card.dataset.role || "";
      if (!subjectInput.value.trim()) {
        subjectInput.value = card.dataset.subject || "";
      }
      setFieldError(roleSelect, "senderRoleError", "");
      setFieldError(subjectInput, "messageSubjectError", "");
      fullNameInput.focus();
    });
  });

  function showStatus(type, messageText, linkConfig) {
    statusBox.hidden = false;
    statusBox.className = `form-feedback ${type === "success" ? "is-success" : "is-error"}`;
    statusBox.textContent = messageText;
    if (linkConfig) {
      statusBox.appendChild(document.createTextNode(" "));
      const link = document.createElement("a");
      link.href = linkConfig.href;
      link.textContent = linkConfig.label;
      statusBox.appendChild(link);
    }
  }

  function setLoading(isLoading) {
    sendBtn.disabled = isLoading;
    sendBtn.classList.toggle("is-loading", isLoading);
    btnLabel.textContent = isLoading ? "Sending..." : "Send Message";
  }

  pageContactForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    statusBox.hidden = true;

    if (!validateForm()) {
      showStatus("error", "Please fix the highlighted fields before sending.");
      return;
    }

    const payload = {
      from_name: fullNameInput.value.trim(),
      from_email: emailInput.value.trim(),
      role: roleSelect.value,
      subject: subjectInput.value.trim(),
      message: messageInput.value.trim()
    };

    setLoading(true);

    try {
      const hasEmailJs =
        typeof emailjs !== "undefined" &&
        EMAILJS_CONFIG.publicKey &&
        EMAILJS_CONFIG.serviceId &&
        EMAILJS_CONFIG.templateId;

      if (hasEmailJs) {
        emailjs.init({ publicKey: EMAILJS_CONFIG.publicKey });
        await emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId, payload);
        showStatus("success", "Message sent successfully! Thank you for reaching out — I'll get back to you soon.");
        pageContactForm.reset();
        audienceCards.forEach((c) => c.classList.remove("selected"));
      } else {
        // Fallback preview + mailto link until EmailJS IDs are configured in script.js
        await new Promise((resolve) => setTimeout(resolve, 600));
        const mailtoSubject = encodeURIComponent(`[${payload.role}] ${payload.subject}`);
        const mailtoBody = encodeURIComponent(
          `Name: ${payload.from_name}\nEmail: ${payload.from_email}\nRole: ${payload.role}\n\n${payload.message}`
        );
        const mailtoHref = `mailto:${EMAILJS_CONFIG.recipientEmail}?subject=${mailtoSubject}&body=${mailtoBody}`;
        showStatus(
          "success",
          `Thank you, ${payload.from_name}! Your message is validated and ready.`,
          { href: mailtoHref, label: "Open in email app to send" }
        );
        pageContactForm.reset();
        audienceCards.forEach((c) => c.classList.remove("selected"));
      }
    } catch (err) {
      showStatus(
        "error",
        "Unable to send right now. Please try again or email directly:",
        { href: `mailto:${EMAILJS_CONFIG.recipientEmail}`, label: EMAILJS_CONFIG.recipientEmail }
      );
    } finally {
      setLoading(false);
    }
  });
}

// Education timeline scroll fade-in
(function initEducationReveal() {
  const eduItems = document.querySelectorAll("[data-edu-reveal]");
  if (!eduItems.length) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    eduItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -30px 0px" }
  );

  eduItems.forEach((item) => observer.observe(item));
})();
