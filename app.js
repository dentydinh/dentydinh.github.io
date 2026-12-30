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

const benchSteps = {
  s1: {
    src: "assets/venturi/01_studio_sketch_2d.png",
    alt: "Step 1: 8-segment closed ISO 5167 Venturi half-profile sketched on Oxy plane inside freeFOAM Studio",
    title: "Step 1 — 2D Venturi Half-Profile Sketch (Oxy Plane)",
    desc: "8 closed SMLib SketchAddCurve segments defining the exact ISO 5167 Venturi profile: D = 100 mm inlet, 21° convergent cone, d = 50 mm throat, 7° diffuser, and 900 mm total length.",
    tag: "freeFOAM Studio · SMLib Sketch"
  },
  s2: {
    src: "assets/venturi/02_studio_cad_revolve.png",
    alt: "Step 2: Watertight 3D Venturi B-Rep solid revolved 360 degrees around the X axis in freeFOAM Studio",
    title: "Step 2 — 360° Revolve Watertight 3D B-Rep Solid",
    desc: "Revolved 360° around the X axis via SketchRevolve: 7 analytical B-Rep faces, 0 open edges, exact volume 4.9906e-3 m³, surface area 0.2485 m².",
    tag: "SMLib v1.0.2 · 0 Open Edges"
  },
  s3: {
    src: "assets/venturi/03_named_patches_3d.png",
    alt: "Step 3: Create Named Patch dialog assigning inlet, outlet, and wall boundary faces explicitly in freeFOAM Studio",
    title: "Step 3 — Explicit Named Boundary Patch Assignment",
    desc: "Create Named Patch dialog assigns inlet, outlet, and wall directly onto B-Rep faces with zero regex guessing before exporting to OpenFOAM.",
    tag: "Explicit BC · Named Patches"
  },
  s4: {
    src: "assets/venturi/04_cfmesh_throat_layers.png",
    alt: "Step 4: Crinkle mesh slice across the Venturi throat showing 3 boundary layers and checkMesh Mesh OK output in the WSL2 console",
    title: "Step 4 — cfMesh Crinkle Slice, 3 Wall Layers & checkMesh OK",
    desc: "135,784 hex-dominant cells (8 mm / 4 mm power-of-2 octree) with 3 wall prism layers and improveMeshQuality: Max non-orthogonality 36.98°, Max skewness 1.77, checkMesh Mesh OK.",
    tag: "cfMesh · 135,784 Cells · Mesh OK"
  },
  s5: {
    src: "assets/venturi/05_simplefoam_residuals.png",
    alt: "Step 5: Live Residual Plot tab in freeFOAM Studio tracking Ux, Uy, Uz, p, k, and omega convergence over 600 simpleFoam iterations",
    title: "Step 5 — Live simpleFoam Residual Convergence (kOmegaSST)",
    desc: "600 steady-state iterations in WSL2 OpenFOAM v2412 monitored live inside the Studio Residual Plot tab: mass flux imbalance 0.00013% (Q_in = -7.84525e-3, Q_out = +7.84526e-3 m³/s).",
    tag: "simpleFoam · 0.00013% Imbalance"
  },
  s6: {
    src: "assets/venturi/06_paraview_velocity_slice.png",
    alt: "Step 6: ParaView mid-plane velocity magnitude slice showing throat jet acceleration to 4.053 m/s",
    title: "Step 6 — Mid-Plane Velocity Magnitude |U| (ParaView)",
    desc: "Incompressible continuity accelerates uniform 1.0 m/s inlet flow through the β = 0.5 throat to 4.053 m/s on the centerline (peak 4.216 m/s near throat entry).",
    tag: "ParaView 6.2 · |U|_throat = 4.053 m/s"
  },
  s7: {
    src: "assets/venturi/07_paraview_pressure_slice.png",
    alt: "Step 7: ParaView mid-plane kinematic pressure slice showing Venturi suction dip and 89 percent diffuser recovery",
    title: "Step 7 — Mid-Plane Kinematic Pressure p/ρ (ParaView)",
    desc: "Static pressure drops sharply from +1.063 m²/s² at the inlet to -6.662 m²/s² at the throat core (min -8.383 m²/s²) and recovers ~89% across the 7° diffuser.",
    tag: "ParaView 6.2 · ~89% Recovery"
  },
  s8: {
    src: "assets/venturi/08_paraview_streamlines_3d.png",
    alt: "Step 8: ParaView 3D streamlines colored by velocity magnitude inside the semi-transparent Venturi shell",
    title: "Step 8 — 3D Streamlines Colored by |U| (ParaView)",
    desc: "Smooth, attached 3D streamlines confirm clean acceleration into the 21° convergent nozzle and separation-free deceleration through the 7° ISO 5167 diffuser.",
    tag: "ParaView 6.2 · 3D Streamlines"
  },
  s9: {
    src: "assets/venturi/09_centerline_validation.png",
    alt: "Step 9: Centerline velocity and pressure distribution compared against analytical 1D Bernoulli theory",
    title: "Step 9 — Centerline Validation vs. 1D Bernoulli Theory",
    desc: "Centerline Ux(x) and p/ρ(x) profiles match analytical Bernoulli predictions across the entire 900 mm domain with ISO 5167 discharge coefficient Cd ≈ 0.985.",
    tag: "Validation · Cd ≈ 0.985"
  }
};

const benchButtons = document.querySelectorAll(".bench-btn");
const benchImg = document.getElementById("benchImg");
const benchTitle = document.getElementById("benchTitle");
const benchDesc = document.getElementById("benchDesc");
const benchTag = document.getElementById("benchTag");
const benchPanel = document.getElementById("benchPanel");

benchButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.bench;
    const item = benchSteps[key];
    if (!item) return;

    benchButtons.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });

    benchImg.src = item.src;
    benchImg.alt = item.alt;
    benchTitle.textContent = item.title;
    benchDesc.textContent = item.desc;
    benchTag.textContent = item.tag;
    benchPanel.setAttribute("aria-labelledby", btn.id);
  });
});

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const stageZoomBtn = document.getElementById("stageZoomBtn");
const benchZoomBtn = document.getElementById("benchZoomBtn");
const lightboxClose = document.getElementById("lightboxClose");
let lastLightboxTrigger = stageZoomBtn;

function openLightbox(imgEl, titleEl, descEl, triggerBtn) {
  lastLightboxTrigger = triggerBtn;
  lightboxImg.src = imgEl.src;
  lightboxImg.alt = imgEl.alt;
  lightboxCaption.textContent = `${titleEl.textContent} — ${descEl.textContent}`;
  lightbox.hidden = false;
  lightboxClose.focus();
}

function closeLightbox() {
  lightbox.hidden = true;
  if (lastLightboxTrigger) lastLightboxTrigger.focus();
}

stageZoomBtn.addEventListener("click", () => {
  openLightbox(showcaseImg, showcaseTitle, showcaseDesc, stageZoomBtn);
});

if (benchZoomBtn) {
  benchZoomBtn.addEventListener("click", () => {
    openLightbox(benchImg, benchTitle, benchDesc, benchZoomBtn);
  });
}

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
