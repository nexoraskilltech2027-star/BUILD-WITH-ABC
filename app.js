/* ==========================================================================
   Leak Aftermath — Shared & Page Logic
   Plain JavaScript, no frameworks.
   ========================================================================== */

// Active language (can be switched later when more languages are added to content.js)
const LANG = "en";
const T = CONTENT[LANG];

/**
 * Sets up the "Money already lost?" emergency bar that appears on every page.
 */
function initEmergencyBar() {
  const bar = document.getElementById("emergency-bar");
  if (!bar) return;

  bar.innerHTML = `
    <div class="emergency-bar-inner">
      <button type="button" id="emergency-toggle" class="emergency-btn" aria-expanded="false">
        ${T.emergency.buttonLabel}
      </button>
    </div>
    <div id="emergency-panel" class="emergency-panel" hidden>
      <p>${T.emergency.message}</p>
      <div class="emergency-actions">
        <a href="${T.emergency.callHref}" class="btn btn-danger">${T.emergency.callLabel}</a>
        <a href="${T.emergency.portalHref}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
          ${T.emergency.portalLabel}
        </a>
      </div>
      <p style="margin-top: 10px; font-size: 0.82rem; color: #4a5568;">
        ${T.emergency.sourceNote}
      </p>
    </div>
  `;

  const toggleBtn = document.getElementById("emergency-toggle");
  const panel = document.getElementById("emergency-panel");

  toggleBtn.addEventListener("click", () => {
    const isOpen = !panel.hidden;
    panel.hidden = isOpen;
    toggleBtn.setAttribute("aria-expanded", String(!isOpen));
    toggleBtn.textContent = isOpen ? T.emergency.buttonLabel : T.emergency.closeLabel;
  });
}

/**
 * Sets up Panic Mode ("I shared an OTP" and "I clicked a bad link") as a step-by-step wizard.
 */
function initPanicMode() {
  const otpBtn = document.getElementById("panic-otp-btn");
  const linkBtn = document.getElementById("panic-link-btn");
  const callsBtn = document.getElementById("panic-calls-btn");
  const panel = document.getElementById("panic-panel");
  if (!otpBtn || !linkBtn || !panel) return;

  const pm = T.panicMode;
  document.getElementById("panic-heading").textContent = pm.heading;
  document.getElementById("panic-helper").textContent = pm.helper;
  otpBtn.textContent = pm.scenarios.otp.buttonLabel;
  linkBtn.textContent = pm.scenarios.badLink.buttonLabel;
  if (callsBtn && pm.scenarios.calls) {
    callsBtn.textContent = pm.scenarios.calls.buttonLabel;
  }

  let activeKey = null;
  let stepIndex = 0;

  function closePanel() {
    panel.hidden = true;
    activeKey = null;
    stepIndex = 0;
    otpBtn.setAttribute("aria-expanded", "false");
    linkBtn.setAttribute("aria-expanded", "false");
    if (callsBtn) callsBtn.setAttribute("aria-expanded", "false");
  }

  function renderStep() {
    const scenario = pm.scenarios[activeKey];
    if (!scenario) return;

    const total = scenario.screens.length;
    const screen = scenario.screens[stepIndex];

    otpBtn.setAttribute("aria-expanded", String(activeKey === "otp"));
    linkBtn.setAttribute("aria-expanded", String(activeKey === "badLink"));
    if (callsBtn) callsBtn.setAttribute("aria-expanded", String(activeKey === "calls"));

    let bodyHtml = "";

    if (screen.isChecklist) {
      const listItems = screen.items
        .map((item, idx) => {
          const badge = item.needsChecking
            ? `<span class="needs-checking-badge">${T.results.needsCheckingLabel}</span>`
            : "";
          return `
            <li class="checklist-item">
              <label class="checklist-label" for="pm-chk-${idx}">
                <input type="checkbox" id="pm-chk-${idx}" class="checklist-checkbox" />
                <div class="checklist-content">
                  <div class="checklist-step-text" style="font-size: 1.08rem;">${item.text}</div>
                  <div class="source-row">
                    ${T.results.sourcePrefix}
                    <a href="${item.sourceUrl}" target="_blank" rel="noopener noreferrer">${item.sourceLabel}</a>
                    ${badge}
                  </div>
                </div>
              </label>
            </li>
          `;
        })
        .join("");
      bodyHtml = `
        <ul class="checklist" style="margin-bottom: 14px;">${listItems}</ul>
        <button type="button" id="panic-print-btn" class="btn btn-primary">${pm.printButton}</button>
      `;
    } else if (screen.isLinkCheckStep) {
      bodyHtml = `
        <div class="stack-actions" style="margin-bottom: 12px;">
          <a href="link-check.html" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
            ${pm.checkLinkButton}
          </a>
        </div>
      `;
    } else {
      const stepsHtml = screen.items
        .map((item) => {
          const badge = item.needsChecking
            ? `<span class="needs-checking-badge">${T.results.needsCheckingLabel}</span>`
            : "";
          return `
            <li>
              <div>${item.text}</div>
              <div class="source-row">
                ${T.results.sourcePrefix}
                <a href="${item.sourceUrl}" target="_blank" rel="noopener noreferrer">${item.sourceLabel}</a>
                ${badge}
              </div>
            </li>
          `;
        })
        .join("");
      bodyHtml = `<ol class="panic-steps">${stepsHtml}</ol>`;
    }

    const backDisabled = stepIndex === 0 ? "disabled" : "";
    const showNext = stepIndex < total - 1;

    panel.innerHTML = `
      <div class="panic-panel-header">
        <div>
          <span class="panic-step-badge">Screen ${stepIndex + 1} of ${total}</span>
          <h3 class="panic-panel-title">${screen.title}</h3>
        </div>
        <button type="button" id="panic-close-btn" class="panic-close-btn">${pm.closeLabel}</button>
      </div>
      <p style="font-size: 1.05rem; margin: 0 0 12px;">${screen.intro}</p>
      ${bodyHtml}
      <div class="panic-nav-row">
        <button type="button" id="panic-prev-btn" class="btn btn-secondary" ${backDisabled}>${pm.backButton}</button>
        ${showNext ? `<button type="button" id="panic-next-btn" class="btn btn-primary">${pm.nextButton}</button>` : ""}
      </div>
      <div class="panic-1930-always">
        <a href="${pm.call1930Href}" class="btn btn-danger">${pm.call1930Label}</a>
      </div>
    `;
    panel.hidden = false;

    document.getElementById("panic-close-btn").addEventListener("click", closePanel);

    document.getElementById("panic-prev-btn").addEventListener("click", () => {
      if (stepIndex > 0) {
        stepIndex -= 1;
        renderStep();
      }
    });

    const nextBtn = document.getElementById("panic-next-btn");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (stepIndex < total - 1) {
          stepIndex += 1;
          renderStep();
        }
      });
    }

    const printBtn = document.getElementById("panic-print-btn");
    if (printBtn) {
      printBtn.addEventListener("click", () => window.print());
    }

    if (screen.isChecklist) {
      panel.querySelectorAll(".checklist-checkbox").forEach((chk) => {
        chk.addEventListener("change", () => {
          const row = chk.closest(".checklist-item");
          if (row) row.classList.toggle("is-done", chk.checked);
        });
      });
    }
  }

  function startScenario(key) {
    if (activeKey === key && !panel.hidden) {
      closePanel();
      return;
    }
    activeKey = key;
    stepIndex = 0;
    renderStep();
  }

  otpBtn.addEventListener("click", () => startScenario("otp"));
  linkBtn.addEventListener("click", () => startScenario("badLink"));
  if (callsBtn) callsBtn.addEventListener("click", () => startScenario("calls"));
}

