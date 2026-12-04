import "./style.css";
import { profile, projects, notes } from "./content.js";

const arrow =
  '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const flower =
  '<svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M32 9v46M9 32h46M16 16l32 32M16 48l32-32" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg>';
const escape = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (character) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        character
      ],
  );

const visuals = {
  moments: `<div class="moments-scene"><div class="sun"></div><div class="hill hill-back"></div><div class="hill hill-front"></div><div class="moments-window"><div class="mini-browser"><i></i><i></i><i></i><span>moments / 片刻</span></div><div class="moments-body"><div class="mini-kicker">A LITTLE EVERYDAY</div><div class="moments-title">生活的美好，<br>藏在片刻里。</div><div class="mini-line"></div><div class="mini-line short"></div><div class="mini-button">留住这一刻 <span>↗</span></div><div class="landscape"><div class="landscape-sun"></div><div class="landscape-hill"></div></div></div></div><div class="floating-label">small moments, big feelings.</div></div>`,
  aura: `<div class="aura-scene"><div class="aura-orbit"></div><div class="aura-window"><div class="aura-sidebar"><b>◒</b><i></i><i></i><i></i><span>+</span></div><div class="aura-body"><div class="aura-heading">我的灵感空间 <span>↗</span></div><p>Good things start with an idea.</p><div class="aura-tags"><span>全部灵感</span><span>设计</span><span>生活</span></div><div class="aura-cards"><div class="aura-card pale"><span>✳</span><b>Stay curious.</b><small>保持好奇，继续探索。</small></div><div class="aura-card lavender"><div class="aura-sculpture"></div><small>形状的另一种可能</small></div><div class="aura-card cream"><small>一条新的想法</small><div class="mini-line"></div><div class="mini-line short"></div></div></div></div></div><span class="aura-caption">A home for your ideas.</span></div>`,
  pixels: `<div class="pixels-scene"><div class="pixel-grid"><div class="pixel p1"></div><div class="pixel p2">✳</div><div class="pixel p3"></div><div class="pixel p4"></div><div class="pixel p5"></div><div class="pixel p6"></div><div class="pixel p7"></div><div class="pixel p8">↗</div><div class="pixel p9"></div></div><span class="pixels-caption">PLAY. EXPLORE. REPEAT.</span></div>`,
};

