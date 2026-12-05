VIRTUAL SITE TOUR — QUICK START

WHAT'S INCLUDED
- index.html: website structure
- style.css: dark visual style and floating site-plan animation
- script.js: camera markers, panorama scenes and navigation
- assets/: add your own site plan and panorama images here

ADD YOUR IMAGES
1. Put your rendered top view in: assets/site-plan.jpg
2. Put your 360 equirectangular panorama images in:
   assets/panoramas/entrance.jpg
   assets/panoramas/lobby.jpg
   assets/panoramas/garden.jpg
3. Keep the filenames the same, or edit the image paths in script.js.

IMPORTANT PANORAMA FORMAT
Use full 360-degree equirectangular images, ideally 2:1 aspect ratio
(for example 6000 x 3000 pixels). Ordinary wide perspective renders
will not wrap correctly as a 360 panorama.

POSITION THE CAMERA MARKERS
Open script.js and edit planPosition for each scene:
  planPosition: { x: 24, y: 66 }
x = percentage from the left edge (0 to 100)
y = percentage from the top edge (0 to 100)

CONNECT WALKTHROUGH PATHS
Each scene has a hotspots array. Set target to the exact scene key
you want to open when a user clicks that directional hotspot.
Adjust pitch and yaw to place the arrow in the correct direction
inside that panorama. These angles need tuning for each render.

RUN LOCALLY
- Open the folder in VS Code.
- Use the Live Server extension, or run:
  python -m http.server 8000
- Visit http://localhost:8000

HOSTING
Upload the folder to a GitHub repository and enable GitHub Pages,
or import the folder/repository into Vercel.

STATIC SITE NOTE
No database or backend is used. Pannellum and its CSS are loaded from
a public CDN, so the viewer needs an internet connection when opened.
Google Fonts are also loaded online; the site remains usable with
system-font fallback if they do not load.

This is a starter template. Replace the placeholder images and tune
camera coordinates and hotspot angles to match your actual project.
