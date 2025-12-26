import { userService } from '../api/userService.js';
import { postService } from '../api/postService.js';
import PostCard from '../components/PostCard.js';
import { getInitials } from '../utils/helpers.js';
import Modal from '../components/Modal.js';
import Toast from '../components/Toast.js';
import Navbar from '../components/Navbar.js';

const Profile = {
    render: async (params) => {
        const username = params.username;

        return `
            <div class="max-w-4xl mx-auto space-y-8">
                <!-- Profile Header (Tarmeez Style) -->
                <header class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden" data-aos="fade-down">
                    <div class="h-32 bg-gray-50 border-b border-gray-100 flex items-center px-10">
                        <div class="flex items-center gap-6">
                            <div class="w-24 h-24 rounded-2xl bg-white border-2 border-primary-500 shadow-lg overflow-hidden flex-shrink-0 flex items-center justify-center">
                                <div id="prof-avatar-container" class="w-full h-full">
                                    <div class="w-full h-full flex items-center justify-center text-gray-300">
                                        <i class="fa-solid fa-spinner fa-spin"></i>
                                    </div>
                                </div>
                            </div>
                            <div class="space-y-1">
                                <h1 id="prof-name" class="text-3xl font-black text-gray-900 tracking-tight">@${username}</h1>
                                <p id="prof-bio" class="text-gray-500 text-sm">Chargement...</p>
                            </div>
                        </div>
                    </div>
                    <div class="px-10 py-4 flex justify-end bg-white">
                        <button id="edit-profile-trigger" class="hidden px-6 py-2 border-2 border-gray-900 rounded-lg text-sm font-black uppercase hover:bg-gray-900 hover:text-white transition-all">
                            Éditer le profil
                        </button>
                    </div>
                </header>

                <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <!-- Stats Sidebar -->
                    <aside class="space-y-6">
                        <div class="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                            <h3 class="font-black text-gray-900 uppercase text-xs tracking-widest mb-4">Statistiques</h3>
                            <div class="space-y-4">
                                <div class="flex justify-between items-center bg-gray-50 p-3 rounded-lg">
                                    <span class="text-xs font-bold text-gray-400">POSTS</span>
                                    <span class="text-xl font-black text-primary-500" id="stat-posts">0</span>
                                </div>
                                <div class="flex justify-between items-center bg-gray-50 p-3 rounded-lg">
                                    <span class="text-xs font-bold text-gray-400">FOLLOWERS</span>
                                    <span class="text-xl font-black text-gray-900">1.2k</span>
                                </div>
                            </div>
                        </div>
                    </aside>

                    <!-- User Posts -->
                    <div class="md:col-span-2 space-y-6" id="profile-posts">
                        <div class="animate-pulse space-y-6">
                            <div class="bg-white rounded-xl p-6 h-48 border border-gray-200"></div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    afterRender: async (params) => {
        const username = params.username;
        const avatarContainer = document.getElementById('prof-avatar-container');
        const bioText = document.getElementById('prof-bio');
        const postsContainer = document.getElementById('profile-posts');
        const statPosts = document.getElementById('stat-posts');
        const editTrigger = document.getElementById('edit-profile-trigger');

        const loadProfile = async () => {
            try {
                const user = await userService.getProfile(username);
                const currentUser = JSON.parse(localStorage.getItem('05social_user'));

                avatarContainer.innerHTML = user.avatar ? `<img src="${user.avatar}" class="w-full h-full object-cover">` : `<div class="w-full h-full flex items-center justify-center text-4xl font-black text-primary-500 bg-red-50">${getInitials(user.username)}</div>`;
                bioText.textContent = user.bio || "Aucune biographie disponible.";

                const allPosts = await postService.getAll();
                const userPosts = allPosts.filter(p => p.user.username === username);

                statPosts.textContent = userPosts.length;
                postsContainer.innerHTML = userPosts.length ?
                    userPosts.map(post => PostCard.render(post)).join('') :
                    '<div class="text-center py-20 bg-white rounded-xl border border-dashed border-gray-200 text-gray-400 font-bold">Cet utilisateur n\'a pas encore publié.</div>';

                if (currentUser && currentUser.username === username) {
                    editTrigger.classList.remove('hidden');
                }
                PostCard.afterRender();
            } catch (err) {
                postsContainer.innerHTML = '<p class="text-center py-10 text-red-500 font-bold">Erreur de chargement du profil.</p>';
            }
        };

        if (editTrigger) {
            editTrigger.addEventListener('click', () => {
                const user = JSON.parse(localStorage.getItem('05social_user'));
                const modalHtml = `
                    <div class="space-y-4">
                        <div class="space-y-2">
                            <label class="text-xs font-black text-gray-400 uppercase tracking-widest">Ma Biographie</label>
                            <textarea id="edit-bio" class="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 outline-none focus:ring-2 focus:ring-gray-200" rows="3">${user.bio || ''}</textarea>
                        </div>
                        <div class="space-y-2">
                            <label class="text-xs font-black text-gray-400 uppercase tracking-widest">Ma Photo de Profil</label>
                            <div class="flex items-center gap-6">
                                <div id="edit-avatar-preview" class="w-20 h-20 rounded-2xl overflow-hidden border-2 border-primary-500 bg-gray-50 flex items-center justify-center shadow-md">
                                    ${user.avatar ? `<img src="${user.avatar}" class="w-full h-full object-cover">` : `<span class="text-2xl font-black text-primary-500">${getInitials(user.username)}</span>`}
                                </div>
                                <label class="flex-grow flex flex-col items-center justify-center px-4 py-4 border-2 border-dashed border-gray-200 rounded-xl hover:bg-gray-50 cursor-pointer transition-all border-primary-100">
                                    <i class="fa-solid fa-cloud-arrow-up text-primary-500 mb-1"></i>
                                    <span class="text-[10px] font-black text-gray-500 uppercase">Choisir une image sur mon PC</span>
                                    <input type="file" id="edit-avatar-file" class="hidden" accept="image/*">
                                </label>
                            </div>
                        </div>
                        <button id="save-profile-btn" class="w-full py-4 bg-gray-900 text-white rounded-xl font-black uppercase tracking-widest shadow-xl hover:bg-black transition-all mt-4">
                            Sauvegarder les modifications
                        </button>
                    </div>
                `;

                const existingModal = document.querySelector('.modal-overlay');
                if (existingModal) existingModal.remove();

                const modalWrapper = document.createElement('div');
                modalWrapper.innerHTML = Modal.render('Mon Profil', modalHtml);
                document.body.appendChild(modalWrapper.firstElementChild);

                const fileInput = document.getElementById('edit-avatar-file');
                const preview = document.getElementById('edit-avatar-preview');
                let newAvatarData = user.avatar;

                fileInput.addEventListener('change', (e) => {
                    const file = e.target.files[0];
                    if (file) {
                        const reader = new FileReader();
                        reader.onload = (ev) => {
                            newAvatarData = ev.target.result;
                            preview.innerHTML = `<img src="${newAvatarData}" class="w-full h-full object-cover">`;
                        };
                        reader.readAsDataURL(file);
                    }
                });

                document.getElementById('close-modal').onclick = () => Modal.close();
                document.getElementById('save-profile-btn').onclick = async () => {
                    const btn = document.getElementById('save-profile-btn');
                    btn.disabled = true;
                    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>';

                    const bio = document.getElementById('edit-bio').value;
                    try {
                        await userService.updateProfile({ bio, avatar: newAvatarData });
                        Toast.show('Profil mis à jour !', 'success');
                        Modal.close();
                        await loadProfile();
                        // Refresh navbar
                        document.getElementById('navbar-container').innerHTML = Navbar.render();
                        Navbar.afterRender();
                    } catch (e) {
                        Toast.show('Erreur de mise à jour', 'error');
                        btn.disabled = false;
                        btn.innerHTML = 'Sauvegarder';
                    }
                };
            });
        }

        await loadProfile();
    }
};

export default Profile;
