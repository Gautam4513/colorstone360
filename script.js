/*
  EDIT THIS FILE TO MATCH YOUR PROJECT.
  1) Put the top-view render at assets/site-plan.jpg
  2) Put 2:1 equirectangular panoramas in assets/panoramas/
  3) Change camera marker x/y positions to match your site plan.
  x/y are percentages measured from the top-left corner of the plan image.
*/
const scenes = {
  view_01: {
    title: "01 ",
    image: "https://cdn.jsdelivr.net/gh/Gautam4513/colorstone360@main/assets/panoramas/01.webp",
    planPosition: { x: 75, y: 63 },
    initialView: { yaw: 0, pitch: 0, hfov: 100 },
    hotspots: [
      { pitch: -40, yaw:30, target: "view_02", text: "02" },
      { pitch: -20.55, yaw:38.27, target: "view_03", text: "03" },
      { pitch: -54, yaw:-163, target: "view_11", text: "11" },
      { pitch: -40.23, yaw:99.86, target: "view_12", text: "12" }
    ]
  },
  view_02: {
    title: "02 ",
    image: "https://cdn.jsdelivr.net/gh/Gautam4513/colorstone360@main/assets/panoramas/02.webp",
    planPosition: { x: 62, y: 68
     },
    initialView: { yaw: 0, pitch: 0, hfov: 100 },
    hotspots: [
      { pitch: -40, yaw: 180, target: "view_01", text: "01" },
      { pitch: -40, yaw: -10, target: "view_03", text: "03" },
      { pitch: -22.91, yaw: -6.97, target: "view_04", text: "04" },
      { pitch: -26.53, yaw:162.30, target: "view_11", text: "11" },
    ]
  },
  view_03: {
    title: "03 ",
    image: "https://cdn.jsdelivr.net/gh/Gautam4513/colorstone360@main/assets/panoramas/03.webp",
    planPosition: { x: 52, y: 68
    },
    initialView: { yaw: 0, pitch: 0, hfov: 100 },
    hotspots: [
      { pitch: -37.75, yaw: -11.64, target: "view_04", text: "04" },
      { pitch: -18.82, yaw: -3.89, target: "view_05", text: "05" },
      { pitch: -49.01, yaw: -161.32, target: "view_02", text: "02" },
      { pitch: -22.97, yaw: -177.21, target: "view_01", text: "01" },
    ]
  },
  view_04: {
    title: "04 ",
    image: "https://cdn.jsdelivr.net/gh/Gautam4513/colorstone360@main/assets/panoramas/04.webp",
    planPosition: { x: 40, y: 68},
    initialView: { yaw: 0, pitch: 0, hfov: 100 },
    hotspots: [
      { pitch: -38.89, yaw: -7.71, target: "view_05", text: "05" },
      { pitch: -20.18, yaw: 6.06, target: "view_06", text: "06" },
      { pitch: -44.65, yaw: -168.21, target: "view_03", text: "03" },
      { pitch: -23.31, yaw: -177.16, target: "view_02", text: "02" },
    ]
  },
  view_05: {
    title: "05 ",
    image: "https://cdn.jsdelivr.net/gh/Gautam4513/colorstone360@main/assets/panoramas/05.webp",
    planPosition: { x: 30, y: 68},
    initialView: { yaw: 0, pitch: 0, hfov: 100 },
    hotspots: [
      { pitch: -36.95, yaw: 21.44 , target: "view_06", text: "06" },
      { pitch: -43.58, yaw: -168.81, target: "view_04", text: "04" },
      { pitch: -22.70, yaw: -174.54, target: "view_03", text: "03" },
    ]
  },
  view_06: {
    title: "06 ",
    image: "https://cdn.jsdelivr.net/gh/Gautam4513/colorstone360@main/assets/panoramas/06.webp",
    planPosition: { x: 20, y: 53},
    initialView: { yaw: 0, pitch: 0, hfov: 100 },
    hotspots: [
      { pitch: -40.38, yaw: 122.95, target: "view_07", text: "07" },
      { pitch: -37.08, yaw: -123.59, target: "view_05", text: "05" },
    ]
  },
  view_07: {
    title: "07 ",
    image: "https://cdn.jsdelivr.net/gh/Gautam4513/colorstone360@main/assets/panoramas/07.webp",
    planPosition: { x: 30, y: 36},
    initialView: { yaw: 0, pitch: 0, hfov: 100 },
    hotspots: [
      { pitch: -44.43, yaw: 172.02, target: "view_08", text: "08" },
      { pitch: -24.37, yaw: 175.90, target: "view_09", text: "09" },
      { pitch: -34.89, yaw: -24.23, target: "view_06", text: "06" },
    ]
  },
  view_08: {
    title: "08 ",
    image: "https://cdn.jsdelivr.net/gh/Gautam4513/colorstone360@main/assets/panoramas/08.webp",
    planPosition: { x: 40, y: 36},
    initialView: { yaw: 0, pitch: 0, hfov: 100 },
    hotspots: [
      { pitch: -38.20, yaw: 171.99, target: "view_09", text: "09" },
      { pitch: -23.55, yaw:175.15, target: "view_10", text: "10" },
      { pitch: -38.49, yaw: 3.8, target: "view_07", text: "07" },
      { pitch: -20.26, yaw: -3.59, target: "view_06", text: "06" },
    ]
  },
  view_09: {
    title: "09 ",
    image: "https://cdn.jsdelivr.net/gh/Gautam4513/colorstone360@main/assets/panoramas/09.webp",
    planPosition: { x: 52, y: 36},
    initialView: { yaw: 0, pitch: 0, hfov: 100 },
    hotspots: [
      { pitch: -39.28, yaw: 178.51, target: "view_10", text: "10" },
      { pitch: -24.31, yaw: -169.68, target: "view_12", text: "12" },
      { pitch: -35.68, yaw: 5.04, target: "view_08", text: "08" },
      { pitch: -19.66, yaw: 3, target: "view_07", text: "07" },
    ]
  },
  view_10: {
    title: "10 ",
    image: "https://cdn.jsdelivr.net/gh/Gautam4513/colorstone360@main/assets/panoramas/10.webp",
    planPosition: { x: 62, y: 36},
    initialView: { yaw: 0, pitch: 0, hfov: 100 },
    hotspots: [
      { pitch: -41.94, yaw: -154.13, target: "view_12", text: "12" },
      { pitch: -22.88, yaw: -150.77, target: "view_11", text: "11" },
      { pitch: -38.41, yaw: 9.78, target: "view_09", text: "09" },
      { pitch: -21.35, yaw: 3.27, target: "view_08", text: "08" },
    ]
  },
  view_11: {
    title: "11 ",
    image: "https://cdn.jsdelivr.net/gh/Gautam4513/colorstone360@main/assets/panoramas/11.webp",
    planPosition: { x: 77, y: 54},
    initialView: { yaw: 0, pitch: 0, hfov: 100 },
    hotspots: [
      { pitch: -46.47, yaw: -57.89, target: "view_01", text: "01" },
      { pitch: -28.90, yaw: -31.32, target: "view_02", text: "02" },
      { pitch: -43.92, yaw: 31.14, target: "view_12", text: "12" },
      { pitch: -25.58, yaw: 28.54, target: "view_10", text: "10" },
    ]
  },
  view_12: {
    title: "12 ",
    image: "https://cdn.jsdelivr.net/gh/Gautam4513/colorstone360@main/assets/panoramas/12.webp",
    planPosition: { x: 70, y: 45},
    initialView: { yaw: 0, pitch: 0, hfov: 100 },
    hotspots: [
      { pitch: -34.80, yaw: 59.71, target: "view_11", text: "11" },
      { pitch: -34.93, yaw: 105.67, target: "view_01", text: "01" },
      { pitch: -43.65, yaw: -118.17, target: "view_10", text: "10" },
      { pitch: -23.25, yaw: -132.75, target: "view_09", text: "09" },
    ]
  },
};

