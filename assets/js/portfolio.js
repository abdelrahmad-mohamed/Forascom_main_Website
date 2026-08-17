/* ==========================================================================
   FORASCOM - PORTFOLIO & CASE STUDIES MODULE (FOCUSED TARGET STACK)
   1. Web Development (Custom Code or WordPress)
   2. AI & RAG Chatbots (Document Search & AI Assistants)
   3. Process Automation (n8n & Power Platform)
   ========================================================================== */

const projectsData = [
  {
    id: "ai-document-rag-chatbot",
    title: "شات بوت RAG ذكي لاستخراج واستعلام العقود والمستندات",
    category: "ai",
    categoryName: "AI & RAG Chatbots",
    summary: "نظام شات بوت تفاعلي يستند إلى تقنية RAG وقواعد بيانات Vector لقراءة وفهم مستندات وعقود الشركات وتوفير إجابات موثقة.",
    problem: "استغراق الفريق القانوني والمالي ساعات طويلة يومياً للبحث والتأكد من شروط وبنود مئات العقود والمستندات الورقية.",
    solution: "قمنا بإنشاء RAG AI Chatbot مدعوم بـ OpenAI GPT-4 وقاعدة بيانات Vector لتمكين الموظفين من التحدث المباشر مع مستنداتهم واستخراج المعلومات فوراً.",
    role: "RAG Pipeline Setup, Vector Database Architecture, Chat Interface & Integration",
    metrics: "تسريع استخراج بنود العقود بنسبة 90% والإجابة المباشرة في أقل من ثانيتين",
    techStack: ["OpenAI GPT-4", "LangChain", "Vector Database", "Python FastAPI", "React Chat UI"],
    location: "الرياض، المملكة العربية السعودية",
    accentBg: "from-teal-600 to-emerald-500"
  },
  {
    id: "b2b-saas-platform",
    title: "منصة إدارية متكاملة لإدارة التوريد والمخازن",
    category: "webdev",
    categoryName: "Web Development",
    summary: "لوحة تحكم وتطبيق سحابي موسع بـ Custom Code مخصص لإدارة المبيعات والتوريد ومتابعة مخزون الشركات.",
    problem: "تشتت بيانات المخازن والمبيعات بين ملفات اكسل متباينة مما تسبب في أخطاء المحاسبة وتأخر توريد الطلبيات.",
    solution: "بناء نظام سحابي مخصص ذو سرعة فائقة مع لوحة تحليلات تفاعلية مباشرة لإدارة المخزون والمبيعات لحظياً.",
    role: "Full-Stack System Architecture, Database Design, REST APIs, Frontend Dashboard",
    metrics: "معالجة أكثر من 50,000 عملية شهرياً وزيادة دقة المخزون إلى 99.8%",
    techStack: ["React.js", "Node.js", "PostgreSQL", "Tailwind CSS", "Docker"],
    location: "القاهرة، مصر",
    accentBg: "from-navy to-blue-600"
  },
  {
    id: "luxury-ecommerce-cms",
    title: "موقع متجر ومجلة تجارية رفيعة المستوى",
    category: "webdev",
    categoryName: "Web Development (WordPress)",
    summary: "متجر إلكتروني وموقع تعريفي مبني على WordPress مخصص بالكامل ومُحسّن لمحركات البحث لسرعة تصفح استثنائية.",
    problem: "بطء الموقع القديم وتراجع نسبة المبيعات بسبب تعقيد تجربة الشراء وكثرة الإضافات البرمجية الثقيلة.",
    solution: "إعادة بناء الموقع بتصاميم ثيم خفيف ومخصص خالي من الإضافات الثقيلة، مع ربط WooCommerce وبوابة دفع مباشرة.",
    role: "Custom WordPress Theme, WooCommerce Optimization, Payment Integration",
    metrics: "وصول السرعة إلى 98/100 على Google PageSpeed وزيادة المبيعات بنسبة 38%",
    techStack: ["WordPress Custom Code", "WooCommerce", "PHP", "Elementor Pro"],
    location: "دبي، الإمارات العربية المتحدة",
    accentBg: "from-cyan-600 to-blue-600"
  },
  {
    id: "n8n-workflow-integration",
    title: "أتمتة وتكامل المبيعات وإشعارات العملاء بـ n8n",
    category: "automation",
    categoryName: "Process Automation (n8n)",
    summary: "سير عمل أتمتة كامل يربط طلبات الموقع بنظام إدارة علاقات العملاء (CRM) والواتساب تلقائياً عبر n8n.",
    problem: "تأخر فريق المبيعات في التواصل مع العملاء المحتملين بسبب النقل اليدوي لبيانات الطلبات من الموقع للـ CRM.",
    solution: "تصميم سيناريو أتمتة على n8n يستقبل Webhooks الموقع فوراً، يحدث بيانات الـ CRM، ويرسل إشعاراً لفريق المبيعات على الواتساب و Slack.",
    role: "n8n Workflow Setup, Webhook Integration, CRM & WhatsApp API Integration",
    metrics: "تخفيض زمن الاستجابة للعملاء من 4 ساعات إلى أقل من 30 ثانية",
    techStack: ["n8n Workflows", "Webhooks", "REST APIs", "WhatsApp Business API", "Slack"],
    location: "جدة، المملكة العربية السعودية",
    accentBg: "from-pink-600 to-purple-700"
  },
  {
    id: "power-automate-workflow",
    title: "أتمتة الموافقات والدورة المستندية بـ Power Automate",
    category: "automation",
    categoryName: "Process Automation (Power Platform)",
    summary: "نظام أتمتة دورة الموافقات المالية والإدارية عبر Power Automate و Power Apps وتكامل Teams.",
    problem: "بطء إجراءات الدورة المستندية والموافقات المالية بين الأقسام بسبب اعتمادها على الإيميلات والورقيات.",
    solution: "تطوير تطبيق Power Apps مع سير عمل Power Automate ينقل طلبات Approval تلقائياً للمسؤول على Teams والإيميل.",
    role: "Power Apps Portal, Power Automate Design, Microsoft Teams Integration",
    metrics: "اختصار زمن الدورة المستندية من 3 أيام إلى 15 دقيقة فقط",
    techStack: ["Power Automate", "Power Apps", "Microsoft Teams API", "SharePoint"],
    location: "الكويت",
    accentBg: "from-amber-500 to-orange-600"
  },
  {
    id: "power-apps-dashboard",
    title: "بوابة الموظفين والتقارير التفاعلية بـ Power Apps",
    category: "automation",
    categoryName: "Process Automation (Power Platform)",
    summary: "بوابة موحدة لإدارة طلبات الموظفين والتقارير التفاعلية باستخدام Power Apps و Dataverse.",
    problem: "تكرار إدخال البيانات يدوياً في أنظمة متعددة مما كان يتسبب في تأخر التقارير الأسبوعية للإدارة.",
    solution: "تجميع كافة النماذج في تطبيق Power Apps موحد وتصدير التقارير التفاعلية تلقائياً بدقة 100%.",
    role: "Power Platform Architecture, Dataverse Model, Automated Dashboards",
    metrics: "توفير 20 ساعة عمل أسبوعياً لكل قسم وزيادة دقة البيانات إلى 100%",
    techStack: ["Power Apps", "Power Automate", "Dataverse", "Power BI"],
    location: "الرياض، المملكة العربية السعودية",
    accentBg: "from-blue-700 to-indigo-800"
  }
];