document.querySelector("#app").innerHTML = `
  <header class="site-header">
    <a class="brand" href="#home" aria-label="返回首页"><span class="brand-icon">${flower}</span>${escape(profile.monogram)}<span class="brand-dot"></span></a>
    <button class="menu-toggle" aria-expanded="false" aria-controls="navigation" aria-label="打开导航"><span></span><span></span></button>
    <nav class="navigation" id="navigation" aria-label="主导航"><a class="nav-link active" href="#home">首页</a><a class="nav-link" href="#work">作品</a><a class="nav-link" href="#about">关于</a><a class="nav-link" href="#notes">随笔</a></nav>
    <a class="header-contact" href="#contact">打个招呼 ${arrow}</a>
  </header>

  <main id="main">
    <section class="hero container" id="home" aria-labelledby="hero-title">
      <div class="hero-copy"><div class="eyebrow"><span class="status-dot"></span> 保持好奇，持续创造 <span class="eyebrow-line"></span></div>
        <p class="hello">你好，我是 <span>${escape(profile.name)}</span><span class="wave" aria-hidden="true">✳</span></p>
        <h1 id="hero-title">把好奇心，<br>变成<span class="title-accent">好作品<svg viewBox="0 0 340 22" aria-hidden="true"><path d="M3 15c91-14 228-14 333-7M25 21C134 8 244 7 310 14" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg></span>。</h1>
        <p class="hero-description">${escape(profile.intro)}</p>
        <div class="hero-actions"><a class="button button-dark" href="#work">看看我的作品 <span>↘</span></a><a class="text-link" href="#about">更多关于我 ${arrow}</a></div>
        <div class="hero-footnote"><span class="tiny-spark">✧</span> 想法在生长，故事在继续。</div>
      </div>
      <div class="hero-art" role="img" aria-label="由青柠色和深绿色花瓣组成的抽象植物插画，象征好奇心与创造力">
        <div class="art-grid"></div><div class="art-topline"><span>THE CURIOUS MIND</span><span>NO. 001 ↗</span></div>
        <div class="art-orbit orbit-one"></div><div class="art-orbit orbit-two"></div>
        <div class="sculpture"><div class="sculpture-petal petal-one"></div><div class="sculpture-petal petal-two"></div><div class="sculpture-petal petal-three"></div><div class="sculpture-petal petal-four"></div><div class="sculpture-center"></div></div>
        <span class="art-spark spark-one">✧</span><span class="art-spark spark-two">✦</span><div class="art-label"><span class="label-dot"></span> 让灵感，自由生长。</div><div class="art-bottomline"><span>IDEAS INTO SOMETHING REAL.</span><span>© ${new Date().getFullYear()}</span></div>
      </div>
      <a class="scroll-cue" href="#work"><span>向下探索</span> <span>↓</span></a>
    </section>

    <div class="interest-strip" aria-label="兴趣方向"><div class="container interest-inner"><span>DESIGN WITH INTENTION.</span><i>✳</i><span>BUILD WITH CURIOSITY.</span><i>✳</i><span>KEEP ON EXPLORING.</span><i>✳</i><span>让想法发生。</span></div></div>

    <section class="work-section container section-space" id="work" aria-labelledby="work-title"><div class="section-heading"><div><div class="section-label">01 / SELECTED WORK</div><h2 id="work-title">一些动手的<span class="serif-word">痕迹</span><span class="heading-dot">.</span></h2><p>从一个想法出发，把喜欢的事认真做出来。</p></div><span class="section-aside">小小的练习，也有自己的光。 ${arrow}</span></div>
      <div class="work-toolbar"><div class="filters" role="group" aria-label="筛选作品"><button class="filter active" data-filter="all" aria-pressed="true">全部作品 <span>03</span></button><button class="filter" data-filter="website" aria-pressed="false">网站与应用</button><button class="filter" data-filter="visual" aria-pressed="false">视觉探索</button></div><span class="work-note">精选概念练习 / 2026</span></div>
      <div class="project-grid">${projects.map((project) => `<button class="project-card" data-project="${project.id}" data-category="${project.category}" aria-label="查看${escape(project.name)}项目介绍"><div class="project-visual visual-${project.visual}" aria-hidden="true">${visuals[project.visual]}<span class="project-open">${arrow}</span></div><div class="project-meta"><span>${project.number} / ${project.categoryLabel}</span><span>${project.year}</span></div><h3>${project.name} <span>↗</span></h3><p>${project.subtitle}</p><div class="project-tags">${project.tags.map((tag) => `<span>${tag}</span>`).join("")}</div></button>`).join("")}</div>
      <p class="filter-status sr-only" role="status" aria-live="polite">显示全部 3 个作品</p>
    </section>

    <section class="about-section" id="about" aria-labelledby="about-title"><div class="container about-inner"><div class="about-art" aria-hidden="true"><div class="about-art-label">A LITTLE ABOUT ME</div><div class="about-flower">${flower}</div><div class="about-word">stay<br><i>curious.</i></div><div class="about-art-footer"><span>探索，没有标准答案。</span><span>↗</span></div></div><div class="about-copy"><div class="section-label">02 / BEHIND THE WORK</div><h2 id="about-title">认真创造，<br>也认真<span class="serif-word">生活</span>。</h2><p class="about-lead">${escape(profile.about[0])}</p><p>${escape(profile.about[1])}</p><div class="about-interests"><span>✳ 数字世界的探索者</span><span>↗ 终身学习进行时</span><span>☕ 日常灵感收集员</span></div><a class="text-link" href="${profile.github}" target="_blank" rel="noopener noreferrer">在 GitHub 认识我 ${arrow}<span class="sr-only">（新窗口打开）</span></a></div></div></section>

    <section class="notes-section container section-space" id="notes" aria-labelledby="notes-title"><div class="section-heading"><div><div class="section-label">03 / NOTES & THOUGHTS</div><h2 id="notes-title">写在<span class="serif-word">途中</span><span class="heading-dot">.</span></h2><p>关于创造、学习，以及一些不设限的想法。</p></div><span class="section-aside">边走，边想，边记录。 <span>✎</span></span></div><div class="notes-list">${notes.map((note, index) => `<button class="note-row" data-note="${note.id}" aria-label="阅读${note.title}"><span class="note-number">0${index + 1}</span><span class="note-category">${note.category}</span><span class="note-body"><span class="note-title">${note.title}</span><span class="note-summary">${note.summary}</span></span><span class="note-time">示例随笔 · ${note.readingTime}</span><span class="note-arrow">${arrow}</span></button>`).join("")}</div></section>

    <section class="contact-section container" id="contact" aria-labelledby="contact-title"><div class="contact-top"><span class="section-label">04 / SAY HELLO</span><span class="contact-small">好的连接，从一次交流开始。</span></div><div class="contact-content"><div><h2 id="contact-title">下一个有趣的想法，<br>一起<span>聊聊？</span></h2><p>欢迎交流项目、分享灵感，或者只是说声你好。</p></div><a class="contact-button" href="${profile.github}" target="_blank" rel="noopener noreferrer" aria-label="访问 liushouwei88 的 GitHub 主页（新窗口打开）">${arrow}<span>去 GitHub 看看</span></a></div><div class="contact-bottom"><span><span class="status-dot"></span> ALWAYS OPEN TO GOOD IDEAS</span><button class="copy-link" data-copy>复制 GitHub 地址 <span>↗</span></button></div></section>
  </main>

  <footer class="site-footer container"><a class="brand footer-brand" href="#home">${escape(profile.monogram)}<span class="brand-dot"></span></a><p>© ${new Date().getFullYear()} ${escape(profile.name)} <span>·</span> 保持热爱，慢慢生长。</p><div class="footer-links"><span>作品与随笔为示例内容</span><a href="${profile.repository}" target="_blank" rel="noopener noreferrer">本站源码 ↗<span class="sr-only">（新窗口打开）</span></a><a href="#home" aria-label="回到顶部">↑</a></div></footer>
  <dialog class="detail-dialog" aria-labelledby="dialog-title"><div class="dialog-shell"><button class="dialog-close" aria-label="关闭详情">×</button><div class="dialog-content"></div></div></dialog>
  <div class="toast" role="status" aria-live="polite"></div>
`;