/**
 * Sets up the Home page ("What leaked?" multi-select).
 */
function initHomePage() {
  const grid = document.getElementById("leak-choice-grid");
  const submitBtn = document.getElementById("show-plan-btn");
  const errorEl = document.getElementById("home-error");
  if (!grid || !submitBtn) return;

  // Populate static text from content.js
  document.getElementById("site-title").textContent = T.siteTitle;
  document.getElementById("site-subtitle").textContent = T.siteSubtitle;
  document.getElementById("privacy-note").textContent = T.privacyNotice;
  document.getElementById("home-heading").textContent = T.home.heading;
  document.getElementById("home-helper").textContent = T.home.helper;
  submitBtn.textContent = T.home.submitButton;
  document.getElementById("pw-check-heading").textContent = T.home.passwordCheckHeading;
  document.getElementById("pw-check-desc").textContent = T.home.passwordCheckDesc;
  function setToolLabel(id, text) {
    const el = document.getElementById(id);
    if (!el) return;
    const titleEl = el.querySelector(".tool-title");
    if (titleEl) {
      titleEl.textContent = text;
    } else {
      el.textContent = text;
    }
  }
  setToolLabel("pw-check-btn", T.home.passwordCheckButton);
  setToolLabel("link-check-btn", T.home.linkCheckButton);
  setToolLabel("email-check-btn", T.home.emailCheckButton);
  setToolLabel("image-check-btn", T.home.imageCheckButton);
  setToolLabel("evidence-btn", T.home.evidenceButton);
  setToolLabel("spot-scam-btn", T.home.spotScamButton);
  setToolLabel("call-forward-btn", T.home.callForwardButton);

  // Inline interactive made-up scam message on Home page
  const demoBox = document.getElementById("scam-demo-box");
  if (demoBox && T.home.scamDemo) {
    const sd = T.home.scamDemo;
    document.getElementById("scam-demo-heading").textContent = sd.heading;
    document.getElementById("scam-demo-helper").textContent = sd.helper;

    demoBox.innerHTML = `
      <div id="demo-msg-box" class="quiz-message-box">
        <div class="scan-line" aria-hidden="true"></div>
        <span class="scam-label">Example Message</span>
        <p class="quiz-message-text">${sd.exampleText}</p>
      </div>
      <div class="quiz-choices">
        <button type="button" id="demo-scam-btn" class="btn btn-danger">${sd.scamButton}</button>
        <button type="button" id="demo-normal-btn" class="btn btn-secondary">${sd.normalButton}</button>
      </div>
      <div id="demo-feedback" class="quiz-feedback" hidden></div>
    `;

    const dScam = document.getElementById("demo-scam-btn");
    const dNormal = document.getElementById("demo-normal-btn");
    const dFeed = document.getElementById("demo-feedback");
    const dMsgBox = document.getElementById("demo-msg-box");

    function answerDemo(pickedScam) {
      dScam.disabled = true;
      dNormal.disabled = true;
      if (dMsgBox) dMsgBox.classList.add("is-scanning");
      dFeed.className = `quiz-feedback is-revealing ${pickedScam ? "quiz-feedback-right" : "quiz-feedback-wrong"}`;
      dFeed.hidden = false;
      const signsHtml = sd.signs.map((s) => `<li>${s}</li>`).join("");
      dFeed.innerHTML = `
        <strong>${pickedScam ? sd.correctLabel : sd.wrongLabel}</strong>
        <ul class="rule-list">${signsHtml}</ul>
        <p style="margin: 10px 0 0;"><a href="spot-scam.html">${sd.moreLinkLabel}</a></p>
      `;
    }

    dScam.addEventListener("click", () => answerDemo(true));
    dNormal.addEventListener("click", () => answerDemo(false));
  }

  // Layers of protection on Home page (with scroll-drawn SVG rings)
  const layersGrid = document.getElementById("layers-grid");
  if (layersGrid && T.home.layers) {
    document.getElementById("layers-heading").textContent = T.home.layers.heading;
    document.getElementById("layers-helper").textContent = T.home.layers.helper;
    layersGrid.innerHTML = T.home.layers.items
      .map(
        (layer) => `
        <article class="layer-card">
          <svg class="layer-ring-svg" viewBox="0 0 40 40" aria-hidden="true">
            <circle class="layer-ring-track" cx="20" cy="20" r="16" />
            <circle class="layer-ring-fill" cx="20" cy="20" r="16" />
          </svg>
          <h3>${layer.title}</h3>
          <p>${layer.body}</p>
        </article>
      `
      )
      .join("");

    const layerCards = layersGrid.querySelectorAll(".layer-card");
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.2 }
      );
      layerCards.forEach((card) => observer.observe(card));
    } else {
      layerCards.forEach((card) => card.classList.add("is-visible"));
    }
  }

  // Hero looping animation pause/play toggle
  const heroSvg = document.getElementById("hero-shield-svg");
  const heroToggle = document.getElementById("hero-anim-toggle");
  if (heroSvg && heroToggle) {
    heroToggle.addEventListener("click", () => {
      const isPaused = heroSvg.classList.toggle("is-paused");
      heroToggle.setAttribute("aria-pressed", String(isPaused));
      heroToggle.textContent = isPaused ? "Play animation" : "Pause animation";
    });
  }

  // Smooth scroll reveals for sections
  const revealEls = document.querySelectorAll(".reveal-on-scroll");
  if (revealEls.length > 0) {
    if ("IntersectionObserver" in window) {
      const revObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-revealed");
              revObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealEls.forEach((el) => revObserver.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-revealed"));
    }
  }

  // Track which items the user selected
  const selectedIds = new Set();

  // Render the 6 multi-select cards
  T.leakTypes.forEach((item) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "choice-card";
    btn.setAttribute("aria-pressed", "false");
    btn.dataset.id = item.id;

    btn.innerHTML = `
      <span class="choice-check" aria-hidden="true"></span>
      <span class="choice-text">
        <span>${item.label}</span>
        <span class="choice-desc">${item.shortDesc}</span>
      </span>
    `;

    btn.addEventListener("click", () => {
      const isSelected = selectedIds.has(item.id);
      if (isSelected) {
        selectedIds.delete(item.id);
        btn.setAttribute("aria-pressed", "false");
        btn.querySelector(".choice-check").textContent = "";
      } else {
        selectedIds.add(item.id);
        btn.setAttribute("aria-pressed", "true");
        btn.querySelector(".choice-check").textContent = "✓";
      }
      errorEl.hidden = true;
    });

    grid.appendChild(btn);
  });

  // Navigate to results.html with chosen items in the URL
  submitBtn.addEventListener("click", () => {
    if (selectedIds.size === 0) {
      errorEl.textContent = T.home.noSelectionError;
      errorEl.hidden = false;
      return;
    }
    const itemsParam = encodeURIComponent(Array.from(selectedIds).join(","));
    window.location.href = `results.html?items=${itemsParam}`;
  });
}

