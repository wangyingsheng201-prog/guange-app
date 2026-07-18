const copy = {
  "zh-CN": {
    skip: "跳到主要内容", menu: "菜单", navFeatures: "功能", navHow: "使用方法", navSupport: "支持作者",
    productType: "画面构图参考助手", heroTitle: "<span>看懂一帧画面，</span><span>从参考线开始。</span>", heroLead: "为电影分析、摄影练习与视频创作而设计。",
    download: "免费下载 Windows 版", portable: "便携 ZIP · 无需安装 · 删除即卸载", freeBy: "免费使用 · 由 Phily 创作",
    livePreview: "实时演示", aspectRatio: "画幅比例", compositionGuides: "构图参考线（可叠加）", thirds: "九宫格", golden: "黄金分割", centerLine: "中心线", diagonal: "对角线", safeFrame: "安全框",
    feature1Title: "多种画幅", feature1Body: "覆盖电影与常见屏幕比例", feature2Title: "专业参考线", feature2Body: "多种构图辅助线自由叠加",
    feature3Title: "高度自定义", feature3Body: "颜色、粗细、透明度可调", feature4Title: "高效快捷键", feature4Body: "轮巡切换，不打断分析", feature5Title: "便携免安装", feature5Body: "解压即用，删除即卸载",
    productShot: "产品实拍", proofTitle: "轻盈的工具，可靠的参考。", proofBody: "简洁直观的界面，专注于提供准确的构图参考与画幅预览。",
    proof1: "参考线置顶显示，不影响鼠标正常操作", proof2: "自定义全局快捷键与截图目录", proof3: "截图包含画面和全部构图辅助线",
    howLabel: "使用方法", howTitle: "三步开始拆解画面。", step1Title: "下载并解压", step1Body: "无需安装，不写入多余系统组件。",
    step2Title: "选择参考线", step2Body: "组合画幅、构图线、安全框和对角线。", step3Title: "播放并分析", step3Body: "正常操作播放器，随时截取带参考线的画面。",
    supportLabel: "支持作者", supportTitle: "如果观格帮助到了你。", supportBody: "观格永久免费。你的赞赏会支持它继续更新，也欢迎把意见和建议告诉 Phily。",
    privacy: "仅记录匿名访问量与下载次数，不收集个人资料。", stats: "查看统计"
  },
  "en-US": {
    skip: "Skip to content", menu: "Menu", navFeatures: "Features", navHow: "How it works", navSupport: "Support",
    productType: "Composition Guide Assistant", heroTitle: "<span>Read every frame.</span><span>Start with the guides.</span>", heroLead: "Built for film analysis, photography practice, and video creation.",
    download: "Download for Windows", portable: "Portable ZIP · No installer · Remove anytime", freeBy: "Free to use · Created by Phily",
    livePreview: "Live demo", aspectRatio: "Aspect ratio", compositionGuides: "Guide overlays (stackable)", thirds: "Rule of Thirds", golden: "Golden Ratio", centerLine: "Center Lines", diagonal: "Diagonals", safeFrame: "Safe Frame",
    feature1Title: "Flexible Frames", feature1Body: "Cinema and everyday screen ratios", feature2Title: "Pro Guides", feature2Body: "Stack multiple composition overlays",
    feature3Title: "Fully Adjustable", feature3Body: "Tune color, width, and opacity", feature4Title: "Fast Hotkeys", feature4Body: "Cycle without breaking focus", feature5Title: "Truly Portable", feature5Body: "Unzip, run, and delete to remove",
    productShot: "Real Product", proofTitle: "A light tool. A reliable reference.", proofBody: "A clear control panel focused on accurate composition guides and aspect-ratio previews.",
    proof1: "Always-on-top guides without interrupting normal mouse use", proof2: "Custom global hotkeys and screenshot folder", proof3: "Capture the picture together with every visible guide",
    howLabel: "How It Works", howTitle: "Start in three steps.", step1Title: "Download & unzip", step1Body: "No installer or unnecessary system components.",
    step2Title: "Choose your guides", step2Body: "Combine frames, guides, safe areas, and diagonals.", step3Title: "Play & analyze", step3Body: "Use your player normally and capture any guided frame.",
    supportLabel: "Support the Creator", supportTitle: "If GuanGe helped your eye grow.", supportBody: "GuanGe stays free. Your support helps Phily keep improving it, and thoughtful feedback is always welcome.",
    privacy: "Only anonymous visits and downloads are counted. No personal data is collected.", stats: "View stats"
  }
};

function setLanguage(language) {
  const lang = copy[language] ? language : "zh-CN";
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = copy[lang][element.dataset.i18n];
    if (value !== undefined) element.innerHTML = value;
  });
  document.querySelectorAll("[data-lang]").forEach((button) => button.classList.toggle("is-active", button.dataset.lang === lang));
  document.title = lang === "zh-CN" ? "观格 GuanGe · 画面构图参考助手" : "GuanGe · Composition Guide Assistant";
  localStorage.setItem("guange-language", lang);
}

const initialLanguage = localStorage.getItem("guange-language") || (navigator.language?.toLowerCase().startsWith("zh") ? "zh-CN" : "en-US");
setLanguage(initialLanguage);

document.querySelectorAll("[data-lang]").forEach((button) => button.addEventListener("click", () => setLanguage(button.dataset.lang)));

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");
menuButton.addEventListener("click", () => {
  const open = navigation.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(open));
});
navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  navigation.classList.remove("is-open");
  menuButton.setAttribute("aria-expanded", "false");
}));

const demoFrame = document.querySelector("[data-frame]");
const ratioLabel = document.querySelector("[data-demo-ratio]");
document.querySelectorAll("[data-ratio]").forEach((button) => button.addEventListener("click", () => {
  document.querySelectorAll("[data-ratio]").forEach((item) => {
    const selected = item === button;
    item.classList.toggle("is-selected", selected);
    item.setAttribute("aria-pressed", String(selected));
  });
  demoFrame.dataset.frame = button.dataset.ratio;
  ratioLabel.textContent = button.dataset.ratio;
}));

document.querySelectorAll("[data-overlay]").forEach((button) => button.addEventListener("click", () => {
  const active = !button.classList.contains("is-selected");
  button.classList.toggle("is-selected", active);
  button.setAttribute("aria-pressed", String(active));
  document.querySelector(`[data-layer="${button.dataset.overlay}"]`)?.classList.toggle("is-visible", active);
}));
