const lines = document.querySelector('.lines');
const navMenu = document.querySelector('.nav-menu');
const mobileQuery = window.matchMedia('(max-width: 768px)');

function isOpen() {
    return navMenu.classList.contains('active');
}

function setMenu(open) {
    lines.classList.toggle('active', open);
    navMenu.classList.toggle('active', open);
    lines.setAttribute('aria-expanded', String(open));
    lines.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

lines.addEventListener('click', () => {
    setMenu(!isOpen());
});

// Close the menu once a link is chosen.
navMenu.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
});

// Esc closes the menu and gives focus back to the toggle button.
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
        setMenu(false);
        lines.focus();
    }
});

// A click outside the navbar closes the menu.
document.addEventListener('click', (event) => {
    if (isOpen() && !event.target.closest('.navbar')) {
        setMenu(false);
    }
});

// Leaving the mobile layout resets the menu, so it never comes back open by itself.
mobileQuery.addEventListener('change', (event) => {
    if (!event.matches) {
        setMenu(false);
    }
});
