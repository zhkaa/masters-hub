# Masters Hub

**Talent and portfolio platform**

[![Live demo](https://img.shields.io/badge/Live_demo-open-2ea44f?style=for-the-badge)](https://zhkaa.github.io/masters-hub/)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-1572B6?style=for-the-badge&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

[![Masters Hub on desktop](docs/desktop.png)](https://zhkaa.github.io/masters-hub/)

## About

A one-page site for a fictional platform where specialists show their skills and employers find them.
Built from a Figma design without frameworks or a build step.

**Demo:** https://zhkaa.github.io/masters-hub/

## Features

- Specialist cards filtered by profession
- Endless strip of hero photos
- Portfolio slider with a video dialog
- Client reviews and FAQ accordion
- Mobile menu
- Forms with native validation, ready to send JSON to a backend
- Responsive layout from phones to wide monitors
- Respects `prefers-reduced-motion`

## Screenshots

### Mobile

![Mobile version](docs/mobile.png)

<details>
<summary><b>Full page</b></summary>

![Full page](docs/full-page.jpg)

</details>

## Tech

- Semantic HTML5
- CSS custom properties, Grid and Flexbox, BEM naming
- Vanilla JavaScript, one small file per component
- Local fonts: General Sans, Manrope

## Structure

```
masters-hub/
├── index.html
├── css/
│   ├── main.css        entry point, imports the rest
│   ├── base/           variables, reset, fonts, typography
│   ├── layout/         header, footer, container
│   ├── components/     buttons, cards, forms
│   └── sections/       one file per page section
├── js/components/      one file per interactive component
├── assets/             fonts, icons, images
└── docs/               screenshots for this README
```

## Run locally

```bash
git clone https://github.com/zhkaa/masters-hub.git
```

Open `index.html` in a browser. Nothing to install.

To make the forms send data, put the address of your backend into `data-endpoint` in `index.html`.
In the demo nothing is sent.

## Credits

Design: “Online Education Website Landing Page” from Figma Community.
The company, people and texts on the page are fictional demo content.