/**
 * Sets up the Results page (reads ?items=... and renders advice, checklists, and scam examples).
 */
function initResultsPage() {
  const container = document.getElementById("results-container");
  if (!container) return;

  document.getElementById("back-home-link").textContent = T.results.backToHome;
  document.getElementById("results-heading").textContent = T.results.heading;
  document.getElementById("results-helper").textContent = T.results.helper;
  document.getElementById("privacy-note").textContent = T.privacyNotice;

  // Read selected IDs from the URL query string (?items=password,pan)
  const params = new URLSearchParams(window.location.search);
  const rawItems = params.get("items") || "";
  const validIds = new Set(T.leakTypes.map((item) => item.id));
  const selectedIds = rawItems
    .split(",")
    .map((s) => s.trim())
    .filter((id) => validIds.has(id));

  // Remove duplicates while keeping order
  const uniqueIds = Array.from(new Set(selectedIds));

  // If nothing was selected, ask the user to pick at least one item
  if (uniqueIds.length === 0) {
    document.getElementById("results-helper").hidden = true;
    container.innerHTML = `
      <div class="empty-state">
        <h2>${T.results.emptyTitle}</h2>
        <p>${T.results.emptyMessage}</p>
        <a href="index.html" class="btn btn-primary">${T.results.emptyButton}</a>
      </div>
    `;
    return;
  }

  // Render one card per selected leak type
  uniqueIds.forEach((id) => {
    const meta = T.leakTypes.find((item) => item.id === id);
    const details = T.leakDetails[id];
    if (!meta || !details) return;

    const card = document.createElement("section");
    card.className = "result-card";
    card.setAttribute("aria-labelledby", `title-${id}`);

    // 1. What a scammer could do
    const risksHtml = details.whatScammerCanDo
      .map((risk) => `<li>${risk}</li>`)
      .join("");

    // 2. Checklist ordered by urgency (urgent -> soon -> later)
    const urgencyOrder = { urgent: 0, soon: 1, later: 2 };
    const sortedChecklist = [...details.checklist].sort(
      (a, b) => urgencyOrder[a.urgency] - urgencyOrder[b.urgency]
    );

    const checklistHtml = sortedChecklist
      .map((step, index) => {
        const badgeText = T.results.urgencyLabels[step.urgency] || step.urgency;
        const sourceHtml = step.sourceUrl
          ? `<a href="${step.sourceUrl}" target="_blank" rel="noopener noreferrer">${step.sourceLabel}</a>`
          : `<span>${step.sourceLabel}</span>`;
        const checkingBadge = step.needsChecking
          ? `<span class="needs-checking-badge">${T.results.needsCheckingLabel}</span>`
          : "";

        return `
          <li class="checklist-item">
            <label class="checklist-label" for="chk-${id}-${index}">
              <input type="checkbox" id="chk-${id}-${index}" class="checklist-checkbox" />
              <div class="checklist-content">
                <span class="urgency-badge urgency-${step.urgency}">${badgeText}</span>
                <div class="checklist-step-text">${step.text}</div>
                <div class="source-row">
                  ${T.results.sourcePrefix} ${sourceHtml} ${checkingBadge}
                </div>
              </div>
            </label>
          </li>
        `;
      })
      .join("");

    // 3. Example scam messages
    const scamsHtml = details.scamExamples
      .map(
        (msg) => `
        <div class="scam-example">
          <span class="scam-label">Example Scam Message</span>
          <p class="scam-text">${msg}</p>
        </div>
      `
      )
      .join("");

    card.innerHTML = `
      <h2 id="title-${id}" class="result-card-title">${meta.label}</h2>

      <h3 class="sub-heading">${T.results.scammerTitle}</h3>
      <ul class="risk-list">${risksHtml}</ul>

      <h3 class="sub-heading">${T.results.checklistTitle}</h3>
      <ul class="checklist">${checklistHtml}</ul>

      <h3 class="sub-heading">${T.results.scamExamplesTitle}</h3>
      ${scamsHtml}
    `;

    container.appendChild(card);
  });

  // Make tick boxes toggle a visual "done" style when checked
  container.addEventListener("change", (event) => {
    if (event.target.classList.contains("checklist-checkbox")) {
      const listItem = event.target.closest(".checklist-item");
      if (listItem) {
        listItem.classList.toggle("is-done", event.target.checked);
      }
    }
  });
}

/**
 * Converts a string to an uppercase SHA-1 hex string in the browser.
 * Never logs or stores the input.
 */
async function sha1Hex(text) {
  if (!window.crypto || !window.crypto.subtle) {
    throw new Error("Web Crypto API is not available in this browser.");
  }
  const encoder = new TextEncoder();
  const data = encoder.encode(text);
  const hashBuffer = await window.crypto.subtle.digest("SHA-1", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase();
}

/**
 * Sets up the Password Check page using the Pwned Passwords range API.
 */
function initPasswordCheckPage() {
  const form = document.getElementById("pw-form");
  const input = document.getElementById("pw-input");
  const toggleVisBtn = document.getElementById("pw-toggle-vis");
  const checkBtn = document.getElementById("pw-submit-btn");
  const errorEl = document.getElementById("pw-error");
  const resultBox = document.getElementById("pw-result-box");
  if (!form || !input || !checkBtn || !resultBox) return;

  const pc = T.passwordCheck;

  // Populate text from content.js
  document.getElementById("back-home-link").textContent = pc.backToHome;
  document.getElementById("pw-heading").textContent = pc.heading;
  document.getElementById("pw-helper").textContent = pc.helper;
  document.getElementById("privacy-note").textContent = T.privacyNotice;
  document.getElementById("pw-input-label").textContent = pc.inputLabel;
  input.placeholder = pc.inputPlaceholder;
  toggleVisBtn.textContent = pc.showLabel;
  checkBtn.textContent = pc.checkButton;
  document.getElementById("pw-how-it-works").textContent = pc.howItWorks;
  const sourceLink = document.getElementById("pw-source-link");
  sourceLink.textContent = pc.sourceLabel;
  sourceLink.href = pc.sourceUrl;

  // Show / Hide password toggle
  toggleVisBtn.addEventListener("click", () => {
    const isPassword = input.type === "password";
    input.type = isPassword ? "text" : "password";
    toggleVisBtn.textContent = isPassword ? pc.hideLabel : pc.showLabel;
  });

  function showStatus(typeClass, title, message, showActionLink) {
    resultBox.className = `status-box ${typeClass}`;
    resultBox.hidden = false;

    const actionHtml = showActionLink
      ? `<a href="results.html?items=password" class="btn btn-danger">${pc.results.foundActionButton}</a>`
      : "";

    resultBox.innerHTML = `
      <h2 class="status-title">${title}</h2>
      <p class="status-detail">${message}</p>
      ${actionHtml}
    `;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    errorEl.hidden = true;
    resultBox.hidden = true;

    const password = input.value;
    if (!password) {
      errorEl.textContent = pc.emptyError;
      errorEl.hidden = false;
      return;
    }

    const pwLoading = document.getElementById("pw-loading");
    checkBtn.disabled = true;
    checkBtn.setAttribute("aria-busy", "true");
    checkBtn.textContent = pc.checkingButton;
    if (pwLoading) pwLoading.hidden = false;

    try {
      // 1. Hash locally with SHA-1
      const fullHash = await sha1Hex(password);
      const prefix = fullHash.slice(0, 5);
      const suffix = fullHash.slice(5);

      // 2. Send ONLY the first 5 characters to Pwned Passwords range API
      const response = await fetch(`https://api.pwnedpasswords.com/range/${prefix}`);
      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const bodyText = await response.text();
      if (!bodyText) {
        throw new Error("Empty API response");
      }

      // 3. Compare the remaining hash suffix locally
      const lines = bodyText.split(/\r?\n/);
      let matchCount = 0;

      for (const line of lines) {
        const parts = line.split(":");
        if (parts.length < 2) continue;
        const candidateSuffix = parts[0].trim().toUpperCase();
        if (candidateSuffix === suffix) {
          matchCount = parseInt(parts[1].trim(), 10) || 1;
          break;
        }
      }

      if (matchCount > 0) {
        const msg = pc.results.foundMessage.replace(
          "{count}",
          matchCount.toLocaleString("en-IN")
        );
        showStatus("status-found", pc.results.foundTitle, msg, true);
      } else {
        showStatus("status-not-found", pc.results.notFoundTitle, pc.results.notFoundMessage, false);
      }
    } catch (_err) {
      // Never show "not found" or "safe" when the check fails
      showStatus("status-failed", pc.results.failedTitle, pc.results.failedMessage, false);
    } finally {
      checkBtn.disabled = false;
      checkBtn.removeAttribute("aria-busy");
      checkBtn.textContent = pc.checkButton;
      if (pwLoading) pwLoading.hidden = true;
    }
  });
}

