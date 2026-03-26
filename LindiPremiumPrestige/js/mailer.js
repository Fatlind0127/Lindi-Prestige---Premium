(function () {
    "use strict";

    const form = document.querySelector("#event-request-form");
    const statusEl = document.querySelector("#event-form-status");
    if (!form || !statusEl) return;

    const cfg = window.MAILER_CONFIG || {};
    const hasConfig =
        cfg.publicKey &&
        cfg.serviceId &&
        cfg.templateId &&
        !String(cfg.publicKey).startsWith("PASTE_") &&
        !String(cfg.serviceId).startsWith("PASTE_") &&
        !String(cfg.templateId).startsWith("PASTE_");

    if (!window.emailjs || !hasConfig) {
        statusEl.textContent = "Plotesoni konfigurimin e mailer.js (EmailJS) per dergim.";
        return;
    }

    window.emailjs.init({
        publicKey: cfg.publicKey
    });

    form.addEventListener("submit", async function (e) {
        e.preventDefault();

        const submitBtn = form.querySelector("button[type='submit']");
        if (submitBtn) submitBtn.disabled = true;
        statusEl.textContent = "Duke derguar kerkesen...";

        const payload = {
            from_name: form.from_name.value.trim(),
            phone: form.phone.value.trim(),
            reply_to: form.reply_to.value.trim(),
            event_type: form.event_type.value.trim()
        };

        try {
            await window.emailjs.send(cfg.serviceId, cfg.templateId, payload);
            statusEl.textContent = "Kerkesa u dergua me sukses.";
            form.reset();
        } catch (err) {
            statusEl.textContent = "Dergimi deshtoi. Ju lutem provoni perseri.";
            console.error("mailer.js send error:", err);
        } finally {
            if (submitBtn) submitBtn.disabled = false;
        }
    });
})();