const planScreen = document.getElementById("plan-screen");
const tourScreen = document.getElementById("tour-screen");
const markerContainer = document.getElementById("camera-markers");
const planImage = document.getElementById("site-plan");
const planStage = document.querySelector(".plan-stage");
const planFrame = document.querySelector(".plan-frame");
const planShadow = document.querySelector(".plan-shadow");
const mainContent = document.querySelector(".content");
const fallback = document.getElementById("plan-fallback");
const sceneKeys = Object.keys(scenes);
let viewer = null;
let currentScene = sceneKeys[0];
const desktopPointer = window.matchMedia("(min-width: 701px) and (hover: hover)");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function resetPlanParallax() {
  planFrame.style.setProperty("--mouse-tilt-x", "0deg");
  planFrame.style.setProperty("--mouse-tilt-y", "0deg");
}

function fitPlanToStage() {
  if (!planImage.naturalWidth || !planImage.naturalHeight) return;

  const availableWidth = planStage.clientWidth;
  const availableHeight = planStage.clientHeight;
  if (!availableWidth || !availableHeight) return;

  const isPortrait = availableWidth < availableHeight;
  planFrame.classList.toggle("is-portrait", isPortrait);
  const scale = isPortrait
    ? Math.min(
      availableWidth * 0.92 / planImage.naturalHeight,
      availableHeight * 0.92 / planImage.naturalWidth
    )
    : Math.min(
      availableWidth / planImage.naturalWidth,
      availableHeight / planImage.naturalHeight
    ) * 0.92;
  const width = planImage.naturalWidth * scale;
  const height = planImage.naturalHeight * scale;
  const frameWidth = isPortrait ? height : width;
  const frameHeight = isPortrait ? width : height;
  planFrame.style.width = `${frameWidth}px`;
  planFrame.style.height = `${frameHeight}px`;
  planFrame.querySelector(".plan-float").style.width = isPortrait ? `${width}px` : "";
  planFrame.querySelector(".plan-float").style.height = isPortrait ? `${height}px` : "";
  planShadow.style.width = `${frameWidth * 0.7}px`;
  planShadow.style.height = `${Math.max(14, frameHeight * 0.14)}px`;
  planShadow.style.top = `${(availableHeight + frameHeight) / 2 + 16}px`;
}

