/**
 * Utility functions for formatting and DOM manipulation
 */

/**
 * Format date to relative time (ex: "Il y a 2 jours")
 * @param {string|Date} date 
 * @returns {string}
 */
export const formatDateRelative = (date) => {
    const now = new Date();
    const then = new Date(date);
    const diffInSeconds = Math.floor((now - then) / 1000);

    const rtf = new Intl.RelativeTimeFormat('fr', { numeric: 'auto' });

    if (diffInSeconds < 60) return "À l'instant";
    if (diffInSeconds < 3600) return rtf.format(-Math.floor(diffInSeconds / 60), 'minute');
    if (diffInSeconds < 86400) return rtf.format(-Math.floor(diffInSeconds / 3600), 'hour');
    if (diffInSeconds < 2592000) return rtf.format(-Math.floor(diffInSeconds / 86400), 'day');

    return then.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
};

/**
 * Debounce function to limit execution frequency
 */
export const debounce = (func, wait) => {
    let timeout;
    return (...args) => {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    };
};

/**
 * Get initials from a username for default avatar
 * @param {string} username 
 * @returns {string}
 */
export const getInitials = (username) => {
    if (!username) return '?';
    return username.charAt(0).toUpperCase();
};

/**
 * Sanitize HTML to prevent XSS (Basic version)
 */
export const sanitize = (str) => {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
};