/**
 * Checks simple transparent local rules on a parsed URL (without fetching it).
 */
function getSuspiciousReasons(parsedUrl, rulesText) {
  const reasons = [];
  const host = parsedUrl.hostname.toLowerCase();

  if (parsedUrl.protocol === "http:") {
    reasons.push(rulesText.httpOnly);
  }
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) {
    reasons.push(rulesText.rawIp);
  }
  const shorteners = ["bit.ly", "tinyurl.com", "t.co", "goo.gl", "cutt.ly", "rb.gy", "is.gd", "ow.ly"];
  if (shorteners.includes(host)) {
    reasons.push(rulesText.shortener);
  }
  if (parsedUrl.href.includes("@")) {
    reasons.push(rulesText.atSymbol);
  }
  if (host.includes("xn--")) {
    reasons.push(rulesText.punycode);
  }
  return reasons;
}

/**
 * Sets up the Check a Link page.
 */
function initLinkCheckPage() {
  const form = document.getElementById("lc-form");
  const input = document.getElementById("lc-input");
  const grid = document.getElementById("lc-actions-grid");
  const submitBtn = document.getElementById("lc-submit-btn");
  const errorEl = document.getElementById("lc-error");
  const verdictBox = document.getElementById("lc-verdict-box");
  const adviceContainer = document.getElementById("lc-advice-container");
  if (!form || !input || !grid || !submitBtn || !verdictBox || !adviceContainer) return;

  const lc = T.linkCheck;

  document.getElementById("back-home-link").textContent = lc.backToHome;
  document.getElementById("lc-heading").textContent = lc.heading;
  document.getElementById("lc-helper").textContent = lc.helper;
  document.getElementById("privacy-note").textContent = T.privacyNotice;
  document.getElementById("lc-input-label").textContent = lc.inputLabel;
  input.placeholder = lc.inputPlaceholder;
  document.getElementById("lc-actions-label").textContent = lc.actionsLabel;
  submitBtn.textContent = lc.submitButton;

  const selectedActions = new Set();

  lc.actions.forEach((act) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "choice-card";
    btn.setAttribute("aria-pressed", "false");
    btn.innerHTML = `
      <span class="choice-check" aria-hidden="true"></span>
      <span class="choice-text">
        <span>${act.label}</span>
        <span class="choice-desc">${act.shortDesc}</span>
      </span>
    `;
    btn.addEventListener("click", () => {
      if (selectedActions.has(act.id)) {
        selectedActions.delete(act.id);
        btn.setAttribute("aria-pressed", "false");
        btn.querySelector(".choice-check").textContent = "";
      } else {
        selectedActions.add(act.id);
        btn.setAttribute("aria-pressed", "true");
        btn.querySelector(".choice-check").textContent = "✓";
      }
      errorEl.hidden = true;
    });
    grid.appendChild(btn);
  });

  function showVerdict(typeClass, title, message, rulesList) {
    verdictBox.className = `status-box ${typeClass}`;
    verdictBox.hidden = false;
    const rulesHtml =
      rulesList && rulesList.length > 0
        ? `<ul class="rule-list">${rulesList.map((r) => `<li>${r}</li>`).join("")}</ul>`
        : "";
    verdictBox.innerHTML = `
      <h2 class="status-title">${title}</h2>
      <p class="status-detail" style="margin-bottom: 0;">${message}</p>
      ${rulesHtml}
    `;
  }

  function renderActionAdvice() {
    adviceContainer.innerHTML = "";

    // If user entered OTP or bank details, show 1930 first without waiting
    if (selectedActions.has("entered_otp_bank")) {
      const u = lc.urgent1930;
      const urgentDiv = document.createElement("div");
      urgentDiv.className = "urgent-1930-box";
      urgentDiv.innerHTML = `
        <h2>${u.title}</h2>
        <p>${u.message}</p>
        <div class="stack-actions">
          <a href="${u.callHref}" class="btn btn-danger">${u.callLabel}</a>
          <a href="${u.portalHref}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">${u.portalLabel}</a>
        </div>
      `;
      adviceContainer.appendChild(urgentDiv);
    }

    // Order advice with most critical actions first
    const priorityOrder = ["entered_otp_bank", "entered_password", "downloaded_file", "only_clicked"];
    priorityOrder.forEach((actId) => {
      if (!selectedActions.has(actId)) return;
      const act = lc.actions.find((a) => a.id === actId);
      if (!act) return;

      const card = document.createElement("section");
      card.className = "result-card";

      const risksHtml = act.risks.map((r) => `<li>${r}</li>`).join("");
      const stepsHtml = act.steps
        .map((step) => {
          const badge = step.needsChecking
            ? `<span class="needs-checking-badge">${T.results.needsCheckingLabel}</span>`
            : "";
          return `
            <li class="checklist-item">
              <div class="checklist-step-text">${step.text}</div>
              <div class="source-row">
                ${T.results.sourcePrefix}
                <a href="${step.sourceUrl}" target="_blank" rel="noopener noreferrer">${step.sourceLabel}</a>
                ${badge}
              </div>
            </li>
          `;
        })
        .join("");

      card.innerHTML = `
        <h2 class="result-card-title">${act.label}</h2>
        <h3 class="sub-heading">What could happen</h3>
        <ul class="risk-list">${risksHtml}</ul>
        <h3 class="sub-heading">Steps in order</h3>
        <ol class="checklist" style="list-style: decimal; padding-left: 20px;">${stepsHtml}</ol>
      `;
      adviceContainer.appendChild(card);
    });
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    errorEl.hidden = true;
    verdictBox.hidden = true;

    const rawUrl = input.value.trim();
    let parsedUrl;
    try {
      parsedUrl = new URL(rawUrl);
      if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") {
        throw new Error("Invalid protocol");
      }
    } catch {
      errorEl.textContent = lc.invalidUrlError;
      errorEl.hidden = false;
      return;
    }

    if (selectedActions.size === 0) {
      errorEl.textContent = lc.noActionError;
      errorEl.hidden = false;
      return;
    }

    // Always render the user's urgent action steps immediately
    renderActionAdvice();

    const suspiciousReasons = getSuspiciousReasons(parsedUrl, lc.suspiciousRules);
    const baseUrl = (T.workerBaseUrl || "").replace(/\/+$/, "");

    if (!baseUrl) {
      showVerdict(
        "status-failed",
        lc.verdicts.failedTitle,
        lc.verdicts.failedNotConfigured
      );
      return;
    }

    const lcLoading = document.getElementById("lc-loading");
    submitBtn.disabled = true;
    submitBtn.setAttribute("aria-busy", "true");
    submitBtn.textContent = lc.checkingButton;
    if (lcLoading) lcLoading.hidden = false;

    try {
      const res = await fetch(`${baseUrl}/check-link`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: parsedUrl.href })
      });

      if (!res.ok) {
        throw new Error("Worker returned error");
      }

      const data = await res.json();
      if (data.status === "dangerous") {
        const threats = Array.isArray(data.threatTypes) && data.threatTypes.length > 0
          ? data.threatTypes.join(", ")
          : "malware or phishing";
        showVerdict(
          "status-found",
          lc.verdicts.dangerousTitle,
          lc.verdicts.dangerousMessage.replace("{threats}", threats)
        );
      } else if (data.status === "no_match") {
        if (suspiciousReasons.length > 0) {
          showVerdict(
            "status-suspicious",
            lc.verdicts.suspiciousTitle,
            lc.verdicts.suspiciousMessage,
            suspiciousReasons
          );
        } else {
          showVerdict(
            "status-not-found",
            lc.verdicts.noThreatTitle,
            lc.verdicts.noThreatMessage
          );
        }
      } else {
        throw new Error("Unexpected response");
      }
    } catch {
      showVerdict(
        "status-failed",
        lc.verdicts.failedTitle,
        lc.verdicts.failedNetwork
      );
    } finally {
      submitBtn.disabled = false;
      submitBtn.removeAttribute("aria-busy");
      submitBtn.textContent = lc.submitButton;
      if (lcLoading) lcLoading.hidden = true;
    }
  });
}

