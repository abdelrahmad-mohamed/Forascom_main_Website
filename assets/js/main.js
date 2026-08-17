/* ==========================================================================
   FORASCOM - MAIN APPLICATION LOGIC, WIZARD & SCROLL REVEAL
   ========================================================================== */

// Solution Estimator Logic
const estimatorStepsData = {
  serviceType: null,
  projectScale: null,
  timeline: null
};

function initSolutionEstimator() {
  const serviceOptions = document.querySelectorAll(".estimator-service-opt");
  const scaleOptions = document.querySelectorAll(".estimator-scale-opt");
  const step1Btn = document.getElementById("estimator-step1-next");
  const step2Btn = document.getElementById("estimator-step2-next");
  const resetBtn = document.getElementById("estimator-reset");

  serviceOptions.forEach(opt => {
    opt.addEventListener("click", () => {
      serviceOptions.forEach(o => o.classList.remove("border-cyan-500", "bg-cyan-50/50", "ring-2", "ring-cyan-400"));
      opt.classList.add("border-cyan-500", "bg-cyan-50/50", "ring-2", "ring-cyan-400");
      estimatorStepsData.serviceType = opt.getAttribute("data-val");
      if (step1Btn) step1Btn.disabled = false;
    });
  });

  scaleOptions.forEach(opt => {
    opt.addEventListener("click", () => {
      scaleOptions.forEach(o => o.classList.remove("border-cyan-500", "bg-cyan-50/50", "ring-2", "ring-cyan-400"));
      opt.classList.add("border-cyan-500", "bg-cyan-50/50", "ring-2", "ring-cyan-400");
      estimatorStepsData.projectScale = opt.getAttribute("data-val");
      if (step2Btn) step2Btn.disabled = false;
    });
  });

  if (step1Btn) {
    step1Btn.addEventListener("click", () => {
      document.getElementById("estimator-step-1").classList.add("hidden");
      document.getElementById("estimator-step-2").classList.remove("hidden");
    });
  }

  if (step2Btn) {
    step2Btn.addEventListener("click", () => {
      calculateAndShowEstimate();
      document.getElementById("estimator-step-2").classList.add("hidden");
      document.getElementById("estimator-step-result").classList.remove("hidden");
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      estimatorStepsData.serviceType = null;
      estimatorStepsData.projectScale = null;
      document.getElementById("estimator-step-result").classList.add("hidden");
      document.getElementById("estimator-step-1").classList.remove("hidden");
      serviceOptions.forEach(o => o.classList.remove("border-cyan-500", "bg-cyan-50/50", "ring-2", "ring-cyan-400"));
      scaleOptions.forEach(o => o.classList.remove("border-cyan-500", "bg-cyan-50/50", "ring-2", "ring-cyan-400"));
      if (step1Btn) step1Btn.disabled = true;
      if (step2Btn) step2Btn.disabled = true;
    });
  }
}

function calculateAndShowEstimate() {
  const resultTitle = document.getElementById("estimate-rec-title");
  const resultDesc = document.getElementById("estimate-rec-desc");
  const resultTime = document.getElementById("estimate-rec-time");
  const resultStack = document.getElementById("estimate-rec-stack");

  let title = "تطوير موقع/تطبيق ويب (Web Development - Custom / WordPress)";
  let desc = "بناء نظام سحابي موسع بقواعد بيانات مخصصة أو موقع WordPress فائق الأداء لخدمة أهداف نشاطك.";
  let time = "2 - 4 أسابيع";
  let stack = ["React.js", "Node.js / WordPress", "PostgreSQL / WooCommerce", "Tailwind CSS"];

  if (estimatorStepsData.serviceType === "ai") {
    title = "منظومة ذكاء اصطناعي وأتمتة (AI & Intelligent Automation)";
    desc = "بناء نماذج لغوية مخصصة، معالجة مستندات، أو رؤية حاسوبية مع دمج خوادم سريعة الاستجابة.";
    time = "2 - 4 أسابيع";
    stack = ["OpenAI API", "Python / PyTorch", "LangChain", "Vector Database"];
  } else if (estimatorStepsData.serviceType === "powerplatform") {
    title = "أتمتة الأعمال وبوابات المهام (Power Platform & Low-Code)";
    desc = "تصميم سير عمل Power Automate وتطبيقات Power Apps لربط وتسهيل الموافقات الإدارية.";
    time = "1 - 2 أسابيع";
    stack = ["Power Automate", "Power Apps", "Dataverse / SharePoint", "Microsoft Teams API"];
  }

  if (estimatorStepsData.projectScale === "enterprise") {
    time = "5 - 8 أسابيع";
  }

  if (resultTitle) resultTitle.textContent = title;
  if (resultDesc) resultDesc.textContent = desc;
  if (resultTime) resultTime.textContent = time;
  if (resultStack) {
    resultStack.innerHTML = stack.map(s => `<span class="bg-cyan-100 text-cyan-800 text-xs font-bold px-3 py-1 rounded-md">${s}</span>`).join('');
  }
}

function initMobileMenu() {
  const toggleBtn = document.getElementById("mobile-menu-btn");
  const menuContainer = document.getElementById("mobile-menu-container");

  if (toggleBtn && menuContainer) {
    toggleBtn.addEventListener("click", () => {
      menuContainer.classList.toggle("hidden");
    });
  }
}

function initContactForm() {
  const form = document.getElementById("lead-contact-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("contact-name")?.value || "";
      const phone = document.getElementById("contact-phone")?.value || "";
      const service = document.getElementById("contact-service")?.value || "";
      const message = document.getElementById("contact-msg")?.value || "";

      const whatsappText = `أهلاً فريق Forascom 👋%0Aأنا: ${encodeURIComponent(name)}%0Aالخدمة المطلوبة: ${encodeURIComponent(service)}%0Aالهاتف: ${encodeURIComponent(phone)}%0Aتفاصيل المشروع: ${encodeURIComponent(message)}`;
      
      window.open(`https://wa.me/201090000000?text=${whatsappText}`, "_blank");
    });
  }
}

function toggleHeroVideoPlay() {
  const video = document.getElementById("hero-tech-video");
  if (video) {
    if (video.paused) {
      video.play();
    } else {
      video.pause();
    }
  }
}

function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal-on-scroll");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  }, { threshold: 0.15 });

  elements.forEach(el => observer.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  initSolutionEstimator();
  initMobileMenu();
  initContactForm();
  initScrollReveal();
});
