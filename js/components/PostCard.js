import { formatDateRelative, getInitials } from '../utils/helpers.js';

/**
 * PostCard Component (Tarmeez/Screenshot Style)
 */
const PostCard = {
    render: (post) => {
        const { id, content, image, user, createdAt, commentsCount, tags } = post;

        // Default tags if none exist
        const displayTags = tags || ['social', 'cool'];

        return `
            <article class="rounded-lg border shadow-sm overflow-hidden mb-8 bg-[var(--bg-secondary)] border-[var(--border-color)]" data-aos="fade-up">
                <!-- Header -->
                <div class="px-5 py-4 border-b flex items-center gap-3 border-[var(--border-color)]">
                    <div class="w-10 h-10 avatar-placeholder border-2 border-white shadow-sm ring-1 ring-gray-100 flex-shrink-0">
                        ${user.avatar ? `<img src="${user.avatar}" class="w-full h-full object-cover rounded-full" alt="${user.username}">` : getInitials(user.username)}
                    </div>
                    <div>
                        <h4 class="font-bold leading-tight" style="color: var(--text-primary)">@${user.username}</h4>
                    </div>
                </div>

                <!-- Main Content Body -->
                <div class="p-5 space-y-4">
                    <!-- Image -->
                    ${image ? `
                        <div class="relative w-full rounded-md overflow-hidden bg-gray-50 aspect-video">
                            <img 
                                src="${image}" 
                                class="w-full h-full object-cover" 
                                alt="Post content"
                            >
                        </div>
                    ` : ''}

                    <!-- Date -->
                    <p class="text-[11px] font-medium" style="color: var(--text-secondary)">${formatDateRelative(createdAt)}</p>

                    <!-- Caption -->
                    <p class="text-sm leading-relaxed font-normal" style="color: var(--text-primary)">${content}</p>

                    <!-- Divider -->
                    <hr style="border-color: var(--border-color)">

                    <!-- Actions & Stats -->
                    <div class="flex items-center gap-4 text-sm font-medium">
                        <a href="#/post/${id}" class="flex items-center gap-1.5 transition-colors cursor-pointer" style="color: var(--text-secondary)" onmouseover="this.style.color='var(--text-primary)'" onmouseout="this.style.color='var(--text-secondary)'">
                            <i class="fa-solid fa-pen text-xs"></i>
                            <span>(${commentsCount || 0}) Comments</span>
                        </a>
                        <div class="flex gap-2">
                            ${displayTags.map(tag => `
                                <span class="px-3 py-1 bg-gray-500 text-white rounded-full text-[10px] font-bold uppercase tracking-wider">${tag}</span>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </article>
        `;
    },

    afterRender: () => {
        // Any post-specific logic
    }
};

export default PostCard;
