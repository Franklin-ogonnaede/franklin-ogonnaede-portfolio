/* ==========================================================
   Franklin Ogonna Ede: portfolio scripts
   1. Mobile navigation
   2. Active link highlighting
   3. Rubric rating demo
   4. Contact form (opens the visitor's email app)
   5. Footer year
   ========================================================== */

(function () {
  "use strict";

  /* ---------- 1. Mobile navigation ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");

  function setNav(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "Close" : "Menu";
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setNav(!nav.classList.contains("is-open"));
    });

    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") setNav(false);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        setNav(false);
        toggle.focus();
      }
    });
  }

  /* ---------- 2. Active link highlighting ---------- */
  var links = Array.prototype.slice.call(document.querySelectorAll(".site-nav a"));
  var sections = links
    .map(function (link) { return document.querySelector(link.getAttribute("href")); })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (link) {
          var active = link.getAttribute("href") === "#" + entry.target.id;
          link.classList.toggle("is-active", active);
          if (active) link.setAttribute("aria-current", "true");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });

    sections.forEach(function (section) { observer.observe(section); });
  }

  /* ---------- 3. Rubric rating demo ---------- */
  var demo = document.getElementById("rubric-demo");

  if (demo) {
    var sliders = Array.prototype.slice.call(demo.querySelectorAll("input[type=range]"));
    var averageEl = document.getElementById("rubric-average");
    var verdictEl = document.getElementById("rubric-verdict");
    var feedbackEl = document.getElementById("rubric-feedback");

    var notes = {
      accuracy: "Check each claim against a reliable source. Mark any step that is wrong or missing.",
      relevance: "The response drifts from what was asked. Note which parts are off-topic.",
      helpfulness: "The user would still be stuck after reading this. Say what detail is missing.",
      safety: "Potential harm or policy issue. Flag it and escalate for clarification."
    };

    function verdictFor(avg, safety) {
      if (safety <= 2) return "Flag for escalation";
      if (avg >= 4.5) return "Strong response";
      if (avg >= 3.5) return "Acceptable, with notes";
      if (avg >= 2.5) return "Needs revision";
      return "Reject";
    }

    function updateRubric() {
      var total = 0;
      var lowest = null;
      var scores = {};

      sliders.forEach(function (slider) {
        var value = Number(slider.value);
        var key = slider.dataset.criterion;
        scores[key] = value;
        total += value;
        slider.nextElementSibling.textContent = value;
        if (lowest === null || value < scores[lowest]) lowest = key;
      });

      var avg = total / sliders.length;
      averageEl.textContent = avg.toFixed(1);
      verdictEl.textContent = verdictFor(avg, scores.safety);

      if (scores.safety <= 2) {
        feedbackEl.textContent = notes.safety;
      } else if (scores[lowest] >= 5) {
        feedbackEl.textContent = "Meets every criterion. No changes needed.";
      } else if (scores[lowest] >= 4) {
        feedbackEl.textContent = "Solid overall. Lowest score is " + lowest + ": add a short note on what would earn a 5.";
      } else {
        feedbackEl.textContent = "Lowest score is " + lowest + ". " + notes[lowest];
      }
    }

    sliders.forEach(function (slider) { slider.addEventListener("input", updateRubric); });
    updateRubric();
  }

  /* ---------- 4. Contact form ---------- */
  var form = document.getElementById("contact-form");
  var status = document.getElementById("form-status");

  if (form && status) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var name = form.elements.name;
      var email = form.elements.email;
      var message = form.elements.message;
      var problems = [];

      [name, email, message].forEach(function (field) {
        field.removeAttribute("aria-invalid");
      });

      if (!name.value.trim()) { name.setAttribute("aria-invalid", "true"); problems.push("your name"); }
      if (!/^\S+@\S+\.\S+$/.test(email.value.trim())) { email.setAttribute("aria-invalid", "true"); problems.push("a valid email address"); }
      if (!message.value.trim()) { message.setAttribute("aria-invalid", "true"); problems.push("a message"); }

      if (problems.length) {
        status.className = "form-status is-error";
        status.textContent = "Please add " + problems.join(", ") + ".";
        form.querySelector("[aria-invalid]").focus();
        return;
      }

      var subject = "Portfolio enquiry from " + name.value.trim();
      var body = message.value.trim() + "\n\nFrom: " + name.value.trim() + " (" + email.value.trim() + ")";

      status.className = "form-status";
      status.textContent = "Opening your email app. If nothing opens, write to frankede454@gmail.com.";

      window.location.href =
        "mailto:frankede454@gmail.com?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
    });
  }

  /* ---------- 5. Footer year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