/**
 * Sets up the Save Your Evidence checklist page.
 */
function initEvidencePage() {
  const listEl = document.getElementById("ev-checklist");
  if (!listEl) return;

  const ev = T.evidence;
  document.getElementById("back-home-link").textContent = ev.backToHome;
  document.getElementById("ev-heading").textContent = ev.heading;
  document.getElementById("ev-helper").textContent = ev.helper;
  document.getElementById("privacy-note").textContent = T.privacyNotice;
  document.getElementById("ev-report-btn").textContent = ev.reportButton;

  ev.items.forEach((item, index) => {
    const li = document.createElement("li");
    li.className = "checklist-item";
    const badge = item.needsChecking
      ? `<span class="needs-checking-badge">${T.results.needsCheckingLabel}</span>`
      : "";

    li.innerHTML = `
      <label class="checklist-label" for="ev-chk-${index}">
        <input type="checkbox" id="ev-chk-${index}" class="checklist-checkbox" />
        <div class="checklist-content">
          <div class="checklist-step-text">${item.text}</div>
          <div class="source-row">
            ${T.results.sourcePrefix}
            <a href="${item.sourceUrl}" target="_blank" rel="noopener noreferrer">${item.sourceLabel}</a>
            ${badge}
          </div>
        </div>
      </label>
    `;
    listEl.appendChild(li);
  });

  listEl.addEventListener("change", (event) => {
    if (event.target.classList.contains("checklist-checkbox")) {
      const row = event.target.closest(".checklist-item");
      if (row) row.classList.toggle("is-done", event.target.checked);
    }
  });
}

/**
 * Sets up the Spot the Scam 8-message quiz page.
 */
function initSpotScamPage() {
  const box = document.getElementById("ss-quiz-box");
  if (!box) return;

  const ss = T.spotScam;
  document.getElementById("back-home-link").textContent = ss.backToHome;
  document.getElementById("ss-heading").textContent = ss.heading;
  document.getElementById("ss-helper").textContent = ss.helper;
  document.getElementById("privacy-note").textContent = T.privacyNotice;

  let currentIndex = 0;
  let score = 0;

  function renderQuestion() {
    const q = ss.questions[currentIndex];
    const total = ss.questions.length;

    box.innerHTML = `
      <p class="quiz-progress">Message ${currentIndex + 1} of ${total}</p>
      <div class="quiz-message-box">
        <span class="scam-label">Example Message</span>
        <p class="quiz-message-text">${q.message}</p>
      </div>
      <div class="quiz-choices">
        <button type="button" id="ss-btn-scam" class="btn btn-danger">${ss.scamButton}</button>
        <button type="button" id="ss-btn-normal" class="btn btn-secondary">${ss.normalButton}</button>
      </div>
      <div id="ss-feedback" class="quiz-feedback" hidden></div>
      <button type="button" id="ss-next-btn" class="btn btn-primary" hidden></button>
    `;

    const scamBtn = document.getElementById("ss-btn-scam");
    const normalBtn = document.getElementById("ss-btn-normal");
    const feedbackEl = document.getElementById("ss-feedback");
    const nextBtn = document.getElementById("ss-next-btn");

    function handleAnswer(pickedScam) {
      scamBtn.disabled = true;
      normalBtn.disabled = true;

      const isRight = pickedScam === q.isScam;
      if (isRight) score += 1;

      feedbackEl.className = `quiz-feedback ${isRight ? "quiz-feedback-right" : "quiz-feedback-wrong"}`;
      feedbackEl.hidden = false;

      const signsHtml = q.signs.map((s) => `<li>${s}</li>`).join("");
      feedbackEl.innerHTML = `
        <strong>${isRight ? ss.correctLabel : ss.wrongLabel}</strong> ${q.explanation}
        <ul class="rule-list">${signsHtml}</ul>
      `;

      nextBtn.textContent = currentIndex + 1 < total ? ss.nextButton : ss.finishButton;
      nextBtn.hidden = false;
    }

    scamBtn.addEventListener("click", () => handleAnswer(true));
    normalBtn.addEventListener("click", () => handleAnswer(false));
    nextBtn.addEventListener("click", () => {
      currentIndex += 1;
      if (currentIndex < total) {
        renderQuestion();
      } else {
        renderScore();
      }
    });
  }

  function renderScore() {
    const total = ss.questions.length;
    box.innerHTML = `
      <div class="quiz-score-box">
        <h2 style="margin: 0;">${ss.scoreHeading}</h2>
        <div class="quiz-score-big">${score} / ${total}</div>
        <p class="section-helper">
          Always pause before tapping a link or sharing an OTP. When in doubt, call 1930 or check through your official app.
        </p>
        <button type="button" id="ss-retry-btn" class="btn btn-primary">${ss.retryButton}</button>
      </div>
    `;
    document.getElementById("ss-retry-btn").addEventListener("click", () => {
      currentIndex = 0;
      score = 0;
      renderQuestion();
    });
  }

  renderQuestion();
}

