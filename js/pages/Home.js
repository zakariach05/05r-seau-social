import PostCard from '../components/PostCard.js';
import { postService } from '../api/postService.js';
import { isLoggedIn, getUser } from '../utils/auth.js';
import { getInitials } from '../utils/helpers.js';
import Toast from '../components/Toast.js';

const Home = {
    render: async () => {
        const user = getUser();
        const authenticated = isLoggedIn() && user !== null;

        return `
            <div class="max-w-3xl mx-auto space-y-6">
                <!-- Top Section (Create or Login) -->
                ${authenticated ? `
                <section class="bg-white rounded-xl border border-gray-200 shadow-sm p-6" data-aos="fade-down">
                    <div class="flex gap-4">
                        <div class="w-12 h-12 bg-gray-100 rounded-full flex-shrink-0 overflow-hidden border border-gray-100 flex items-center justify-center">
                            ${user.avatar ? `<img src="${user.avatar}" class="w-full h-full object-cover">` : `<span class="font-bold text-gray-400">${getInitials(user.username)}</span>`}
                        </div>
                        <div class="flex-grow space-y-4">
                            <textarea id="post-content" class="w-full bg-gray-50 border border-gray-100 rounded-xl p-4 text-gray-700 resize-none focus:outline-none focus:ring-2 focus:ring-gray-200 transition-all" placeholder="Quoi de neuf, ${user.username} ?" rows="3"></textarea>
                            
                            <div class="flex items-center justify-between">
                                <label class="flex items-center gap-2 text-primary-500 hover:bg-red-50 px-4 py-2 rounded-lg cursor-pointer transition-all font-bold text-sm">
                                    <i class="fa-solid fa-image"></i>
                                    <span>Photo</span>
                                    <input type="file" id="post-image-input" class="hidden" accept="image/*">
                                </label>
                                <button id="submit-post-btn" class="px-8 py-2.5 rounded-xl bg-primary-500 text-white font-bold shadow-lg hover:bg-primary-200 transition-all active:scale-95">
                                    Publier
                                </button>
                            </div>

                            <!-- Preview at bottom -->
                            <div id="image-preview-container" class="hidden relative mt-2 rounded-lg overflow-hidden border border-gray-100 shadow-sm bg-gray-50">
                                <img id="post-image-preview" src="#" class="w-full h-auto max-h-80 object-contain">
                                <button id="remove-image-btn" class="absolute top-2 right-2 w-8 h-8 bg-black/60 text-white rounded-full flex items-center justify-center hover:bg-black transition-all">
                                    <i class="fa-solid fa-xmark"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                </section>
                ` : `
                <section class="bg-white rounded-xl border border-gray-200 shadow-sm p-10 text-center" data-aos="fade-down">
                    <h2 class="text-2xl font-black text-gray-900 mb-2">Bienvenue sur 05social</h2>
                    <p class="text-gray-500 mb-8">Connectez-vous pour commencer à partager vos pensées.</p>
                    <div class="flex justify-center gap-4">
                        <a href="#/login" class="px-10 py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-black transition-all">Connexion</a>
                        <a href="#/register" class="px-10 py-3 border-2 border-gray-900 text-gray-900 rounded-xl font-bold hover:bg-gray-50 transition-all">S'inscrire</a>
                    </div>
                </section>
                `}

                <!-- Feed Header -->
                <div class="flex items-center justify-between pb-2">
                    <h3 class="text-xl font-black text-gray-900">Fil d'actualité</h3>
                    <div class="flex items-center gap-2">
                        <span id="live-indicator" class="hidden px-3 py-1 bg-green-100 text-green-600 rounded-full text-xs font-black uppercase animate-pulse">
                            <i class="fa-solid fa-circle text-[6px] mr-1"></i> Live
                        </span>
                        <button id="refresh-feed-btn" class="text-gray-400 hover:text-gray-900"><i class="fa-solid fa-rotate-right"></i></button>
                    </div>
                </div>

                <!-- Feed List -->
                <div id="posts-feed" class="space-y-6">
                    <!-- Initial Loading -->
                    <div class="animate-pulse space-y-6">
                        ${[1, 2].map(() => `
                            <div class="bg-white rounded-xl p-6 h-64 border border-gray-200">
                                <div class="flex gap-4 mb-4">
                                    <div class="w-10 h-10 bg-gray-200 rounded-full"></div>
                                    <div class="flex-grow space-y-2">
                                        <div class="h-4 bg-gray-200 rounded w-1/4"></div>
                                        <div class="h-3 bg-gray-200 rounded w-1/5"></div>
                                    </div>
                                </div>
                                <div class="h-32 bg-gray-100 rounded-lg"></div>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <!-- Infinite Scroll Trigger -->
                <div id="scroll-trigger" class="py-8 text-center">
                    <i class="fa-solid fa-spinner fa-spin text-gray-300 text-2xl"></i>
                </div>
            </div>
        `;
    },

    afterRender: async () => {
        const user = getUser();
        const authenticated = isLoggedIn() && user !== null;
        const feedContainer = document.getElementById('posts-feed');
        const liveIndicator = document.getElementById('live-indicator');
        const scrollTrigger = document.getElementById('scroll-trigger');

        let autoPostInterval = null;
        let displayedPostIds = new Set();
        let allPosts = [];

        // Initial load
        const loadPosts = async () => {
            try {
                allPosts = await postService.getAll();
                if (allPosts.length === 0) {
                    feedContainer.innerHTML = '<div class="text-center py-20 bg-white rounded-xl border border-dashed border-gray-200 text-gray-400 font-bold">Aucune publication pour le moment.</div>';
                    return;
                }

                // Show first 5 posts
                const initialPosts = allPosts.slice(0, 5);
                initialPosts.forEach(p => displayedPostIds.add(p.id));
                feedContainer.innerHTML = initialPosts.map(post => PostCard.render(post)).join('');
                PostCard.afterRender();
            } catch (err) {
                feedContainer.innerHTML = '<p class="text-center py-10 text-red-500 font-bold">Erreur de chargement.</p>';
            }
        };

        // Load more posts on scroll
        const loadMorePosts = () => {
            const remainingPosts = allPosts.filter(p => !displayedPostIds.has(p.id));

            if (remainingPosts.length === 0) {
                // Repeat from beginning
                displayedPostIds.clear();
                const nextBatch = allPosts.slice(0, 3);
                nextBatch.forEach(p => displayedPostIds.add(p.id));
                feedContainer.insertAdjacentHTML('beforeend', nextBatch.map(post => PostCard.render(post)).join(''));
            } else {
                const nextBatch = remainingPosts.slice(0, 3);
                nextBatch.forEach(p => displayedPostIds.add(p.id));
                feedContainer.insertAdjacentHTML('beforeend', nextBatch.map(post => PostCard.render(post)).join(''));
            }
            PostCard.afterRender();
        };

        // Infinite scroll observer
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                loadMorePosts();
            }
        }, { threshold: 0.5 });

        observer.observe(scrollTrigger);

        // Auto-generate posts every 3 seconds
        const startAutoPosting = () => {
            liveIndicator.classList.remove('hidden');
            autoPostInterval = setInterval(async () => {
                await postService.generateRandomPost();
                allPosts = await postService.getAll();

                // Add new post at the top
                const latestPost = allPosts[allPosts.length - 1];
                if (!displayedPostIds.has(latestPost.id)) {
                    displayedPostIds.add(latestPost.id);
                    feedContainer.insertAdjacentHTML('afterbegin', PostCard.render(latestPost));
                    PostCard.afterRender();

                    // Show toast notification
                    Toast.show('Nouvelle publication !', 'info');
                }
            }, 3000);
        };

        // Cleanup on page leave
        window.addEventListener('hashchange', () => {
            if (autoPostInterval) {
                clearInterval(autoPostInterval);
                observer.disconnect();
            }
        });

        if (authenticated) {
            const submitBtn = document.getElementById('submit-post-btn');
            const contentArea = document.getElementById('post-content');
            const imageInput = document.getElementById('post-image-input');
            const previewContainer = document.getElementById('image-preview-container');
            const previewImg = document.getElementById('post-image-preview');
            const removeImgBtn = document.getElementById('remove-image-btn');

            imageInput.addEventListener('change', (e) => {
                const file = e.target.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = (ev) => {
                        previewImg.src = ev.target.result;
                        previewContainer.classList.remove('hidden');
                    };
                    reader.readAsDataURL(file);
                }
            });

            removeImgBtn.addEventListener('click', () => {
                imageInput.value = '';
                previewContainer.classList.add('hidden');
            });

            submitBtn.addEventListener('click', async () => {
                const content = contentArea.value.trim();
                const hasImage = !previewContainer.classList.contains('hidden');

                if (!content && !hasImage) {
                    Toast.show('Publication vide !', 'warning');
                    return;
                }

                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>';

                try {
                    const formData = new FormData();
                    formData.append('content', content);
                    if (hasImage) formData.append('image_url', previewImg.src);

                    await postService.create(formData);
                    Toast.show('Publication partagée !', 'success');

                    contentArea.value = '';
                    previewContainer.classList.add('hidden');
                    imageInput.value = '';
                    await loadPosts();
                } catch (e) {
                    Toast.show('Erreur de publication', 'error');
                } finally {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = 'Publier';
                }
            });
        }

        await loadPosts();
        startAutoPosting();
    }
};

export default Home;
