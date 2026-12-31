# 📱 JavaScript Mobile Menu

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![No dependencies](https://img.shields.io/badge/dependencies-none-lightgrey?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)

**JavaScript Mobile Menu** is a small, **responsive navigation bar** written in plain **HTML, CSS and JavaScript**. On desktop the links sit in one row; below **768 px** they fold into a hamburger button that slides a full-width menu in from the left and morphs into an ✕. It is keyboard- and screen-reader-friendly, has no dependencies and no build step — copy three files into your site and you have a working header.

![JavaScript Mobile Menu on mobile, menu open](./screenshots/mobile-open.jpg)

## 📑 Table of Contents

- [Features](#-features)
- [Screenshots](#-screenshots)
- [How to Use](#-how-to-use)
- [Getting Started](#️-getting-started)
- [Project Structure](#-project-structure)
- [Technologies Used](#-technologies-used)
- [Contributing](#-contributing)
- [License](#-license)
- [Connect with Me](#-connect-with-me)

## 🚀 Features

- 🖥️ **Desktop row, mobile drawer** — one markup, two layouts switched by a single media query (`max-width: 768px`).
- 🍔 **Animated hamburger** — the three lines turn into an ✕ when the menu is open.
- ↔️ **Slide-in panel** — the menu slides in from the left under the navbar with a soft shadow.
- 📌 **Sticky header** — the navbar stays at the top while the page scrolls; anchor links land below it (`scroll-margin-top`).
- ✅ **Closes when it should** — after a link is chosen, on **Esc**, on a click outside the navbar, and when the window grows back to desktop size.
- ♿ **Accessible** — the toggle is a real `<button>` with `aria-expanded`, `aria-controls` and an "Open menu / Close menu" label; Esc returns focus to it; hidden links are skipped by the Tab key; visible focus rings.
- 🌀 **Respects reduced motion** — animations and smooth scrolling turn off under `prefers-reduced-motion`.
- 🪶 **Zero dependencies** — about 45 lines of JavaScript, no framework, no build tools.

## 👀 Screenshots

### 💻 Desktop

![Desktop navbar](./screenshots/desktop.jpg)

### 📱 Mobile

| Menu closed | Menu open |
| :---: | :---: |
| <img src="./screenshots/mobile-closed.jpg" alt="Mobile, menu closed" width="260"> | <img src="./screenshots/mobile-open.jpg" alt="Mobile, menu open" width="260"> |

## 🧭 How to Use

### Try it

| Action | Result |
| --- | --- |
| Make the window narrower than 768 px | The links hide and the hamburger button appears |
| Click / tap the hamburger (or **Tab** to it and press **Enter** / **Space**) | The menu slides in and the icon becomes ✕ |
| Choose a link | The page scrolls to that section and the menu closes |
| Press **Esc** or click outside the navbar | The menu closes |
| Widen the window back to desktop | The menu resets to closed |

### Add it to your own site

1. Copy `src/css/style.css` and `src/js/script.js` into your project and link them:

   ```html
   <link rel="stylesheet" href="./src/css/style.css">
   ...
   <script src="./src/js/script.js"></script>
   ```

2. Paste the header markup and edit the links:

   ```html
   <header class="header">
       <nav class="navbar" aria-label="Main navigation">
           <a href="./" class="nav-logo">Your Brand</a>
           <ul class="nav-menu" id="nav-menu">
               <li class="nav-item"><a href="#services" class="nav-link">Services</a></li>
               <li class="nav-item"><a href="#contact" class="nav-link">Contact</a></li>
           </ul>
           <button type="button" class="lines" aria-controls="nav-menu" aria-expanded="false" aria-label="Open menu">
               <span class="line"></span>
               <span class="line"></span>
               <span class="line"></span>
           </button>
       </nav>
   </header>
   ```

3. Give each `#anchor` a matching `id` on your page (the `<main>` sections in `index.html` are only a demo).

### Customize

| What | Where |
| --- | --- |
| Brand / hover colour (`#482ff7`) | `.nav-logo`, `.nav-link:hover` in `style.css` |
| Breakpoint | `@media only screen and (max-width: 768px)` in `style.css` **and** `matchMedia('(max-width: 768px)')` in `script.js` |
| Slide speed | `transition: left 300ms, visibility 300ms` on `.nav-menu` |
| Font | the Google Fonts `@import` at the top of `style.css` |

## 🛠️ Getting Started

### Requirements

- Any modern browser (Chrome, Firefox, Safari, Edge)
- Internet access only for the Roboto web font (the menu works without it)

### 1️⃣ Clone the repository

```bash
git clone https://github.com/Iqbolshoh/javascript-mobile-menu.git
cd javascript-mobile-menu
```

### 2️⃣ Open it

Double-click `index.html`, or serve the folder locally:

```bash
python3 -m http.server 8000
```

### 3️⃣ View it in your browser

<http://localhost:8000> — then shrink the window (or open DevTools' device toolbar) to see the mobile menu.

## 📂 Project Structure

```
javascript-mobile-menu/
├── index.html          # Navbar markup + demo sections for the menu links
├── src/
│   ├── css/style.css   # Layout, sticky header, 768 px breakpoint, slide-in and hamburger animation
│   └── js/script.js    # Toggle, aria-expanded, close on link / Esc / outside click / resize
├── screenshots/        # Images used in this README
├── favicon.ico
└── LICENSE
```

## 🖥 Technologies Used

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Google Fonts](https://img.shields.io/badge/Google_Fonts-4285F4?style=for-the-badge&logo=googlefonts&logoColor=white)

## 🤝 Contributing

Contributions are welcome! Some ideas:

- highlight the link of the section currently in view (IntersectionObserver);
- a dark mode with `prefers-color-scheme`;
- dropdown sub-menus that also work on touch;
- trap focus inside the open menu and lock page scrolling behind it;
- a right-side or full-screen overlay variant.

1. Fork the repository.
2. Create a branch: `git checkout -b feature/my-idea`.
3. Commit your changes: `git commit -m "Add my idea"`.
4. Push the branch and open a pull request.

## 📜 License

This project is open-source and available under the [MIT License](./LICENSE).

## 📬 Connect with Me

💬 I love meeting new people and discussing tech, business, and creative ideas. Let's connect! You can reach me on these platforms:

<div align="center">

[![Website](https://img.shields.io/badge/Website-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://iqbolshoh.uz)
[![Gmail](https://img.shields.io/badge/Gmail-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:iilhomjonov777@gmail.com)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/iqbolshoh)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/iqbolshoh)
[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/+998997799333)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/998997799333)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://instagram.com/iqbolshoh.dev)
[![X](https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/iqbolshoh_dev)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@iqbolshoh_dev)

</div>
