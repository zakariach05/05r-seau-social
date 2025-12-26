/**
 * Simple Modal Component
 */
const Modal = {
    render: (title, content, actionBtnText = 'Valider') => {
        return `
            <div id="modal-overlay" class="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4 fade-in">
                <div class="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden scale-in">
                    <div class="px-6 py-4 flex items-center justify-between border-b border-gray-100">
                        <h3 class="text-xl font-bold text-gray-900">${title}</h3>
                        <button id="close-modal" class="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors">
                            <i class="fa-solid fa-xmark text-gray-500"></i>
                        </button>
                    </div>
                    <div class="p-6">
                        ${content}
                    </div>
                </div>
            </div>
        `;
    },

    close: () => {
        const modal = document.getElementById('modal-overlay');
        if (modal) modal.remove();
    }
};

export default Modal;
