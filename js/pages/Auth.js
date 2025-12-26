import { authService } from '../api/authService.js';
import Toast from '../components/Toast.js';

const Auth = {
    render: () => {
        return `
            <div class="max-w-md mx-auto my-12" data-aos="zoom-in">
                <div class="bg-white rounded-[2rem] shadow-2xl border border-gray-100 overflow-hidden">
                    <!-- Tabs -->
                    <div class="flex border-b border-gray-100">
                        <button id="tab-login" class="flex-1 py-5 text-lg font-bold text-primary-500 border-b-2 border-primary-500 transition-all">Connexion</button>
                        <button id="tab-register" class="flex-1 py-5 text-lg font-bold text-gray-400 hover:text-gray-600 transition-all">S'inscrire</button>
                    </div>

                    <div class="p-8">
                        <!-- Login Form -->
                        <div id="login-form-container">
                            <form id="login-form" class="space-y-6">
                                <div class="space-y-2">
                                    <label class="text-sm font-bold text-gray-600 px-1">Identifiant</label>
                                    <div class="relative">
                                        <i class="fa-solid fa-at absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
                                        <input type="text" id="login-id" class="w-full bg-gray-50 border-2 border-transparent focus:border-primary-500/10 focus:bg-white rounded-2xl py-3.5 pl-11 pr-4 outline-none transition-all" placeholder="Email ou nom d'utilisateur" required>
                                    </div>
                                </div>
                                <div class="space-y-2">
                                    <label class="text-sm font-bold text-gray-600 px-1">Mot de passe</label>
                                    <div class="relative">
                                        <i class="fa-solid fa-lock absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
                                        <input type="password" id="login-password" class="w-full bg-gray-50 border-2 border-transparent focus:border-primary-500/10 focus:bg-white rounded-2xl py-3.5 pl-11 pr-12 outline-none transition-all" placeholder="••••••••" required>
                                        <button type="button" class="toggle-password absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                                            <i class="fa-solid fa-eye"></i>
                                        </button>
                                    </div>
                                </div>
                                <button type="submit" class="w-full py-4 bg-primary-500 text-white rounded-2xl font-bold shadow-lg hover:bg-primary-200 transition-all transform active:scale-95 shadow-primary-500/30">
                                    Se connecter
                                </button>
                            </form>
                        </div>

                        <!-- Register Form (Hidden by default) -->
                        <div id="register-form-container" class="hidden">
                            <form id="register-form" class="space-y-5">
                                <div class="space-y-2">
                                    <label class="text-sm font-bold text-gray-600 px-1">Nom d'utilisateur</label>
                                    <input type="text" id="reg-username" class="w-full bg-gray-50 border-2 border-transparent focus:border-primary-500/10 focus:bg-white rounded-2xl py-3 pl-4 pr-4 outline-none transition-all" placeholder="ex: alex_dev" required>
                                </div>
                                <div class="space-y-2">
                                    <label class="text-sm font-bold text-gray-600 px-1">Email</label>
                                    <input type="email" id="reg-email" class="w-full bg-gray-50 border-2 border-transparent focus:border-primary-500/10 focus:bg-white rounded-2xl py-3 pl-4 pr-4 outline-none transition-all" placeholder="alex@gmail.com" required>
                                </div>
                                <div class="space-y-2">
                                    <label class="text-sm font-bold text-gray-600 px-1">Mot de passe</label>
                                    <input type="password" id="reg-password" class="w-full bg-gray-50 border-2 border-transparent focus:border-primary-500/10 focus:bg-white rounded-2xl py-3 pl-4 pr-4 outline-none transition-all" placeholder="••••••••" required>
                                </div>
                                
                                <div class="space-y-2">
                                    <label class="text-sm font-bold text-gray-600 px-1 flex justify-between">
                                        <span>Avatar</span>
                                        <span class="text-gray-400 italic font-normal">Optionnel</span>
                                    </label>
                                    <div id="drop-zone" class="border-2 border-dashed border-gray-200 rounded-2xl p-4 text-center hover:border-primary-500 hover:bg-primary-50 transition-all cursor-pointer">
                                        <div id="drop-zone-content">
                                            <i class="fa-solid fa-cloud-arrow-up text-3xl text-gray-300 mb-2"></i>
                                            <p class="text-xs text-gray-500">Glissez une image ou cliquez pour parcourir</p>
                                        </div>
                                        <img id="reg-avatar-preview" class="hidden w-16 h-16 rounded-full mx-auto object-cover border-2 border-white shadow-md">
                                        <input type="file" id="reg-avatar-input" class="hidden" accept="image/*">
                                    </div>
                                </div>

                                <button type="submit" class="w-full py-4 bg-primary-500 text-white rounded-2xl font-bold shadow-lg hover:bg-primary-200 transition-all transform active:scale-95 shadow-primary-500/30">
                                    Créer un compte
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    afterRender: () => {
        const loginTab = document.getElementById('tab-login');
        const regTab = document.getElementById('tab-register');
        const loginContainer = document.getElementById('login-form-container');
        const regContainer = document.getElementById('register-form-container');

        // Tab Switching logic
        loginTab.addEventListener('click', () => {
            loginTab.classList.add('text-primary-500', 'border-b-2', 'border-primary-500');
            loginTab.classList.remove('text-gray-400');
            regTab.classList.remove('text-primary-500', 'border-b-2', 'border-primary-500');
            regTab.classList.add('text-gray-400');
            loginContainer.classList.remove('hidden');
            regContainer.classList.add('hidden');
        });

        regTab.addEventListener('click', () => {
            regTab.classList.add('text-primary-500', 'border-b-2', 'border-primary-500');
            regTab.classList.remove('text-gray-400');
            loginTab.classList.remove('text-primary-500', 'border-b-2', 'border-primary-500');
            loginTab.classList.add('text-gray-400');
            regContainer.classList.remove('hidden');
            loginContainer.classList.add('hidden');
        });

        // Register Avatar Preview
        const dropZone = document.getElementById('drop-zone');
        const avatarInput = document.getElementById('reg-avatar-input');
        const avatarPreview = document.getElementById('reg-avatar-preview');
        const dropContent = document.getElementById('drop-zone-content');

        dropZone.addEventListener('click', () => avatarInput.click());

        avatarInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    avatarPreview.src = event.target.result;
                    avatarPreview.classList.remove('hidden');
                    dropContent.classList.add('hidden');
                };
                reader.readAsDataURL(file);
            }
        });

        // Form Submission Logic
        const loginForm = document.getElementById('login-form');
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const identifier = document.getElementById('login-id').value;
            const password = document.getElementById('login-password').value;

            try {
                // Simulating API call for demo
                // await authService.login({ identifier, password });

                // MOCK SUCCESS
                const mockUser = { username: identifier.includes('@') ? identifier.split('@')[0] : identifier, avatar: null };
                localStorage.setItem('05social_token', 'mock_jwt_token');
                localStorage.setItem('05social_user', JSON.stringify(mockUser));

                Toast.show('Bienvenue sur 05social !', 'success');
                window.location.hash = '#/';
            } catch (err) {
                Toast.show(err.message || 'Erreur d\'authentification', 'error');
            }
        });

        const regForm = document.getElementById('register-form');
        regForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            // Collect Form Data
            Toast.show('Compte créé avec succès ! Connectez-vous.', 'success');
            loginTab.click();
        });
    }
};

export default Auth;