function renderPortfolioGrid(filter = "all") {
  const container = document.getElementById("projects-grid");
  if (!container) return;

  const filteredProjects = filter === "all" 
    ? projectsData 
    : projectsData.filter(p => p.category === filter);

  const isFirstRender = !container.dataset.rendered;

  container.innerHTML = filteredProjects.map((project, idx) => {
    const animClass = isFirstRender ? "reveal-on-scroll" : "card-enter";
    const animAttr = isFirstRender ? "" : ` style="animation-delay:${idx * 90}ms;"`;

    return `
    <div class="project-card ${animClass} bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm flex flex-col justify-between" data-category="${project.category}"${animAttr}>
      <div>
        <div class="h-48 bg-gradient-to-r ${project.accentBg} p-6 flex flex-col justify-between relative overflow-hidden">
          <div class="absolute -left-10 -bottom-10 w-36 h-36 bg-white/10 rounded-full blur-2xl"></div>
          <span class="inline-block bg-white/90 backdrop-blur text-navy font-bold text-xs px-3 py-1 rounded-full self-start shadow-sm">
            ${project.categoryName}
          </span>
          <div class="text-white text-xs flex items-center gap-1 font-medium">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
            ${project.location}
          </div>
          <div class="project-overlay">
            <span class="bg-white text-navy text-sm font-black px-5 py-2.5 rounded-full shadow-xl">عرض دراسة الحالة ←</span>
          </div>
        </div>
        
        <div class="p-6">
          <h3 class="font-black text-navy text-xl mb-2 leading-snug">${project.title}</h3>
          <p class="text-muted text-sm leading-relaxed mb-4">${project.summary}</p>

          <div class="flex flex-wrap gap-1.5 mb-4">
            ${project.techStack.map(t => `<span class="bg-slate-100 text-slate-700 text-[11px] font-semibold px-2.5 py-0.5 rounded-md">${t}</span>`).join('')}
          </div>
        </div>
      </div>

      <div class="px-6 pb-6 pt-0 border-t border-slate-100 mt-2">
        <div class="pt-4 flex items-center justify-between">
          <span class="text-xs font-bold text-cyan-600 bg-cyan-50 px-2.5 py-1 rounded-md">
            ${project.metrics.split(' ')[0]} ${project.metrics.split(' ')[1] || ''}
          </span>
          <button onclick="openProjectModal('${project.id}')" class="text-navy font-bold text-sm hover:text-cyan-600 transition-colors flex items-center gap-1">
            التفاصيل
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
          </button>
        </div>
      </div>
    </div>
  `;
  }).join('');

  container.dataset.rendered = "1";

  // Observe any freshly injected reveal elements (initial render).
  if (window.forascomRevealScan) window.forascomRevealScan();
}

