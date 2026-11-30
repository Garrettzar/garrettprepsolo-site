"use strict";
(() => {
  // The Cyber Monday early opening begins Sunday (Nov 29) to support an
  // immediate live launch. The offer ends at 11:59 PM Eastern Monday.
  const START = Date.parse("2026-11-29T05:00:00Z"); // Sun 00:00 EST
  const END = Date.parse("2026-12-01T05:00:00Z"); // Tue 00:00 EST (exclusive)
  const now = Date.now();
  const active = now >= START && now < END;
  for (const el of document.querySelectorAll(".cm-banner, .cm-teaser")) el.hidden = !active;

  const nav = document.getElementById("nav-price-cta");
  if (nav && active) { nav.textContent = "Lock In $29.99"; nav.href = "cyber-monday.html"; }

  const form = document.getElementById("cm-form");
  if (!form) return;
  document.getElementById("cm-before").hidden = now >= START;
  document.getElementById("cm-after").hidden = now < END;
  form.hidden = !active;
  const heroCta = document.getElementById("cm-main-cta");
  if (heroCta && !active) {
    heroCta.textContent = now < START ? "See the Cyber Monday Offer" : "Join the Launch List";
    heroCta.href = now < START ? "#reserve" : "./#launch";
  }

  const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_content"];
  const incoming = new URLSearchParams(location.search);
  let tags = new URLSearchParams();
  try { tags = new URLSearchParams(sessionStorage.getItem("gp-campaign") || ""); } catch {}
  if (keys.some(key => incoming.has(key))) {
    tags = new URLSearchParams();
    for (const key of keys) {
      if (incoming.get(key)) tags.set(key, incoming.get(key).slice(0, 200));
    }
    try { sessionStorage.setItem("gp-campaign", tags.toString()); } catch {}
  }
  for (const key of keys) form.elements[key].value = tags.get(key) || "";
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const status = document.getElementById("cm-status");
    const submittedAt = Date.now();
    if (submittedAt < START || submittedAt >= END) {
      status.textContent = "The Cyber Monday offer has closed. Please join the regular launch list.";
      form.hidden = true;
      return;
    }
    if (form.dataset.state || !form.reportValidity()) return;
    form.dataset.state = "pending";
    const button = document.getElementById("cm-submit");
    button.disabled = true;
    status.textContent = "Sending your request…";
    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(form)).toString()
      });
      if (!response.ok) throw new Error("Form submission failed");
      form.dataset.state = "received";
      button.textContent = "Request Received";
      status.textContent = "Your request is in! We'll review submissions in timestamp order and email the first 25 eligible people to confirm their $29.99 price. No payment was taken.";
      (window.dataLayer ||= []).push({
        event: "gp_cyber_reservation_request",
        campaign: "cyber-monday-first-25-2026"
      });
    } catch {
      delete form.dataset.state;
      button.disabled = false;
      status.textContent = "We couldn't save your request. Please try again or email garrettprep@gmail.com.";
    }
  });
})();