/**
 * Reads JPEG EXIF camera details and checks for C2PA / Content Credentials locally in the browser.
 */
async function inspectImageMetadata(file) {
  const buffer = await file.slice(0, 256 * 1024).arrayBuffer();
  const bytes = new Uint8Array(buffer);
  const view = new DataView(buffer);

  // Check for Content Credentials (C2PA / JUMBF) markers in bytes
  let asciiSample = "";
  for (let i = 0; i < bytes.length; i++) {
    const c = bytes[i];
    if (c >= 32 && c <= 126) asciiSample += String.fromCharCode(c);
  }
  const hasContentCredentials =
    asciiSample.includes("c2pa") ||
    asciiSample.includes("C2PA") ||
    asciiSample.includes("jumb");

  const exif = {};

  // Parse basic JPEG EXIF (APP1 0xFFE1)
  if (bytes.length > 4 && bytes[0] === 0xff && bytes[1] === 0xd8) {
    let offset = 2;
    while (offset + 4 < bytes.length) {
      if (bytes[offset] !== 0xff) break;
      const marker = bytes[offset + 1];
      if (marker === 0xda || marker === 0xd9) break;
      const length = view.getUint16(offset + 2, false);
      if (marker === 0xe1 && offset + 10 < bytes.length) {
        const header = String.fromCharCode(
          bytes[offset + 4],
          bytes[offset + 5],
          bytes[offset + 6],
          bytes[offset + 7]
        );
        if (header === "Exif") {
          const tiffStart = offset + 10;
          const littleEndian = view.getUint16(tiffStart, false) === 0x4949;
          const ifdOffset = view.getUint32(tiffStart + 4, littleEndian);
          const ifdStart = tiffStart + ifdOffset;
          if (ifdStart + 2 < bytes.length) {
            const entries = view.getUint16(ifdStart, littleEndian);
            const tagNames = {
              0x010f: "Camera Make",
              0x0110: "Camera Model",
              0x0131: "Software",
              0x0132: "Date Taken"
            };
            for (let i = 0; i < entries; i++) {
              const entryOffset = ifdStart + 2 + i * 12;
              if (entryOffset + 12 > bytes.length) break;
              const tag = view.getUint16(entryOffset, littleEndian);
              const type = view.getUint16(entryOffset + 2, littleEndian);
              const count = view.getUint32(entryOffset + 4, littleEndian);
              if (tagNames[tag] && type === 2 && count > 1 && count < 128) {
                const valOffset =
                  count <= 4
                    ? entryOffset + 8
                    : tiffStart + view.getUint32(entryOffset + 8, littleEndian);
                if (valOffset + count <= bytes.length) {
                  let str = "";
                  for (let j = 0; j < count - 1; j++) {
                    const ch = bytes[valOffset + j];
                    if (ch === 0) break;
                    str += String.fromCharCode(ch);
                  }
                  if (str.trim()) exif[tagNames[tag]] = str.trim();
                }
              }
            }
          }
          break;
        }
      }
      offset += 2 + length;
    }
  }

  return { hasContentCredentials, exif };
}

/**
 * Sets up the "Is This Image Real?" page.
 */
function initImageCheckPage() {
  const fileInput = document.getElementById("ic-file-input");
  const fileError = document.getElementById("ic-file-error");
  const previewWrap = document.getElementById("ic-preview-wrap");
  const previewImg = document.getElementById("ic-preview-img");
  const metaBox = document.getElementById("ic-meta-box");
  const metaList = document.getElementById("ic-meta-list");
  const aiSection = document.getElementById("ic-ai-section");
  const consentChk = document.getElementById("ic-consent-chk");
  const consentError = document.getElementById("ic-consent-error");
  const checkBtn = document.getElementById("ic-check-btn");
  const verdictBox = document.getElementById("ic-verdict-box");
  if (!fileInput || !checkBtn) return;

  const ic = T.imageCheck;
  const MAX_BYTES = 5 * 1024 * 1024;
  let selectedFile = null;
  let previewObjectUrl = null;

  // Populate static text
  document.getElementById("back-home-link").textContent = ic.backToHome;
  document.getElementById("ic-heading").textContent = ic.heading;
  document.getElementById("ic-helper").textContent = ic.helper;
  document.getElementById("ic-upload-label").textContent = ic.uploadLabel;
  document.getElementById("ic-meta-heading").textContent = ic.metaHeading;
  document.getElementById("ic-meta-note").textContent = ic.metaNote;
  document.getElementById("ic-consent-text").textContent = ic.consentText;
  checkBtn.textContent = ic.checkButton;

  // Intimate image warning box
  const iw = ic.intimateWarning;
  document.getElementById("ic-intimate-warning").innerHTML = `
    <h2>${iw.title}</h2>
    <p>${iw.message}</p>
    <div class="stack-actions">
      <a href="${iw.callHref}" class="btn btn-danger">${iw.callLabel}</a>
      <a href="${iw.portalHref}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">${iw.portalLabel}</a>
    </div>
  `;

  // Visual warning-sign checklist
  document.getElementById("ic-visual-heading").textContent = ic.visualHeading;
  const visualList = document.getElementById("ic-visual-list");
  ic.visualSigns.forEach((sign, idx) => {
    const li = document.createElement("li");
    li.className = "checklist-item";
    li.innerHTML = `
      <label class="checklist-label" for="ic-vis-${idx}">
        <input type="checkbox" id="ic-vis-${idx}" class="checklist-checkbox" />
        <div class="checklist-content"><div class="checklist-step-text">${sign}</div></div>
      </label>
    `;
    visualList.appendChild(li);
  });
  visualList.addEventListener("change", (e) => {
    if (e.target.classList.contains("checklist-checkbox")) {
      const row = e.target.closest(".checklist-item");
      if (row) row.classList.toggle("is-done", e.target.checked);
    }
  });

  // Reverse image search steps
  document.getElementById("ic-reverse-heading").textContent = ic.reverseHeading;
  document.getElementById("ic-reverse-list").innerHTML = ic.reverseSteps
    .map((s) => `<li>${s}</li>`)
    .join("");

  function showVerdict(typeClass, title, message) {
    verdictBox.className = `status-box ${typeClass}`;
    verdictBox.hidden = false;
    verdictBox.innerHTML = `
      <h2 class="status-title">${title}</h2>
      <p class="status-detail" style="margin-bottom: 0;">${message}</p>
    `;
  }

  fileInput.addEventListener("change", async () => {
    fileError.hidden = true;
    consentError.hidden = true;
    verdictBox.hidden = true;
    selectedFile = null;

    if (previewObjectUrl) {
      URL.revokeObjectURL(previewObjectUrl);
      previewObjectUrl = null;
    }

    const file = fileInput.files && fileInput.files[0];
    if (!file) {
      previewWrap.hidden = true;
      metaBox.hidden = true;
      aiSection.hidden = true;
      return;
    }

    if (file.type !== "image/jpeg" && file.type !== "image/png") {
      fileError.textContent = ic.invalidTypeError;
      fileError.hidden = false;
      previewWrap.hidden = true;
      metaBox.hidden = true;
      aiSection.hidden = true;
      fileInput.value = "";
      return;
    }

    if (file.size > MAX_BYTES) {
      fileError.textContent = ic.tooLargeError;
      fileError.hidden = false;
      previewWrap.hidden = true;
      metaBox.hidden = true;
      aiSection.hidden = true;
      fileInput.value = "";
      return;
    }

    selectedFile = file;
    previewObjectUrl = URL.createObjectURL(file);
    previewImg.src = previewObjectUrl;
    previewWrap.hidden = false;
    aiSection.hidden = false;

    // Inspect Content Credentials & Camera EXIF locally
    const meta = await inspectImageMetadata(file);
    const items = [];
    items.push(
      `<li><strong>Content Credentials (C2PA):</strong> ${
        meta.hasContentCredentials ? "Present in file" : "Not found"
      }</li>`
    );

    const exifKeys = Object.keys(meta.exif);
    if (exifKeys.length > 0) {
      exifKeys.forEach((k) => {
        items.push(`<li><strong>${k}:</strong> ${meta.exif[k]}</li>`);
      });
    } else {
      items.push("<li><strong>Camera details (EXIF):</strong> Not found</li>");
    }

    metaList.innerHTML = items.join("");
    metaBox.hidden = false;
  });

  checkBtn.addEventListener("click", async () => {
    consentError.hidden = true;
    verdictBox.hidden = true;

    if (!selectedFile) return;

    if (!consentChk.checked) {
      consentError.textContent = ic.consentError;
      consentError.hidden = false;
      return;
    }

    const baseUrl = (T.workerBaseUrl || "").replace(/\/+$/, "");
    if (!baseUrl) {
      showVerdict("status-failed", ic.verdicts.failedTitle, ic.verdicts.failedNotConfigured);
      return;
    }

    checkBtn.disabled = true;
    checkBtn.setAttribute("aria-busy", "true");
    checkBtn.textContent = ic.checkingButton;

    try {
      const formData = new FormData();
      formData.append("image", selectedFile);

      const res = await fetch(`${baseUrl}/check-image`, {
        method: "POST",
        body: formData
      });

      if (!res.ok) {
        throw new Error("Worker returned error");
      }

      const data = await res.json();
      if (data.status !== "ok" || typeof data.aiScore !== "number") {
        throw new Error("Invalid response");
      }

      if (data.aiScore >= 0.7) {
        showVerdict("status-found", ic.verdicts.aiTitle, ic.verdicts.aiMessage);
      } else if (data.aiScore <= 0.3) {
        showVerdict("status-not-found", ic.verdicts.noSignsTitle, ic.verdicts.noSignsMessage);
      } else {
        showVerdict("status-suspicious", ic.verdicts.unclearTitle, ic.verdicts.unclearMessage);
      }
    } catch {
      showVerdict("status-failed", ic.verdicts.failedTitle, ic.verdicts.failedNetwork);
    } finally {
      checkBtn.disabled = false;
      checkBtn.removeAttribute("aria-busy");
      checkBtn.textContent = ic.checkButton;
    }
  });
}