const dialog = document.querySelector(".detail-dialog");
let dialogTrigger;
const openDialog = (content, trigger) => {
  dialogTrigger = trigger;
  document.querySelector(".dialog-content").innerHTML = content;
  dialog.showModal();
  document.body.classList.add("dialog-open");
  dialog.scrollTop = 0;
};
const closeDialog = () => {
  if (dialog.open) dialog.close();
};
dialog.addEventListener("close", () => {
  document.body.classList.remove("dialog-open");
  dialogTrigger?.focus({ preventScroll: true });
});
document.querySelector(".dialog-close").addEventListener("click", closeDialog);
dialog.addEventListener("click", (event) => {
  const bounds = dialog.getBoundingClientRect();
  if (
    event.clientX < bounds.left ||
    event.clientX > bounds.right ||
    event.clientY < bounds.top ||
    event.clientY > bounds.bottom
  )
    closeDialog();
});

document.querySelectorAll("[data-project]").forEach((button) =>
  button.addEventListener("click", () => {
    const project = projects.find((item) => item.id === button.dataset.project);
    openDialog(
      `<div class="dialog-kicker">${project.categoryLabel} / 概念练习</div><h2 id="dialog-title">${project.name}</h2><p class="dialog-intro">${project.subtitle}</p><div class="dialog-visual visual-${project.visual}" aria-hidden="true">${visuals[project.visual]}</div><p>${project.description}</p><h3>这次探索的方向</h3><ul>${project.highlights.map((item) => `<li>${item}</li>`).join("")}</ul><div class="dialog-notice">这是用于展示的概念练习，尚未作为独立产品上线。</div><a class="button button-dark" href="${profile.repository}" target="_blank" rel="noopener noreferrer">查看本站源码 ${arrow}<span class="sr-only">（新窗口打开）</span></a>`,
      button,
    );
  }),
);

