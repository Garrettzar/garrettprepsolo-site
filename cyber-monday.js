"use strict";
(() => {
  const START = Date.parse("2026-11-30T05:00:00Z"); // Mon 00:00 EST
  const END   = Date.parse("2026-12-01T05:00:00Z"); // Tue 00:00 EST (exclusive)
  const now = Date.now();
  const active = now >= START && now < END;
  const preview = new URLSearchParams(window.location.search).get("cyber_preview") === "1";
  const visible = active || preview;
  for (const banner of document.querySelectorAll(".cm-banner, .cm-teaser")) banner.hidden = !visible;
  // Carry visual-preview mode from the homepage banner into the offer page.
  if (preview && !active) {
    for (const a of document.querySelectorAll(".cm-banner a, .cm-teaser a")) {
      const dest = new URL(a.href);
      dest.searchParams.set("cyber_preview", "1");
      a.href = dest.href;
    }
  }

  // The preview parameter reveals the design, never unlocks early/late form submissions.
  const nav = document.getElementById("nav-price-cta");
  if (nav && active) { nav.textContent = "Cyber Monday: $34.99"; nav.href = "cyber-monday.html"; }

  const campaign = document.getElementById("cm-form");
  if (!campaign) return;
  document.getElementById("cm-before").hidden = now >= START || preview;
  document.getElementById("cm-after").hidden = now < END || preview;
  campaign.hidden = !active && !preview;
  const previewNote = document.getElementById("cm-preview-note");
  if (previewNote) previewNote.hidden = !preview || active;
  if (preview && !active) {
    // Visual review only; disabled fields cannot submit a reservation.
    for (const control of campaign.querySelectorAll("input, button")) control.disabled = true;
    const submit = document.getElementById("cm-submit");
    if (submit) submit.textContent = "Reservations Open Monday";
  }
  const mainCta = document.getElementById("cm-main-cta");
  if (mainCta && !active) {
    mainCta.textContent = now < START ? "Reservations Open Monday" : "Offer Ended";
    mainCta.href = now < START ? "#reserve" : "./#launch";
  }
  const keys = ["utm_source","utm_medium","utm_campaign","utm_content"];
  const incoming = new URLSearchParams(location.search);
  let tags = new URLSearchParams();
  try { tags = new URLSearchParams(sessionStorage.getItem("gp-campaign") || ""); } catch {}
  if (keys.some(key => incoming.has(key))) {
    tags = new URLSearchParams();
    for (const key of keys) if (incoming.get(key)) tags.set(key, incoming.get(key).slice(0,200));
    try {sessionStorage.setItem("gp-campaign",tags.toString());} catch {}
  }
  for (const key of keys) campaign.elements[key].value = tags.get(key) || "";
  campaign.addEventListener("submit", async (event) => {
    event.preventDefault();
    const status = document.getElementById("cm-status");
    // Recheck deadline at submit, not only on initial load.
    const sentAt = Date.now();
    if (sentAt < START || sentAt >= END) {
      status.textContent = "The reservation request window is closed. Please join the regular launch list.";
      campaign.hidden = true;
      return;
    }
    if (campaign.dataset.state || !campaign.reportValidity()) return;
    campaign.dataset.state = "pending";
    const button = document.getElementById("cm-submit");
    button.disabled = true;
    status.textContent = "Sending your request…";
    try {
      const response = await fetch("/", {
        method:"POST",
        headers:{"Content-Type":"application/x-www-form-urlencoded"},
        body:new URLSearchParams(new FormData(campaign)).toString()
      });
      if (!response.ok) throw new Error("Submission failed");
      campaign.dataset.state = "received";
      button.textContent = "Request Received";
      status.textContent = "Your request is in! We'll review requests in timestamp order and email the first 25 eligible people to confirm their $34.99 founder's price. You haven't been charged.";
      (window.dataLayer ||= []).push({event:"gp_cyber_reservation_request",campaign:"cyber-monday-first-25-2026"});
    } catch {
      delete campaign.dataset.state;
      button.disabled = false;
      status.textContent = "We couldn't save your request. Please try again, or email garrettprep@gmail.com.";
    }
  });
})();