/**
 * Sets up the "Has My Email Been Leaked?" page using XposedOrNot's free API.
 * Never asks for passwords and never stores or logs emails.
 */
function initEmailCheckPage() {
  const form = document.getElementById("ec-form");
  const input = document.getElementById("ec-input");
  const consentChk = document.getElementById("ec-consent-chk");
  const submitBtn = document.getElementById("ec-submit-btn");
  const errorEl = document.getElementById("ec-error");
  const statusBox = document.getElementById("ec-status-box");
  const breachesContainer = document.getElementById("ec-breaches-container");
  const actionsContainer = document.getElementById("ec-actions-container");
  if (!form || !input || !submitBtn) return;

  const ec = T.emailCheck;

  document.getElementById("back-home-link").textContent = ec.backToHome;
  document.getElementById("ec-heading").textContent = ec.heading;
  document.getElementById("ec-helper").textContent = ec.helper;
  document.getElementById("ec-privacy-note").textContent = ec.privacyNote;
  document.getElementById("ec-input-label").textContent = ec.inputLabel;
  input.placeholder = ec.inputPlaceholder;
  document.getElementById("ec-consent-text").textContent = ec.consentText;
  submitBtn.textContent = ec.submitButton;
  document.getElementById("ec-pw-link").textContent = ec.pwCheckLinkButton;
  const sourceLink = document.getElementById("ec-source-link");
  sourceLink.textContent = ec.sourceLabel;
  sourceLink.href = ec.sourceUrl;

  function showStatus(typeClass, title, message) {
    statusBox.className = `status-box ${typeClass}`;
    statusBox.hidden = false;
    statusBox.innerHTML = `
      <h2 class="status-title">${title}</h2>
      <p class="status-detail" style="margin-bottom: 0;">${message}</p>
    `;
  }

  function renderWhatToDo() {
    const stepsHtml = ec.whatToDoSteps
      .map(
        (step, idx) => `
        <li class="checklist-item">
          <label class="checklist-label" for="ec-step-${idx}">
            <input type="checkbox" id="ec-step-${idx}" class="checklist-checkbox" />
            <div class="checklist-content">
              <div class="checklist-step-text">${step.text}</div>
              <div class="source-row">
                ${T.results.sourcePrefix}
                <a href="${step.sourceUrl}" target="_blank" rel="noopener noreferrer">${step.sourceLabel}</a>
              </div>
            </div>
          </label>
        </li>
      `
      )
      .join("");

    actionsContainer.innerHTML = `
      <section class="result-card">
        <h2 class="result-card-title">${ec.whatToDoHeading}</h2>
        <ul class="checklist">${stepsHtml}</ul>
      </section>
    `;

    actionsContainer.addEventListener("change", (e) => {
      if (e.target.classList.contains("checklist-checkbox")) {
        const row = e.target.closest(".checklist-item");
        if (row) row.classList.toggle("is-done", e.target.checked);
      }
    });
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    errorEl.hidden = true;
    statusBox.hidden = true;
    breachesContainer.innerHTML = "";
    actionsContainer.innerHTML = "";

    const email = input.value.trim();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errorEl.textContent = ec.invalidEmailError;
      errorEl.hidden = false;
      return;
    }

    if (!consentChk.checked) {
      errorEl.textContent = ec.consentError;
      errorEl.hidden = false;
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = ec.checkingButton;

    try {
      const url = `https://api.xposedornot.com/v1/breach-analytics?email=${encodeURIComponent(email)}`;
      const res = await fetch(url);

      if (res.status === 429) {
        showStatus("status-failed", ec.verdicts.failedTitle, ec.verdicts.failedRateLimit);
        return;
      }

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const data = await res.json();
      const details =
        data &&
        data.ExposedBreaches &&
        Array.isArray(data.ExposedBreaches.breaches_details)
          ? data.ExposedBreaches.breaches_details
          : [];

      if (details.length === 0) {
        showStatus("status-not-found", ec.verdicts.notFoundTitle, ec.verdicts.notFoundMessage);
        return;
      }

      showStatus(
        "status-found",
        ec.verdicts.foundTitle.replace("{count}", String(details.length)),
        ec.verdicts.foundMessage
      );

      const cardsHtml = details
        .map((b) => {
          const name = b.breach || "Unknown breach";
          const date = b.xposed_date || "Date not listed";
          const rawData = b.xposed_data || "";
          const dataTypes = rawData ? rawData.split(";").join(", ") : "Not listed";
          const hasPasswords =
            rawData.toLowerCase().includes("password") ||
            (b.password_risk && b.password_risk !== "unknown" && b.password_risk !== "none");

          const pwNotice = hasPasswords
            ? `<span class="urgency-badge urgency-urgent">Passwords were exposed</span>`
            : `<span class="urgency-badge urgency-later">Passwords not listed</span>`;

          return `
            <section class="result-card">
              <h3 class="result-card-title" style="margin-bottom: 10px;">${name}</h3>
              <p style="margin: 0 0 6px;"><strong>Date:</strong> ${date}</p>
              <p style="margin: 0 0 10px;"><strong>Data exposed:</strong> ${dataTypes}</p>
              ${pwNotice}
            </section>
          `;
        })
        .join("");

      breachesContainer.innerHTML = cardsHtml;
      renderWhatToDo();
    } catch {
      showStatus("status-failed", ec.verdicts.failedTitle, ec.verdicts.failedNetwork);
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = ec.submitButton;
    }
  });
}

