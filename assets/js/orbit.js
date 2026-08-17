/* ==========================================================================
   FORASCOM - TECHNOLOGIES ORBIT RENDERER & SYNC ENGINE
   ========================================================================== */

const techOrbitItems = [
  {
    id: "web-dev",
    name: "Full-Stack Custom Code",
    category: "Web Development",
    desc: "تطبيقات مواقع ويب مخصصة وأنظمة سحابية سريعة باستعمال أحدث الأطر البرمجية وقواعد البيانات المباشرة.",
    icon: `<svg class="w-6 h-6 text-blue-600 mb-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>`,
    bigIcon: `<svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>`,
    tags: ["React.js", "TypeScript", "Node.js / FastAPI", "PostgreSQL", "Tailwind CSS"]
  },
  {
    id: "wordpress",
    name: "WordPress & CMS",
    category: "Web Development",
    desc: "حلول سريعة وعالية الأداء للمواقع التعريفية والمتاجر الإلكترونية مع تخصيص كودي خالي من الإضافات الثقيلة.",
    icon: `<svg class="w-6 h-6 text-cyan-600 mb-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/></svg>`,
    bigIcon: `<svg class="w-8 h-8 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/></svg>`,
    tags: ["Elementor Pro", "WooCommerce", "Fast Custom Theme", "SEO Optimization"]
  },
  {
    id: "ai-rag",
    name: "RAG AI Chatbot",
    category: "AI Chatbots & RAG",
    desc: "شات بوت ذكي مخصص للشركات يعتمد على تقنية RAG لاستخراج وإجابة الاستفسارات من مستندات وبيانات العميل مباشرة.",
    icon: `<svg class="w-6 h-6 text-teal-600 mb-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/></svg>`,
    bigIcon: `<svg class="w-8 h-8 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/></svg>`,
    tags: ["OpenAI GPT-4", "Vector Database", "RAG Pipeline", "PDF / Doc Search"]
  },
  {
    id: "n8n-automation",
    name: "n8n Automation",
    category: "Workflow Automation",
    desc: "أتمتة وتكامل سير العمل بين تطبيقات الشركة المختلفة وسحب وإرسال البيانات تلقائياً عبر منصة n8n.",
    icon: `<svg class="w-6 h-6 text-pink-600 mb-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>`,
    bigIcon: `<svg class="w-8 h-8 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>`,
    tags: ["n8n Workflows", "Webhooks", "API Integration", "Automated Notifications"]
  },
  {
    id: "power-platform",
    name: "Power Platform",
    category: "Microsoft Automation",
    desc: "أتمتة العمليات الإدارية والدورة المستندية المؤسسية بـ Power Automate و Power Apps وتأكيد الطلبات على Teams.",
    icon: `<svg class="w-6 h-6 text-amber-600 mb-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>`,
    bigIcon: `<svg class="w-8 h-8 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>`,
    tags: ["Power Automate", "Power Apps", "Microsoft Teams API", "SharePoint"]
  },
  {
    id: "cloud-apis",
    name: "Cloud & APIs",
    category: "Infrastructure",
    desc: "ربط واجهات البرمجة المتقدمة RESTful APIs وسيرفرات السحابة وتكامل الأنظمة لضمان سرعة الاستجابة.",
    icon: `<svg class="w-6 h-6 text-indigo-600 mb-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg>`,
    bigIcon: `<svg class="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg>`,
    tags: ["FastAPI", "PostgreSQL", "Docker", "AWS / Cloudflare"]
  }
];

let activeTechIndex = 0;
let autoCycleTimer = null;

function renderOrbitTechnologies() {
  const container = document.getElementById("orbit-container");
  if (!container) return;

  const existingPivots = container.querySelectorAll(".orbit-pivot");
  existingPivots.forEach(pivot => pivot.remove());

  const size = container.offsetWidth || 500;
  const radius = size * 0.48;
  const count = techOrbitItems.length;
  const duration = 35;

  techOrbitItems.forEach((tech, index) => {
    const startAngle = (index / count) * 360;

    const pivot = document.createElement("div");
    pivot.className = "orbit-pivot";
    pivot.style.animationDuration = `${duration}s`;
    pivot.style.animationDelay = `-${(startAngle / 360) * duration}s`;

    const node = document.createElement("div");
    node.className = `orbit-node ${index === 0 ? 'active-node' : ''}`;
    node.setAttribute("data-tech-id", tech.id);
    node.style.marginLeft = `${radius}px`;
    node.style.animationDuration = `${duration}s`;
    node.style.animationDelay = `-${(startAngle / 360) * duration}s`;

    node.innerHTML = `
      ${tech.icon}
      <span class="font-bold text-[10px] sm:text-[11px] text-navy text-center line-clamp-1 leading-tight">${tech.name}</span>
    `;

    // Click & hover handlers
    node.addEventListener("mouseenter", () => {
      selectTechByIndex(index);
    });

    node.addEventListener("click", () => {
      selectTechByIndex(index);
    });

    pivot.appendChild(node);
    container.appendChild(pivot);
  });

  selectTechByIndex(0);
  startAutoCycle();
}

function selectTechByIndex(index) {
  activeTechIndex = index;
  const tech = techOrbitItems[index];
  if (!tech) return;

  // Highlight active orbit node
  const allNodes = document.querySelectorAll(".orbit-node");
  allNodes.forEach((n, idx) => {
    if (idx === index) {
      n.classList.add("active-node");
    } else {
      n.classList.remove("active-node");
    }
  });

  // Update Left Details Card
  const detailCard = document.getElementById("tech-details-card");
  if (detailCard) {
    detailCard.style.opacity = "0";
    detailCard.style.transform = "translateY(6px)";

    setTimeout(() => {
      const detailIconContainer = document.getElementById("tech-detail-icon");
      const detailTitle = document.getElementById("tech-detail-title");
      const detailDesc = document.getElementById("tech-detail-desc");
      const detailCategory = document.getElementById("tech-detail-category");
      const detailTags = document.getElementById("tech-detail-tags");

      if (detailIconContainer) detailIconContainer.innerHTML = tech.bigIcon;
      if (detailTitle) detailTitle.textContent = tech.name;
      if (detailDesc) detailDesc.textContent = tech.desc;
      if (detailCategory) detailCategory.textContent = tech.category;

      if (detailTags) {
        detailTags.innerHTML = tech.tags
          .map(tag => `<span class="bg-cyan-50 text-cyan-800 text-xs font-bold px-3 py-1 rounded-lg border border-cyan-200">${tag}</span>`)
          .join("");
      }

      detailCard.style.opacity = "1";
      detailCard.style.transform = "translateY(0)";
    }, 150);
  }
}

function startAutoCycle() {
  if (autoCycleTimer) clearInterval(autoCycleTimer);
  autoCycleTimer = setInterval(() => {
    const nextIndex = (activeTechIndex + 1) % techOrbitItems.length;
    selectTechByIndex(nextIndex);
  }, 4000);
}

document.addEventListener("DOMContentLoaded", () => {
  renderOrbitTechnologies();
});