document.getElementById("camera-count").textContent =
  `${String(sceneKeys.length).padStart(2, "0")} CAMERA LOCATIONS`;

planImage.addEventListener("load", () => {
  fallback.style.display = "none";
  fitPlanToStage();
});
planImage.addEventListener("error", () => fallback.style.display = "flex");
if (planImage.complete && planImage.naturalWidth) {
  fallback.style.display = "none";
  fitPlanToStage();
}
window.addEventListener("resize", fitPlanToStage);
mainContent.addEventListener("mousemove", event => {
  if (!desktopPointer.matches || reducedMotion.matches || planScreen.classList.contains("hidden")) {
    resetPlanParallax();
    return;
  }

  const bounds = mainContent.getBoundingClientRect();
  const horizontal = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
  const vertical = ((event.clientY - bounds.top) / bounds.height) * 2 - 1;
  const tiltX = Math.max(-6, Math.min(6, -vertical * 6));
  const tiltY = Math.max(-6, Math.min(6, horizontal * 6));
  planFrame.style.setProperty("--mouse-tilt-x", `${tiltX}deg`);
  planFrame.style.setProperty("--mouse-tilt-y", `${tiltY}deg`);
});
mainContent.addEventListener("mouseleave", resetPlanParallax);
reducedMotion.addEventListener("change", resetPlanParallax);
desktopPointer.addEventListener("change", resetPlanParallax);

document.querySelectorAll(".brand-logo").forEach(image => {
  const wrapper = image.closest(".brand-logo-wrap");
  const showLogo = () => wrapper.classList.add("logo-loaded");
  image.addEventListener("load", showLogo);
  image.addEventListener("error", () => wrapper.classList.remove("logo-loaded"));
  if (image.complete && image.naturalWidth) showLogo();
});

function buildMarkers() {
  markerContainer.innerHTML = "";
  sceneKeys.forEach((key, index) => {
    const scene = scenes[key];
    const button = document.createElement("button");
    button.className = "camera-marker";
    button.type = "button";
    button.style.left = `${scene.planPosition.x}%`;
    button.style.top = `${scene.planPosition.y}%`;
    button.setAttribute("aria-label", `Open ${scene.title}`);
    button.innerHTML = `<span class="marker-core"> <svg width="70%" height="70%" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
 <path d="M2.42012 12.7132C2.28394 12.4975 2.21584 12.3897 2.17772 12.2234C2.14909 12.0985 2.14909 11.9015 2.17772 11.7766C2.21584 11.6103 2.28394 11.5025 2.42012 11.2868C3.54553 9.50484 6.8954 5 12.0004 5C17.1054 5 20.4553 9.50484 21.5807 11.2868C21.7169 11.5025 21.785 11.6103 21.8231 11.7766C21.8517 11.9015 21.8517 12.0985 21.8231 12.2234C21.785 12.3897 21.7169 12.4975 21.5807 12.7132C20.4553 14.4952 17.1054 19 12.0004 19C6.8954 19 3.54553 14.4952 2.42012 12.7132Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
 <path d="M12.0004 15C13.6573 15 15.0004 13.6569 15.0004 12C15.0004 10.3431 13.6573 9 12.0004 9C10.3435 9 9.0004 10.3431 9.0004 12C9.0004 13.6569 10.3435 15 12.0004 15Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
 </svg></span>`;
    // <span class="marker-label">${scene.title.split("/ ")[1].toUpperCase()}</span>
    button.addEventListener("click", () => openScene(key));
    markerContainer.appendChild(button);
  });
}