function initPortfolioTabs() {
  const tabs = document.querySelectorAll(".filter-tab");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => {
        t.classList.remove("bg-navy", "text-white", "shadow-md");
        t.classList.add("bg-white", "text-slate-600", "border-slate-200");
      });
      tab.classList.remove("bg-white", "text-slate-600", "border-slate-200");
      tab.classList.add("bg-navy", "text-white", "shadow-md");

      const filter = tab.getAttribute("data-filter");
      renderPortfolioGrid(filter);
    });
  });
}

function openProjectModal(projectId, updateHash = true) {
  const project = projectsData.find(p => p.id === projectId);
  if (!project) return;

  const modal = document.getElementById("project-modal");
  const modalContent = document.getElementById("modal-content-container");

  if (!modal || !modalContent) return;

  if (updateHash) {
    history.pushState(null, null, `#project-${project.id}`);
  }

  const shareableUrl = `${window.location.origin}${window.location.pathname}#project-${project.id}`;

  modalContent.innerHTML = `
    <div class="p-8">
      <div class="flex items-center justify-between mb-4">
        <span class="bg-cyan-100 text-cyan-800 text-xs font-bold px-3 py-1 rounded-full">${project.categoryName}</span>
        <button onclick="closeProjectModal()" class="text-slate-400 hover:text-slate-600 p-1">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
      </div>

      <h2 class="text-2xl sm:text-3xl font-black text-navy mb-4">${project.title}</h2>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div class="bg-red-50/70 p-4 rounded-xl border border-red-100">
          <h4 class="font-bold text-red-900 text-sm mb-1 flex items-center gap-1.5">
            <svg class="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            التحدي والمشكلة:
          </h4>
          <p class="text-slate-700 text-sm leading-relaxed">${project.problem}</p>
        </div>

        <div class="bg-emerald-50/70 p-4 rounded-xl border border-emerald-100">
          <h4 class="font-bold text-emerald-900 text-sm mb-1 flex items-center gap-1.5">
            <svg class="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            حل Forascom الهندسي:
          </h4>
          <p class="text-slate-700 text-sm leading-relaxed">${project.solution}</p>
        </div>
      </div>

      <div class="bg-slate-50 p-4 rounded-xl mb-6">
        <h4 class="font-bold text-navy text-sm mb-1">دور فريق Forascom:</h4>
        <p class="text-slate-600 text-sm">${project.role}</p>
      </div>

      <div class="bg-cyan-50 p-4 rounded-xl border border-cyan-200 mb-6">
        <h4 class="font-bold text-cyan-900 text-sm mb-1">النتيجة والأثر المباشر:</h4>
        <p class="text-cyan-800 text-sm font-semibold">${project.metrics}</p>
      </div>

      <div class="mb-6">
        <h4 class="font-bold text-navy text-sm mb-2">التقنيات المستخدمة:</h4>
        <div class="flex flex-wrap gap-2">
          ${project.techStack.map(t => `<span class="bg-navy text-white text-xs font-semibold px-3 py-1 rounded-lg">${t}</span>`).join('')}
        </div>
      </div>

      <div class="pt-4 border-t border-slate-100 flex items-center justify-between">
        <button onclick="copyProjectLink('${shareableUrl}')" class="text-xs font-bold text-slate-600 hover:text-cyan border border-slate-200 bg-slate-50 px-4 py-2 rounded-xl flex items-center gap-1.5 transition-all">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
          <span id="copy-btn-text">نسخ رابط المشروع المباشر 🔗</span>
        </button>
        <a href="#contact" onclick="closeProjectModal()" class="btn-cyan text-xs font-bold px-5 py-2.5 rounded-xl">اطلب مشروعاً مشابهاً ←</a>
      </div>
    </div>
  `;

  modal.classList.remove("hidden");
  modal.classList.add("flex");
  modal.classList.remove("modal-open");
  void modal.offsetWidth; // restart entrance animation
  modal.classList.add("modal-open");

  const contentBox = document.getElementById("modal-content-container");
  if (contentBox) {
    contentBox.classList.remove("modal-panel");
    void contentBox.offsetWidth;
    contentBox.classList.add("modal-panel");
  }
}

function closeProjectModal() {
  const modal = document.getElementById("project-modal");
  if (modal) {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    if (window.location.hash.startsWith("#project-")) {
      history.pushState(null, null, "#portfolio");
    }
  }
}

function copyProjectLink(url) {
  navigator.clipboard.writeText(url).then(() => {
    const textSpan = document.getElementById("copy-btn-text");
    if (textSpan) {
      textSpan.textContent = "تم نسخ الرابط بنجاح! 📋";
      setTimeout(() => {
        textSpan.textContent = "نسخ رابط المشروع المباشر 🔗";
      }, 2500);
    }
  });
}

function checkDeepLinkOnLoad() {
  const hash = window.location.hash;
  if (hash && hash.startsWith("#project-")) {
    const projectId = hash.replace("#project-", "");
    setTimeout(() => {
      const portfolioSection = document.getElementById("portfolio");
      if (portfolioSection) {
        portfolioSection.scrollIntoView({ behavior: "smooth" });
      }
      openProjectModal(projectId, false);
    }, 400);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderPortfolioGrid();
  initPortfolioTabs();
  checkDeepLinkOnLoad();
});

window.addEventListener("hashchange", checkDeepLinkOnLoad);
