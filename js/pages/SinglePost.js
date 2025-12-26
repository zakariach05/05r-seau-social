import { postService } from '../api/postService.js';
import { commentService } from '../api/commentService.js';
import PostCard from '../components/PostCard.js';
import { getInitials, formatDateRelative } from '../utils/helpers.js';
import { isLoggedIn, getUser } from '../utils/auth.js';
import Toast from '../components/Toast.js';

const SinglePost = {
    render: async (params) => {
        const postId = params.id;
        return `
            <div class="max-w-3xl mx-auto space-y-6">
                <!-- Back Button -->
                <a href="#/" class="inline-flex items-center gap-2 text-gray-500 hover:text-primary-500 font-bold transition-all group px-4 py-2 bg-white rounded-lg border border-gray-100 shadow-sm">
                    <i class="fa-solid fa-arrow-left group-hover:-translate-x-1 transition-transform"></i>
                    Retour au flux
                </a>

                <!-- Full Post -->
                <div id="post-detail-container">
                    <div class="animate-pulse bg-white rounded-xl h-64 border border-gray-200"></div>
                </div>

                <!-- Comments Section -->
                <div class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden" data-aos="fade-up">
                    <div class="px-6 py-4 border-b border-gray-50 bg-gray-50/50 flex justify-between items-center">
                        <h3 class="font-black text-gray-900 uppercase text-xs tracking-widest">Commentaires</h3>
                        <span id="comment-count-badge" class="bg-gray-100 text-gray-400 px-3 py-1 rounded-full text-[10px] font-black">0</span>
                    </div>
                    
                    <!-- Comment Form -->
                    ${isLoggedIn() ? `
                    <div class="p-6 border-b border-gray-50">
                        <div class="flex gap-4">
                            <div class="w-10 h-10 avatar-placeholder flex-shrink-0 text-sm">
                                ${getUser().avatar ? `<img src="${getUser().avatar}" class="w-full h-full object-cover rounded-full">` : getInitials(getUser().username)}
                            </div>
                            <div class="flex-grow">
                                <textarea id="comment-input" class="w-full bg-gray-50 border border-gray-100 rounded-xl p-4 text-sm text-gray-700 resize-none focus:ring-2 focus:ring-gray-200 transition-all outline-none" placeholder="Qu'en pensez-vous ?" rows="2"></textarea>
                                <div class="flex justify-end mt-2">
                                    <button id="submit-comment-btn" class="px-8 py-2.5 rounded-xl bg-primary-500 text-white text-xs font-black uppercase tracking-widest shadow-lg hover:bg-primary-200 transition-all active:scale-95">
                                        Publier mon commentaire
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    ` : `
                    <div class="p-8 text-center text-gray-400">
                        <p class="text-sm">Veuillez vous <a href="#/login" class="text-primary-500 font-bold underline">connecter</a> pour commenter.</p>
                    </div>
                    `}

                    <!-- Comments List -->
                    <div id="comments-list" class="divide-y divide-gray-50">
                        <div class="p-10 text-center">
                            <i class="fa-solid fa-spinner fa-spin text-gray-200 text-3xl"></i>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    afterRender: async (params) => {
        const postId = params.id;
        const postContainer = document.getElementById('post-detail-container');
        const commentsList = document.getElementById('comments-list');
        const countBadge = document.getElementById('comment-count-badge');
        const submitBtn = document.getElementById('submit-comment-btn');
        const commentInput = document.getElementById('comment-input');

        const loadContent = async () => {
            try {
                // Fetch Post from mock DB
                const allPosts = await postService.getAll();
                const post = allPosts.find(p => p.id == postId);

                if (!post) {
                    postContainer.innerHTML = `
                        <div class="bg-white p-10 text-center rounded-xl border border-gray-200">
                            <p class="text-gray-400 font-bold">Oups ! Cette publication n'existe plus.</p>
                            <a href="#/" class="inline-block mt-4 text-primary-500 underline">Retourner à l'accueil</a>
                        </div>
                    `;
                    return;
                }

                postContainer.innerHTML = PostCard.render(post);
                PostCard.afterRender();

                // Fetch real comments from mock DB
                const comments = await commentService.getByPostId(postId);
                countBadge.textContent = comments.length;

                if (comments.length === 0) {
                    commentsList.innerHTML = '<div class="p-12 text-center text-gray-400 font-medium">Aucun commentaire pour le moment. Soyez le premier !</div>';
                } else {
                    commentsList.innerHTML = comments.map(comment => `
                        <div class="p-6 flex gap-4 hover:bg-gray-50/50 transition-colors">
                            <div class="w-10 h-10 avatar-placeholder flex-shrink-0 text-xs">
                                ${comment.user.avatar ? `<img src="${comment.user.avatar}" class="w-full h-full object-cover rounded-full">` : getInitials(comment.user.username)}
                            </div>
                            <div class="flex-grow space-y-1">
                                <div class="flex items-center gap-2">
                                    <h5 class="font-black text-gray-900 text-sm">@${comment.user.username}</h5>
                                    <span class="text-[10px] text-gray-400 font-bold uppercase">${formatDateRelative(comment.createdAt)}</span>
                                </div>
                                <p class="text-sm text-gray-700 leading-relaxed">${comment.content}</p>
                            </div>
                        </div>
                    `).join('');
                }
            } catch (err) {
                console.error(err);
                postContainer.innerHTML = '<p class="text-red-500 font-bold p-4">Erreur lors de la récupération des données.</p>';
            }
        };

        if (submitBtn) {
            submitBtn.addEventListener('click', async () => {
                const content = commentInput.value.trim();
                if (!content) {
                    Toast.show('Le commentaire ne peut pas être vide', 'warning');
                    return;
                }

                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>';

                try {
                    await commentService.create(postId, content);
                    Toast.show('Commentaire ajouté avec succès !', 'success');
                    commentInput.value = '';
                    await loadContent();
                } catch (err) {
                    Toast.show('Erreur lors de l\'envoi du commentaire', 'error');
                } finally {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = 'Publier mon commentaire';
                }
            });
        }

        await loadContent();
    }
};

export default SinglePost;
