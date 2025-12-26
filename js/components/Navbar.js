import { isLoggedIn, getUser, logout } from '../utils/auth.js';
import { getInitials } from '../utils/helpers.js';

/**
 * Navbar Component (Robust & Corrected)
 */
const Navbar = {
    render: () => {
        const user = getUser();
        const authenticated = isLoggedIn() && user !== null;

        return `
            <nav class="fixed top-0 left-0 right-0 h-16 z-[100] border-b shadow-sm" style="background-color: var(--bg-secondary); border-color: var(--border-color)">
                <div class="container mx-auto px-4 h-full flex items-center justify-between">
                    <!-- Logo & Navigation -->
                    <div class="flex items-center gap-6 md:gap-10">
                        <a href="#/" class="text-2xl font-black tracking-tighter" style="color: var(--text-primary)">05social</a>
                        <div class="hidden sm:flex items-center gap-6">
                            <a href="#/" class="hover:text-gray-900 font-bold text-sm transition-colors" style="color: var(--text-secondary)">ACCUEIL</a>
                            ${authenticated ? `<a href="#/profile/${user.username}" class="hover:text-gray-900 font-bold text-sm transition-colors" style="color: var(--text-secondary)">PROFIL</a>` : ''}
                        </div>
                    </div>

                    <!-- User Actions -->
                    <div class="flex items-center gap-4">
                        ${authenticated ? `
                            <div class="flex items-center gap-4">
                                <div class="flex items-center gap-2 pr-2 border-r hidden md:flex" style="border-color: var(--border-color)">
                                    <div class="w-8 h-8 rounded-full overflow-hidden border" style="background-color: var(--bg-primary); border-color: var(--border-color)">
                                        ${user.avatar ? `<img src="${user.avatar}" class="w-full h-full object-cover">` : `<div class="w-full h-full flex items-center justify-center text-[10px] font-bold text-gray-400 bg-gray-200">${getInitials(user.username)}</div>`}
                                    </div>
                                    <span class="font-bold text-sm" style="color: var(--text-primary)">@${user.username}</span>
                                </div>
                                <button id="logout-btn" class="px-4 py-1.5 border-2 border-red-500 text-red-500 rounded-lg text-xs font-black uppercase hover:bg-red-500 hover:text-white transition-all">
                                    Logout
                                </button>
                            </div>
                        ` : `
                            <div class="flex gap-2">
                                <a href="#/login" class="px-4 py-2 text-xs font-black uppercase" style="color: var(--text-secondary)">Login</a>
                                <a href="#/register" class="px-5 py-2 text-xs font-black bg-gray-900 text-white rounded-lg hover:bg-black uppercase tracking-wider">Register</a>
                            </div>
                        `}
                    </div>
                </div>
            </nav>
        `;
    },

    afterRender: () => {
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', (e) => {
                e.preventDefault();
                logout();
            });
        }
    }
};

export default Navbar;
