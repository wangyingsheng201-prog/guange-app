const copy = {
  "zh-CN": {
    skip: "跳到主要内容", menu: "菜单", navFeatures: "功能", navHow: "使用方法", navSupport: "支持作者",
    productType: "画面构图参考助手", heroTitle: "<span>看懂一帧画面，</span><span>从参考线开始。</span>", heroLead: "为电影分析、摄影练习与视频创作而设计。",
    download: "免费下载 Windows 版", portable: "便携 ZIP · 无需安装 · 删除即卸载", freeBy: "免费使用 · 由 Phily 创作",
    livePreview: "模拟演示", aspectRatio: "画幅比例", compositionGuides: "主构图线", thirds: "九宫格", golden: "黄金分割", centerLine: "中心线",
    productShot: "产品实拍", proofTitle: "轻盈的工具，可靠的参考。", proofBody: "简洁直观的界面，专注于提供准确的构图参考与画幅预览。",
    supportedFramesLabel: "支持画幅", supportedFramesList: "全屏、16:9、9:16、4:3、3:4、4:5、2:3、3:2、5:4、16:10、1:1、1.85:1、2:1、21:9、2.35:1、2.39:1",
    supportedGuidesLabel: "支持主构图线", supportedGuidesList: "九宫格（三分法）、二等分、四等分、五分法、黄金分割、中心十字、黄金三角、黄金螺旋、动态对称",
    howLabel: "使用方法", step1Title: "下载并解压", step1Body: "无需安装，不写入多余系统组件。",
    step2Title: "选择参考线", step2Body: "选择画幅和主构图线，并按需开启对角线与安全框。", step3Title: "播放并分析", step3Body: "正常操作播放器，随时截取带参考线的画面。",
    supportLabel: "支持作者", supportBody: "观格永久免费。你的赞赏会支持它继续更新，也欢迎把意见和建议告诉 Phily。",
    privacy: "仅记录匿名访问量与下载次数，不收集个人资料。", stats: "查看统计"
  },
  "en-US": {
    skip: "Skip to content", menu: "Menu", navFeatures: "Features", navHow: "How it works", navSupport: "Support",
    productType: "Composition Guide Assistant", heroTitle: "<span>Read every frame.</span><span>Start with the guides.</span>", heroLead: "Built for film analysis, photography practice, and video creation.",
    download: "Download for Windows", portable: "Portable ZIP · No installer · Remove anytime", freeBy: "Free to use · Created by Phily",
    livePreview: "Simulation", aspectRatio: "Aspect ratio", compositionGuides: "Primary guide", thirds: "Rule of Thirds", golden: "Golden Ratio", centerLine: "Center Lines",
    productShot: "Real Product", proofTitle: "A light tool. A reliable reference.", proofBody: "A clear control panel focused on accurate composition guides and aspect-ratio previews.",
    supportedFramesLabel: "Supported frames", supportedFramesList: "Full screen, 16:9, 9:16, 4:3, 3:4, 4:5, 2:3, 3:2, 5:4, 16:10, 1:1, 1.85:1, 2:1, 21:9, 2.35:1, 2.39:1",
    supportedGuidesLabel: "Supported primary guides", supportedGuidesList: "Rule of thirds, halves, fourths, fifths, golden ratio, center cross, golden triangles, golden spirals, dynamic symmetry",
    howLabel: "How It Works", step1Title: "Download & unzip", step1Body: "No installer or unnecessary system components.",
    step2Title: "Choose your guides", step2Body: "Pick a frame and primary guide, then add diagonals or a safe frame when needed.", step3Title: "Play & analyze", step3Body: "Use your player normally and capture any guided frame.",
    supportLabel: "Support the Creator", supportBody: "GuanGe stays free. Your support helps Phily keep improving it, and thoughtful feedback is always welcome.",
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
  document.querySelectorAll("[data-overlay]").forEach((item) => {
    const selected = item === button;
    item.classList.toggle("is-selected", selected);
    item.setAttribute("aria-pressed", String(selected));
    document.querySelector(`[data-layer="${item.dataset.overlay}"]`)?.classList.toggle("is-visible", selected);
  });
}));
