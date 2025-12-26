/**
 * Toast Component for notifications
 */
const Toast = {
    /**
     * Show a toast message
     * @param {string} message 
     * @param {string} type - 'success', 'error', 'info', 'warning'
     */
    show: (message, type = 'success') => {
        const container = document.getElementById('toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `slide-in-right flex items-center gap-3 px-6 py-4 rounded-2xl shadow-2xl glass-dark text-white border-l-4 pointer-events-auto min-w-[300px] mb-2`;

        const colors = {
            success: 'border-green-500',
            error: 'border-red-500',
            info: 'border-blue-500',
            warning: 'border-yellow-500'
        };

        const icons = {
            success: 'fa-circle-check text-green-500',
            error: 'fa-circle-exclamation text-red-500',
            info: 'fa-circle-info text-blue-500',
            warning: 'fa-triangle-exclamation text-yellow-500'
        };

        toast.classList.add(colors[type] || colors.info);

        toast.innerHTML = `
            <i class="fa-solid ${icons[type] || icons.info} text-xl"></i>
            <div class="flex-grow">
                <p class="text-sm font-semibold">${message}</p>
            </div>
            <button class="text-gray-400 hover:text-white transition-colors" onclick="this.parentElement.remove()">
                <i class="fa-solid fa-xmark"></i>
            </button>
        `;

        container.appendChild(toast);

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (toast.parentElement) {
                toast.classList.add('opacity-0', 'translate-x-full');
                toast.style.transition = 'all 0.5s ease-in';
                setTimeout(() => toast.remove(), 500);
            }
        }, 5000);
    }
};

export default Toast;
