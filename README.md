# V Films Landing Page & Contact Form

This repository contains a single‑page, responsive web application built with **React** and plain HTML/CSS.  The goal of the assignment was to recreate a home page from a provided Figma design and integrate a contact form with a back‑end API.  The final page features a pastel‑peach theme with Indian‑inspired ornamental patterns, a series of informational sections and a fully functional contact form.

## Features

* **Self‑contained React app** – Uses React (UMD build) and ReactDOM bundled locally so there are **no external dependencies** or build steps.  Simply open `index.html` in a modern browser and the app will run completely offline.
* **Responsive layout** – The page adapts gracefully to mobile, tablet, mini‑desktop and desktop breakpoints.  Sections stack or align side‑by‑side depending on the screen width while preserving the design’s visual identity.
* **Themed hero, about, services and portfolio sections** – The hero introduces the site with a headline and call‑to‑action.  An “About Us” section summarizes the studio’s story and displays key statistics.  The services section uses three cards to highlight film production, branding and creative consultancy.  A simple portfolio grid hints at showcasing past work.  These sections are framed with thin orange borders and decorated with corner patterns extracted from the Figma design.
* **Figma‑inspired contact section** – The contact area contains a white card with decorative top‑right and bottom‑left motifs, a short invitation (“Ready to bring your vision to life?”) and the contact form itself.  A brief explanatory paragraph and three coloured dots on the left balance the form on the right.
* **Form fields and validation** – Users can submit their **Name**, **Email**, **Phone** and **Message**.  The form prevents empty submissions, checks that an email address looks valid and displays inline error messages when necessary.  A response message appears after submission.
* **API integration** – On success, the form posts data to the provided endpoint (`https://vernanbackend.ezlab.in/api/contact-us/`) using HTTP POST with JSON.  A success or error message from the server is displayed accordingly.  A Postman collection (`postman_collection.json`) is included for testing.

## Running the app

No installation or build tools are required.  Download or clone this repository and open `index.html` in your preferred web browser.  The page loads React and ReactDOM from local files in the `lib` folder and uses vanilla JavaScript (no JSX) to define the contact form component.

## Postman collection

The `postman_collection.json` file contains the HTTP POST request used by the contact form.  Import this collection into Postman to experiment with the API endpoint and view the expected request/response format.

## Notes

* The ornamental patterns used in the hero, portfolio and contact sections were cropped from the provided Figma mock‑ups and included in the `assets` folder.  They are overlaid using absolutely positioned backgrounds to approximate the original design.
* If you wish to extend this site or customise its colours and layout, all styles are contained in `styles.css`.  Because the project does not rely on a build pipeline, any modern JavaScript additions can be made directly in `app.js`.
