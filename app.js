const screens = {
  pull: {
    src: "assets/screens/cad-pull-workspace.png",
    alt: "freeFOAM Studio 3D Direct Pull workspace with floating Pull tool panel, CAD geometry palette, and B-Rep solid viewport",
    title: "Direct 3D Pull, Fillet, Chamfer & Draft",
    desc: "Face normal gizmo aligned directly to SMLib B-Rep surface frames with live numeric HUD, non-blocking tool palettes, and atomic undo/redo history.",
    tag: "SMLib v1.0.2 · CADM Stream"
  },
  sketch: {
    src: "assets/screens/cad-sketch-osnap.png",
    alt: "freeFOAM Studio 2D Sketch mode showing grid plane, OSNAP snapping markers, and Tab/Space/Enter dual-dimension lock HUD",
    title: "2D Sketch Plane with Dual-Dim Lock & OSNAP",
    desc: "Lock length and angle independently with Tab, Space, and Enter while snapping to endpoints, midpoints, and grid intersections before solidifying to 3D.",
    tag: "2D Sketcher · Native SMLib"
  },
  mesh: {
    src: "assets/screens/meshing-snappy-setup.png",
    alt: "freeFOAM Studio OpenFOAM meshing workflow showing snappyHexMesh configuration and named boundary patch controls",
    title: "Explicit OpenFOAM Meshing & Patch Setup",
    desc: "Configure blockMesh, snappyHexMesh, and cfMesh with explicit boundary patch assignments and live VTK mesh inspection inside one viewport.",
    tag: "OpenFOAM v2412 · VTK 9.4"
  },
  case: {
    src: "assets/screens/workspace-light-case-browser.png",
    alt: "freeFOAM Studio light theme showing OpenFOAM case browser flyout, solver dictionary structure, and clean desktop layout",
    title: "Fast Case Browser & Light/Dark Themes",
    desc: "Inspect OpenFOAM 0/, constant/, and system/ case trees directly with unified UIKit design tokens in both Dark and Light themes.",
    tag: "freeFOAMUiKit · egui 0.38"
  }
};

const tabButtons = document.querySelectorAll(".tab-btn");
const showcaseImg = document.getElementById("showcaseImg");
const showcaseTitle = document.getElementById("showcaseTitle");
const showcaseDesc = document.getElementById("showcaseDesc");
const showcaseTag = document.getElementById("showcaseTag");
const screenPanel = document.getElementById("screenPanel");

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.screen;
    const item = screens[key];
    if (!item) return;

    tabButtons.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });

    showcaseImg.src = item.src;
    showcaseImg.alt = item.alt;
    showcaseTitle.textContent = item.title;
    showcaseDesc.textContent = item.desc;
    showcaseTag.textContent = item.tag;
    screenPanel.setAttribute("aria-labelledby", btn.id);
  });
});

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const stageZoomBtn = document.getElementById("stageZoomBtn");
const lightboxClose = document.getElementById("lightboxClose");

function closeLightbox() {
  lightbox.hidden = true;
  stageZoomBtn.focus();
}

stageZoomBtn.addEventListener("click", () => {
  lightboxImg.src = showcaseImg.src;
  lightboxImg.alt = showcaseImg.alt;
  lightboxCaption.textContent = `${showcaseTitle.textContent} — ${showcaseDesc.textContent}`;
  lightbox.hidden = false;
  lightboxClose.focus();
});

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (ev) => {
  if (ev.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (ev) => {
  if (ev.key === "Escape" && !lightbox.hidden) closeLightbox();
});

const codeTabs = document.querySelectorAll(".code-tab");
const codePanels = document.querySelectorAll(".code-panel");
const codeCopyBtn = document.getElementById("codeCopyBtn");

codeTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const targetId = tab.getAttribute("aria-controls");
    codeTabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });
    codePanels.forEach((panel) => {
      const active = panel.id === targetId;
      panel.classList.toggle("is-active", active);
      panel.hidden = !active;
    });
  });
});

async function copyText(text, btn) {
  try {
    await navigator.clipboard.writeText(text);
    const orig = btn.textContent;
    btn.textContent = "Copied";
    btn.classList.add("is-copied");
    window.setTimeout(() => {
      btn.textContent = orig;
      btn.classList.remove("is-copied");
    }, 1600);
  } catch {
    btn.textContent = "Failed";
  }
}

document.querySelectorAll("[data-copy-target]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const el = document.getElementById(btn.dataset.copyTarget);
    if (el) copyText(el.textContent.trim(), btn);
  });
});

codeCopyBtn.addEventListener("click", () => {
  const activePanel = document.querySelector(".code-panel.is-active");
  if (activePanel) copyText(activePanel.textContent.trim(), codeCopyBtn);
});

const menuToggle = document.getElementById("menuToggle");
const primaryNav = document.getElementById("primaryNav");

menuToggle.addEventListener("click", () => {
  const open = primaryNav.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(open));
});

primaryNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    primaryNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

async function hydrateLatestRelease() {
  try {
    const resp = await fetch("https://api.github.com/repos/dentydinh/freeFOAM/releases/latest", {
      headers: { Accept: "application/vnd.github+json" }
    });
    if (!resp.ok) return;
    const data = await resp.json();
    const tag = data.tag_name;
    const zipAsset = (data.assets || []).find((a) => a.name && a.name.endsWith(".zip"));
    if (!tag || !zipAsset) return;

    const mb = (zipAsset.size / (1024 * 1024)).toFixed(1);
    document.getElementById("heroReleaseBadge").textContent = `${tag} Release`;
    document.getElementById("navVersionText").textContent = `Download ${tag}`;
    document.getElementById("navDownloadBtn").href = zipAsset.browser_download_url;
    document.getElementById("heroDownloadBtn").href = zipAsset.browser_download_url;
    document.getElementById("heroDownloadLabel").textContent = `Download Windows x64 (${mb} MB)`;
    document.getElementById("releaseNotesLink").href = data.html_url;
    if (zipAsset.digest && zipAsset.digest.startsWith("sha256:")) {
      document.getElementById("releaseSha").textContent = zipAsset.digest.slice(7);
    }
  } catch {
  }
}

hydrateLatestRelease();
