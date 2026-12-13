const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const nav = document.querySelector("#site-nav");
const navLinks = nav.querySelectorAll("a");
const copyButton = document.querySelector("[data-copy-email]");
const toast = document.querySelector("[data-toast]");
const year = document.querySelector("[data-year]");
const email = "lmf10086@outlook.com";

const setHeaderState = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 24);
};

const closeMenu = () => {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "打开菜单");
  nav.classList.remove("is-open");
  document.body.classList.remove("menu-open");
};

setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "打开菜单" : "关闭菜单");
  nav.classList.toggle("is-open", !isOpen);
  document.body.classList.toggle("menu-open", !isOpen);
});

navLinks.forEach((link) => link.addEventListener("click", closeMenu));

window.addEventListener("resize", () => {
  if (window.innerWidth > 860) closeMenu();
});

const revealItems = document.querySelectorAll(".reveal");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (reduceMotion || !("IntersectionObserver" in window)) {
  revealItems.forEach((item) => item.classList.add("is-visible"));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -50px" },
  );

  revealItems.forEach((item) => observer.observe(item));
}

let toastTimer;

const showToast = (message) => {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2200);
};

const achievementLinks = document.querySelectorAll("[data-achievement-file]");

const setAchievementState = (link, isAvailable) => {
  const status = link.querySelector("[data-file-status]");
  const actions = link.querySelectorAll("[data-file-action]");
  const fileLabel = link.dataset.fileLabel || "打开文件 ↗";

  link.classList.remove("is-checking");
  link.classList.toggle("is-pending", !isAvailable);
  link.setAttribute("aria-disabled", String(!isAvailable));

  if (status) {
    if (!status.dataset.originalText) {
      status.dataset.originalText = status.textContent.trim();
    }
    status.textContent = isAvailable
      ? fileLabel
      : `${status.dataset.originalText} · 待上传`;
  }

  actions.forEach((action) => {
    action.textContent = isAvailable ? fileLabel : "待上传";
  });
};

const checkAchievementFile = async (link) => {
  if (!["http:", "https:"].includes(window.location.protocol)) return;

  try {
    const response = await fetch(link.href, {
      method: "HEAD",
      cache: "no-store",
    });

    if (response.ok) {
      setAchievementState(link, true);
    } else if ([404, 410].includes(response.status)) {
      setAchievementState(link, false);
    }
  } catch {
    // If HEAD cannot be checked, leave the direct link untouched.
  }
};

achievementLinks.forEach((link) => {
  setAchievementState(link, true);
  checkAchievementFile(link);
  link.addEventListener("click", (event) => {
    if (!link.classList.contains("is-pending")) return;
    event.preventDefault();
    showToast("成果文件尚未上传，上传后即可直接打开");
  });
});

const copyEmail = async () => {
  try {
    await Promise.race([
      navigator.clipboard.writeText(email),
      new Promise((_, reject) => {
        window.setTimeout(() => reject(new Error("Clipboard timeout")), 900);
      }),
    ]);
    showToast("邮箱已复制");
  } catch {
    const temporaryInput = document.createElement("textarea");
    temporaryInput.value = email;
    temporaryInput.setAttribute("readonly", "");
    temporaryInput.style.position = "fixed";
    temporaryInput.style.opacity = "0";
    document.body.appendChild(temporaryInput);
    temporaryInput.select();

    const copied = document.execCommand("copy");
    temporaryInput.remove();
    showToast(copied ? "邮箱已复制" : "请手动复制邮箱");
  }
};

if (copyButton) copyButton.addEventListener("click", copyEmail);
if (year) year.textContent = new Date().getFullYear();
