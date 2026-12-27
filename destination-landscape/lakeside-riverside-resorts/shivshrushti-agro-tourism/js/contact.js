(function () {
  "use strict";
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  const ready = document.getElementById("enquiry-ready");
  const submit = document.getElementById("prepare-enquiry");
  const fields = form.elements;
  const required = ["name", "phone", "email", "checkin", "checkout", "guests", "package"];
  form.noValidate = true;
  function localDate(date) {
    return date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" + String(date.getDate()).padStart(2, "0");
  }
  function nextDay(value) {
    const date = new Date(value + "T12:00:00");
    date.setDate(date.getDate() + 1);
    return localDate(date);
  }
  function mobileNumber(value) {
    let number = value.replace(/[\s()-]/g, "");
    if (number.startsWith("+91")) number = number.slice(3);
    else if (number.length === 12 && number.startsWith("91")) number = number.slice(2);
    else if (number.length === 11 && number.startsWith("0")) number = number.slice(1);
    return /^[6-9]\d{9}$/.test(number) ? number : "";
  }
  fields.checkin.min = localDate(new Date());
  fields.checkout.min = nextDay(fields.checkin.min);
  fields.checkin.addEventListener("change", () => {
    fields.checkout.min = nextDay(fields.checkin.value || fields.checkin.min);
  });
  function errors() {
    const result = {};
    required.forEach(name => {
      if (!fields[name].value.trim()) result[name] = "Please enter " + ({
        name: "your name", phone: "your phone number", email: "your email address",
        checkin: "a check-in date", checkout: "a check-out date", guests: "the number of guests", package: "a package preference"
      }[name]) + ".";
    });
    if (fields.phone.value && !mobileNumber(fields.phone.value)) result.phone = "Enter a valid 10-digit Indian mobile number, with or without +91.";
    if (fields.email.value && !fields.email.validity.valid) result.email = "Enter a valid email address.";
    if (fields.checkin.value && fields.checkin.value < fields.checkin.min) result.checkin = "Choose today or a future date.";
    if (fields.checkout.value && fields.checkin.value && fields.checkout.value <= fields.checkin.value) result.checkout = "Check-out must be after check-in.";
    if (fields.guests.value && (!Number.isInteger(Number(fields.guests.value)) || Number(fields.guests.value) < 1)) result.guests = "Enter a whole number of guests of at least 1.";
    return result;
  }
  function showErrors(issues) {
    required.forEach(name => {
      const field = fields[name];
      document.getElementById("error-" + name).textContent = issues[name] || "";
      if (issues[name]) {
        field.setAttribute("aria-invalid", "true");
        field.setAttribute("aria-describedby", "error-" + name);
      } else {
        field.removeAttribute("aria-invalid");
        field.removeAttribute("aria-describedby");
      }
    });
  }
  form.addEventListener("input", () => {
    ready.hidden = true;
    status.textContent = "";
  });
  form.addEventListener("change", () => { ready.hidden = true; });
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const issues = errors();
    showErrors(issues);
    ready.hidden = true;
    const first = required.find(name => issues[name]);
    if (first) {
      status.textContent = "Please correct the highlighted fields.";
      fields[first].focus();
      return;
    }
    submit.disabled = true;
    status.textContent = "Preparing your enquiry…";
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    const message = [
      "Hello Shivshrushti, I would like to enquire about a stay.",
      "Name: " + fields.name.value.trim(),
      "Phone: +91 " + mobileNumber(fields.phone.value),
      "Email: " + fields.email.value.trim(),
      "Check-in: " + fields.checkin.value,
      "Check-out: " + fields.checkout.value,
      "Guests: " + fields.guests.value,
      "Package: " + fields.package.value,
      fields.message.value.trim() ? "Message: " + fields.message.value.trim() : ""
    ].filter(Boolean).join("\n");
    document.getElementById("send-whatsapp").href = "https://wa.me/919423359776?text=" + encodeURIComponent(message);
    document.getElementById("send-email").href = "mailto:shivshrushtiagro@gmail.com?subject=" + encodeURIComponent("Shivshrushti stay enquiry") + "&body=" + encodeURIComponent(message);
    ready.hidden = false;
    submit.disabled = false;
    status.textContent = "Enquiry prepared. Choose WhatsApp or email below to send it.";
    document.getElementById("send-whatsapp").focus();
  });
  if ("IntersectionObserver" in window) {
    const blocked = new Set();
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) blocked.add(entry.target);
        else blocked.delete(entry.target);
      });
      document.body.classList.toggle("chat-context", blocked.size > 0);
    });
    observer.observe(document.getElementById("enquiry"));
    observer.observe(document.querySelector(".site-footer"));
  }
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.animate([{ opacity: .75, transform: "translateY(8px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 480, easing: "ease-out" });
      reveal.unobserve(entry.target);
    }), { threshold: .15 });
    document.querySelectorAll(".contact-details-grid, .contact-chat-grid, .contact-map-grid, .contact-travel-links").forEach(el => reveal.observe(el));
  }
})();
