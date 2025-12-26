import Navbar from './components/Navbar.js';
import Home from './pages/Home.js';
import Auth from './pages/Auth.js';
import Profile from './pages/Profile.js';
import SinglePost from './pages/SinglePost.js';

/**
 * SPA Router
 */
const routes = {
    '/': Home,
    '/login': Auth,
    '/register': Auth,
    '/profile/:username': Profile,
    '/post/:id': SinglePost,
};

/**
 * Parse current URL location to find matching route and parameters
 */
const parseLocation = () => {
    const hash = window.location.hash.slice(1).toLowerCase() || '/';

    // Find matching route with dynamic params
    for (const path in routes) {
        const pathParts = path.split('/');
        const hashParts = hash.split('/');

        if (pathParts.length !== hashParts.length) continue;

        const params = {};
        const isMatch = pathParts.every((part, i) => {
            if (part.startsWith(':')) {
                params[part.slice(1)] = hashParts[i];
                return true;
            }
            return part === hashParts[i];
        });

        if (isMatch) {
            return { route: routes[path], params };
        }
    }

    return { route: Home, params: {} }; // Default Home
};

/**
 * Main App Orchestrator
 */
const router = async () => {
    const navbarContainer = document.getElementById('navbar-container');
    const routerView = document.getElementById('router-view');

    // 1. Render Navigation
    navbarContainer.innerHTML = Navbar.render();
    Navbar.afterRender();

    // 2. Parse hash and find page
    const { route, params } = parseLocation();

    // 3. Smooth Transition Out
    routerView.classList.add('opacity-0');

    setTimeout(async () => {
        // 4. Render Page
        routerView.innerHTML = await route.render(params);
        if (route.afterRender) {
            await route.afterRender(params);
        }

        // 5. Initialize AOS for new elements
        AOS.init({
            duration: 800,
            once: true,
            offset: 50,
            easing: 'ease-out-cubic'
        });

        // 6. Smooth Transition In
        routerView.classList.remove('opacity-0');
        window.scrollTo(0, 0);
    }, 150);
};

// Listen to Hash changes
window.addEventListener('hashchange', router);

// Handle initial load
window.addEventListener('load', () => {
    router();
    initTheme();
    initScrollToTop();
});

/**
 * Theme Management
 */
const initTheme = () => {
    const themeToggle = document.getElementById('theme-toggle');
    const savedTheme = localStorage.getItem('05social_theme') || 'light';
    const icon = themeToggle.querySelector('i');

    // Apply saved theme
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(icon, savedTheme);

    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('05social_theme', newTheme);
        updateThemeIcon(icon, newTheme);

        // Add animation effect
        themeToggle.style.animation = 'none';
        setTimeout(() => {
            themeToggle.style.animation = '';
        }, 10);
    });
};

const updateThemeIcon = (icon, theme) => {
    if (theme === 'dark') {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
};

/**
 * Scroll to Top Button
 */
const initScrollToTop = () => {
    const scrollBtn = document.getElementById('scroll-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollBtn.classList.add('visible');
        } else {
            scrollBtn.classList.remove('visible');
        }
    });

    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
};

// Export router if needed
export default router;
