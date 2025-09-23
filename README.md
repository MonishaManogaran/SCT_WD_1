🌐 Responsive Landing Page:

This is a responsive single-page landing website built using **HTML**, **CSS**, **Bootstrap**, and **JavaScript**. It includes smooth background transitions based on scroll and navigation interactions, making the user experience dynamic and engaging.

📌 Features:

-  Dynamic background color changes based on the visible section
-  URL hash navigation (e.g., `#about`, `#services`) with color updates
-  Responsive layout using **Bootstrap 4**
-  Scroll-based section detection using `getBoundingClientRect`
-  Clean and minimal UI for demonstration purposes

📌 Demo:
https://monishamanogaran.github.io/SCT_WD_1/


How It Works:

Each section of the page (#about, #services, etc.) is a full viewport height.

As you scroll, the script detects which section is currently visible and updates the background-color accordingly.

When you click on navbar links (with # anchors), the page scrolls to that section and immediately changes the background color using the hashchange event listener.

CSS transitions make the background color change smoothly.

Learning Outcomes:

DOM manipulation using JavaScript

Responsive design using Bootstrap grid system

Event handling (scroll, hashchange, DOMContentLoaded)

Working with getBoundingClientRect() for layout-aware scripting
