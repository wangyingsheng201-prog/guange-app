const copy = {
  "zh-CN": {
    skip: "跳到主要内容", menu: "菜单", navFeatures: "功能", navFrames: "画幅与构图", navUpdates: "更新日志",
    productType: "画面构图参考助手", heroTitle: "看懂一帧画面，<br />从参考线开始。", heroLead: "为电影分析、摄影练习与视频创作而设计。",
    download: "免费下载 Windows 版", portable: "便携 ZIP · 无需安装 · 删除即卸载", freeBy: "免费使用 · 由 Phily 创作",
    thirds: "九宫格", safeFrame: "安全框", diagonal: "对角线",
    feature1Title: "多种画幅", feature1Body: "预设主流电影与常见画幅比例", feature2Title: "专业参考线", feature2Body: "构图、三分法、九宫格等辅助线",
    feature3Title: "高度自定义", feature3Body: "线条颜色、粗细、透明度自由调节", feature4Title: "高效快捷键", feature4Body: "轮巡切换，专注创作流程", feature5Title: "便携免安装", feature5Body: "解压即用，删除即卸载",
    productShot: "产品实拍", proofTitle: "轻盈的工具，<br />可靠的参考。", proofBody: "简洁直观的界面，专注于提供准确的构图参考与画幅预览。",
    proof1: "参考线置顶显示，鼠标点击穿透", proof2: "自定义全局快捷键与截图目录", proof3: "截图包含画面和全部构图辅助线",
    framesLabel: "画幅与构图", framesTitle: "用比例，重新阅读画面。", framesBody: "预设多种画幅比例，覆盖电影、视频与摄影常用格式。",
    cinemascope: "宽银幕", widescreen: "影院宽屏", commonScreen: "常用屏幕", classic: "经典画幅", photography: "摄影", square: "方形", portrait: "竖屏",
    howLabel: "使用方法", howTitle: "三步开始拆解画面。", step1Title: "下载并解压", step1Body: "无需安装程序，不写入不必要的系统组件。",
    step2Title: "选择参考线", step2Body: "从画幅、构图线、安全框和对角线中自由组合。", step3Title: "播放并分析", step3Body: "参考线不拦截鼠标，正常操作播放器并随时截图。",
    updatesLabel: "更新日志", updatesTitle: "持续打磨，保持轻量。", update38: "新增截图快门与闪屏反馈、画幅和构图线中央提示，以及完整的简体中文与英文界面。", update37: "安全框恢复为宽度和高度分别按当前画幅百分比缩放。",
    supportLabel: "支持作者", supportTitle: "如果观格帮助到了你。", supportBody: "观格永久免费。你的赞赏会支持它继续更新，也欢迎把意见和建议告诉 Phily。", alipay: "支付宝赞赏", wechat: "微信赞赏",
    privacy: "仅记录匿名访问量与下载次数，不收集个人资料。", stats: "查看统计"
  },
  "en-US": {
    skip: "Skip to content", menu: "Menu", navFeatures: "Features", navFrames: "Frames & Guides", navUpdates: "Changelog",
    productType: "Composition Guide Assistant", heroTitle: "Read every frame.<br />Start with the guides.", heroLead: "Built for film analysis, photography practice, and video creation.",
    download: "Download for Windows", portable: "Portable ZIP · No installer · Remove anytime", freeBy: "Free to use · Created by Phily",
    thirds: "Rule of Thirds", safeFrame: "Safe Frame", diagonal: "Diagonals",
    feature1Title: "Flexible Frames", feature1Body: "Popular cinema and screen aspect ratios", feature2Title: "Pro Guides", feature2Body: "Grids, thirds, golden guides, and more",
    feature3Title: "Fully Adjustable", feature3Body: "Tune color, width, and opacity", feature4Title: "Fast Hotkeys", feature4Body: "Cycle options without leaving the screen", feature5Title: "Truly Portable", feature5Body: "Unzip, run, and delete to remove",
    productShot: "Real Product", proofTitle: "A light tool.<br />A reliable reference.", proofBody: "A clear control panel focused on accurate composition guides and aspect-ratio previews.",
    proof1: "Always-on-top guides with click-through interaction", proof2: "Custom global hotkeys and screenshot folder", proof3: "Capture the picture together with every visible guide",
    framesLabel: "Frames & Guides", framesTitle: "Read the image through ratio.", framesBody: "Preset formats for cinema, video, photography, and vertical content.",
    cinemascope: "CinemaScope", widescreen: "Widescreen", commonScreen: "Common Screen", classic: "Classic", photography: "Photography", square: "Square", portrait: "Portrait",
    howLabel: "How It Works", howTitle: "Start in three steps.", step1Title: "Download & unzip", step1Body: "No installer and no unnecessary system components.",
    step2Title: "Choose your guides", step2Body: "Combine aspect ratios, composition lines, safe frames, and diagonals.", step3Title: "Play & analyze", step3Body: "Keep using your player normally and capture any moment with its guides.",
    updatesLabel: "Changelog", updatesTitle: "Continuously refined. Always light.", update38: "Added shutter and flash feedback, center-screen frame and guide labels, plus a complete Simplified Chinese and English interface.", update37: "Restored independent width and height percentage scaling for safe frames.",
    supportLabel: "Support the Creator", supportTitle: "If GuanGe helped your eye grow.", supportBody: "GuanGe stays free. Your support helps Phily keep improving it, and thoughtful feedback is always welcome.", alipay: "Support with Alipay", wechat: "Support with WeChat",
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

const guide = document.querySelector(".guide");
document.querySelectorAll("[data-guide]").forEach((button) => button.addEventListener("click", () => {
  document.querySelectorAll("[data-guide]").forEach((item) => item.classList.remove("is-selected"));
  button.classList.add("is-selected");
  guide.className = "guide guide-thirds";
  if (button.dataset.guide === "safe") guide.classList.add("is-safe");
  if (button.dataset.guide === "diagonal") guide.classList.add("is-diagonal");
}));