function makePannellumScenes() {
  const config = {};
  for (const [key, scene] of Object.entries(scenes)) {
    config[key] = {
      type: "equirectangular",
      panorama: scene.image,
      autoLoad: true,
      hfov: scene.initialView.hfov,
      yaw: scene.initialView.yaw,
      pitch: scene.initialView.pitch,
      hotSpots: scene.hotspots.map(h => ({
        pitch: h.pitch,
        yaw: h.yaw,
        type: "scene",
        text: h.text,
        sceneId: h.target,
        cssClass: `scene-target-${h.target}`
      }))
    };
    // console.log(config[key]);
  }
  return config;
}

function openScene(key) {
  const marker = markerContainer.querySelector(`[aria-label="Open ${scenes[key].title}"]`);
  if (marker) {
    const frameBounds = planFrame.getBoundingClientRect();
    const markerBounds = marker.getBoundingClientRect();
    const originX = ((markerBounds.left + markerBounds.width / 2 - frameBounds.left) / frameBounds.width) * 100;
    const originY = ((markerBounds.top + markerBounds.height / 2 - frameBounds.top) / frameBounds.height) * 100;
    planFrame.style.transformOrigin = `${originX}% ${originY}%`;
    if (!reducedMotion.matches) {
      planFrame.classList.add("plan-zooming");
      planFrame.style.transform = "scale(2.35)";
      planStage.style.opacity = "0.72";
    }
  }
  document.body.classList.add("viewer-open");
  tourScreen.classList.add("viewer-fullscreen", "is-entering");
  window.setTimeout(() => tourScreen.classList.remove("is-entering"), reducedMotion.matches ? 120 : 450);
  currentScene = key;
  tourScreen.classList.remove("hidden");
  updateTourLabels();

  if (!viewer) {
    viewer = pannellum.viewer("panorama", {
      default: {
        firstScene: key,
        sceneFadeDuration: 0,
        autoLoad: true,
        showControls: true,
        showFullscreenCtrl: true,
        compass: false
      },
      scenes: makePannellumScenes()
    });
    viewer.on("scenechange", sceneKey => {
      currentScene = sceneKey;
      updateTourLabels();
    });
  } else {
    const view = { yaw: viewer.getYaw(), pitch: viewer.getPitch(), hfov: viewer.getHfov() };
    viewer.loadScene(key, view.pitch, view.yaw, view.hfov);
  }
  window.setTimeout(() => viewer && viewer.resize(), 50);
}

function updateTourLabels() {
  document.getElementById("scene-title").textContent = scenes[currentScene].title;
}

document.getElementById("home-button").addEventListener("click", event => {
  event.preventDefault();
  closeViewer();
  history.pushState({}, "", "/");
});

function closeViewer() {
  tourScreen.classList.add("is-leaving");
  const duration = reducedMotion.matches ? 120 : 820;
  planScreen.classList.remove("hidden");
  planFrame.style.transform = "";
  planStage.style.opacity = "";
  window.setTimeout(() => {
  tourScreen.classList.add("hidden");
  tourScreen.classList.remove("viewer-fullscreen", "is-leaving");
  document.body.classList.remove("viewer-open");
  planFrame.style.transform = "";
  planFrame.style.transformOrigin = "";
  planFrame.classList.remove("plan-zooming");
  planStage.style.opacity = "";
  fitPlanToStage();
  }, duration);
}

buildMarkers();

window.addEventListener("resize", () => { if (viewer && !tourScreen.classList.contains("hidden")) viewer.resize(); });
window.addEventListener("orientationchange", () => {
  window.setTimeout(() => {
    fitPlanToStage();
    if (viewer) viewer.resize();
  }, 100);
});


// document.getElementById("panorama").addEventListener("click", (event) => {

//   const coords = viewer.mouseEventToCoords(event);

//   const pitch = coords[0];
//   const yaw = coords[1];

//   console.log({
//     pitch: pitch.toFixed(2),
//     yaw: yaw.toFixed(2)
//   });

// });