document.querySelectorAll("[data-note]").forEach((button) =>
  button.addEventListener("click", () => {
    const note = notes.find((item) => item.id === button.dataset.note);
    openDialog(
      `<div class="dialog-kicker">${note.category} / 示例随笔 · ${note.readingTime}</div><h2 id="dialog-title">${note.title}</h2><p class="dialog-intro">${note.summary}</p><div class="article-body">${note.paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join("")}</div><div class="article-end">✳ <span>保持好奇，故事待续。</span></div>`,
      button,
    );
  }),
);

document.querySelectorAll("[data-filter]").forEach((button) =>
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach((item) => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    let count = 0;
    document.querySelectorAll(".project-card").forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
      if (!card.hidden) count += 1;
    });
    document.querySelector(".filter-status").textContent =
      `显示${button.textContent.trim().replace("03", "")} ${count} 个作品`;
  }),
);

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");
const closeMenu = () => {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "打开导航");
  navigation.classList.remove("is-open");
};
menuToggle.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(expanded));
  menuToggle.setAttribute("aria-label", expanded ? "关闭导航" : "打开导航");
  navigation.classList.toggle("is-open", expanded);
});
document
  .querySelectorAll(".nav-link")
  .forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    menuToggle.getAttribute("aria-expanded") === "true"
  ) {
    closeMenu();
    menuToggle.focus();
  }
});
document.addEventListener("click", (event) => {
  if (!navigation.contains(event.target) && !menuToggle.contains(event.target))
    closeMenu();
});
const wideScreen = window.matchMedia("(min-width: 701px)");
wideScreen.addEventListener("change", (event) => {
  if (event.matches) closeMenu();
});

const sections = document.querySelectorAll("main section[id]");
const sectionObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      document.querySelectorAll(".nav-link").forEach((link) => {
        const current = link.getAttribute("href") === `#${entry.target.id}`;
        link.classList.toggle("active", current);
        if (current) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }
  },
  { rootMargin: "-18% 0px -55% 0px", threshold: 0 },
);
sections.forEach((section) => sectionObserver.observe(section));

let toastTimer;
const showToast = (message) => {
  const toast = document.querySelector(".toast");
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("visible");
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 3500);
};
document.querySelector("[data-copy]").addEventListener("click", async () => {
  try {
    if (!navigator.clipboard?.writeText)
      throw new Error("Clipboard unavailable");
    await navigator.clipboard.writeText(profile.github);
    showToast("GitHub 地址已复制，期待与你相遇。");
  } catch {
    // Keep the address usable when a preview blocks the Clipboard API.
    openDialog(
      `<div class="dialog-kicker">SAY HELLO</div><h2 id="dialog-title">在 GitHub 认识我</h2><p>当前浏览器无法自动复制，你可以选中下方地址手动复制。</p><input class="copy-fallback" aria-label="GitHub 主页地址" value="${escape(profile.github)}" readonly /><a class="button button-dark" href="${profile.github}" target="_blank" rel="noopener noreferrer">打开 GitHub ${arrow}<span class="sr-only">（新窗口打开）</span></a>`,
      document.querySelector("[data-copy]"),
    );
    document.querySelector(".copy-fallback").select();
  }
});