/**
 * Copies text to clipboard and briefly updates the button label.
 */
async function copyTextToClipboard(text, btn, copiedLabel, defaultLabel) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const tmp = document.createElement("textarea");
      tmp.value = text;
      tmp.style.position = "fixed";
      tmp.style.opacity = "0";
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand("copy");
      document.body.removeChild(tmp);
    }
    btn.textContent = copiedLabel;
    setTimeout(() => {
      btn.textContent = defaultLabel;
    }, 1500);
  } catch {
    btn.textContent = defaultLabel;
  }
}

/**
 * Sets up the "Are your calls being forwarded?" page.
 */
function initCallForwardingPage() {
  const opGrid = document.getElementById("cf-op-grid");
  const detailsContainer = document.getElementById("cf-details-container");
  const unknownSection = document.getElementById("cf-unknown-section");
  if (!opGrid || !detailsContainer || !unknownSection) return;

  const cf = T.callForwarding;
  document.getElementById("back-home-link").textContent = cf.backToHome;
  document.getElementById("cf-heading").textContent = cf.heading;
  document.getElementById("cf-helper").textContent = cf.helper;
  document.getElementById("cf-caller-warning").innerHTML = `
    <h2>${cf.callerWarningTitle}</h2>
    <p>${cf.callerWarningBody}</p>
  `;
  document.getElementById("cf-limit-note").textContent = cf.limitNote;
  document.getElementById("cf-op-heading").textContent = cf.operatorHeading;

  // Render unknown-number guidance
  const unknownHtml = cf.unknownSteps
    .map((s) => {
      const badge = s.needsChecking
        ? `<span class="needs-checking-badge">${T.results.needsCheckingLabel}</span>`
        : "";
      return `
        <li>
          <div>${s.text}</div>
          <div class="source-row">
            ${T.results.sourcePrefix}
            <a href="${s.sourceUrl}" target="_blank" rel="noopener noreferrer">${s.sourceLabel}</a>
            ${badge}
          </div>
        </li>
      `;
    })
    .join("");

  unknownSection.innerHTML = `
    <h2 id="cf-unknown-heading" class="result-card-title">${cf.unknownHeading}</h2>
    <ol class="risk-list">${unknownHtml}</ol>
    <a href="tel:1930" class="btn btn-danger" style="margin-top: 12px;">Tap to Call 1930 (Helpline)</a>
  `;

  function renderOperator(opId) {
    const op = cf.operators.find((o) => o.id === opId);
    if (!op) return;

    const checkHtml =
      op.checkCodes.length > 0
        ? op.checkCodes
            .map((c) => {
              const badge = c.needsChecking
                ? `<span class="needs-checking-badge">${T.results.needsCheckingLabel}</span>`
                : "";
              return `
                <div class="code-row">
                  <div class="code-info">
                    <span class="code-value">${c.code}</span>
                    <span>${c.desc}</span> ${badge}
                  </div>
                  <button type="button" class="copy-btn" data-copy="${c.code}">${cf.copyLabel}</button>
                </div>
              `;
            })
            .join("")
        : `<p style="margin: 0 0 12px;">${op.jioCheckNote}</p>`;

    const stopBadge = op.stopCode.needsChecking
      ? `<span class="needs-checking-badge">${T.results.needsCheckingLabel}</span>`
      : "";

    detailsContainer.innerHTML = `
      <section class="result-card clay-mint">
        <h2 class="result-card-title">${op.name} — How to check &amp; stop</h2>
        <h3 class="sub-heading">Check forwarding status (dial yourself)</h3>
        ${checkHtml}

        <h3 class="sub-heading">Stop all call forwarding</h3>
        <div class="code-row">
          <div class="code-info">
            <span class="code-value">${op.stopCode.code}</span>
            <span>${op.stopCode.desc}</span> ${stopBadge}
          </div>
          <button type="button" class="copy-btn" data-copy="${op.stopCode.code}">${cf.copyLabel}</button>
        </div>

        <h3 class="sub-heading">${cf.settingsTitle}</h3>
        <p style="margin: 0 0 10px;">${cf.settingsRoute}</p>

        <div class="source-row">
          ${T.results.sourcePrefix}
          <a href="${op.sourceUrl}" target="_blank" rel="noopener noreferrer">${op.sourceLabel}</a>
        </div>
      </section>
    `;

    detailsContainer.querySelectorAll(".copy-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        copyTextToClipboard(btn.dataset.copy, btn, cf.copiedLabel, cf.copyLabel);
      });
    });
  }

  cf.operators.forEach((op) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "choice-card";
    btn.setAttribute("aria-pressed", "false");
    btn.innerHTML = `
      <span class="choice-check" aria-hidden="true"></span>
      <span class="choice-text"><span>${op.name}</span></span>
    `;
    btn.addEventListener("click", () => {
      opGrid.querySelectorAll(".choice-card").forEach((card) => {
        card.setAttribute("aria-pressed", "false");
        card.querySelector(".choice-check").textContent = "";
      });
      btn.setAttribute("aria-pressed", "true");
      btn.querySelector(".choice-check").textContent = "✓";
      renderOperator(op.id);
    });
    opGrid.appendChild(btn);
  });
}

// Run shared + page-specific setup when the page loads
document.addEventListener("DOMContentLoaded", () => {
  initEmergencyBar();

  const page = document.body.dataset.page;
  if (page === "home") {
    initPanicMode();
    initHomePage();
  } else if (page === "results") {
    initResultsPage();
  } else if (page === "password-check") {
    initPasswordCheckPage();
  } else if (page === "link-check") {
    initLinkCheckPage();
  } else if (page === "evidence") {
    initEvidencePage();
  } else if (page === "spot-scam") {
    initSpotScamPage();
  } else if (page === "image-check") {
    initImageCheckPage();
  } else if (page === "email-check") {
    initEmailCheckPage();
  } else if (page === "call-forwarding") {
    initCallForwardingPage();
  }
});
