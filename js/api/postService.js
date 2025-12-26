/**
 * Mock Database implementation using LocalStorage
 */

const DB_KEYS = {
    POSTS: '05social_db_posts',
    USERS: '05social_db_users',
    COMMENTS: '05social_db_comments'
};

// Initial Data if empty
const initDB = () => {
    try {
        if (!localStorage.getItem(DB_KEYS.POSTS)) {
            const initialPosts = [
                {
                    id: 1,
                    content: "Bienvenue sur 05social ! 🚀 Partagez vos pensées et connectez-vous avec vos amis. Ceci est une plateforme moderne pour tout le monde.",
                    user: { username: "admin", avatar: null },
                    createdAt: new Date(Date.now() - 3600000 * 48).toISOString(),
                    likesCount: 15,
                    commentsCount: 2,
                    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=2072",
                    tags: ['web', 'community']
                }
            ];
            localStorage.setItem(DB_KEYS.POSTS, JSON.stringify(initialPosts));
        }
    } catch (e) {
        console.error("DB Init Error", e);
    }
};

initDB();

export const postService = {
    getAll: async () => {
        try {
            const posts = JSON.parse(localStorage.getItem(DB_KEYS.POSTS) || '[]');
            return posts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        } catch (e) {
            return [];
        }
    },

    create: async (formData) => {
        const posts = JSON.parse(localStorage.getItem(DB_KEYS.POSTS) || '[]');
        const user = JSON.parse(localStorage.getItem('05social_user')) || { username: 'Guest', avatar: null };

        const newPost = {
            id: Date.now(),
            content: formData.get('content') || "Pas de contenu",
            image: formData.get('image_url') || null,
            user: user,
            createdAt: new Date().toISOString(),
            likesCount: 0,
            commentsCount: 0,
            tags: ['post']
        };

        posts.push(newPost);
        localStorage.setItem(DB_KEYS.POSTS, JSON.stringify(posts));
        return newPost;
    },

    delete: async (id) => {
        let posts = JSON.parse(localStorage.getItem(DB_KEYS.POSTS) || '[]');
        posts = posts.filter(p => p.id !== id);
        localStorage.setItem(DB_KEYS.POSTS, JSON.stringify(posts));
    },

    generateRandomPost: async () => {
        const fakeUsers = [
            { username: "john_doe", avatar: "https://i.pravatar.cc/150?u=john" },
            { username: "sara_connor", avatar: "https://i.pravatar.cc/150?u=sara" },
            { username: "mike_ross", avatar: "https://i.pravatar.cc/150?u=mike" },
            { username: "elena_gilbert", avatar: "https://i.pravatar.cc/150?u=elena" },
            { username: "stark_industries", avatar: "https://i.pravatar.cc/150?u=tony" }
        ];

        const fakeContents = [
            "Le code est poétique aujourd'hui ! 💻✨",
            "Quelqu'un a testé le nouveau framework JS ? C'est incroyable.",
            "La vue d'ici est magnifique... 🏙️",
            "Pause café bien méritée. ☕",
            "05social est vraiment la meilleure plateforme pour partager !",
            "Nouveau projet en cours... Restez à l'écoute ! 🚀",
            "Qui veut faire un hackathon ce week-end ? 🛠️"
        ];

        const fakeImages = [
            "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=600",
            "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=600",
            "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=600",
            "https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&q=80&w=600",
            null
        ];

        const randomUser = fakeUsers[Math.floor(Math.random() * fakeUsers.length)];
        const randomContent = fakeContents[Math.floor(Math.random() * fakeContents.length)];
        const randomImage = fakeImages[Math.floor(Math.random() * fakeImages.length)];

        const posts = JSON.parse(localStorage.getItem(DB_KEYS.POSTS) || '[]');
        const newPost = {
            id: Date.now(),
            content: randomContent,
            image: randomImage,
            user: randomUser,
            createdAt: new Date().toISOString(),
            likesCount: Math.floor(Math.random() * 50),
            commentsCount: 0,
            tags: ['automated', 'community']
        };

        posts.push(newPost);
        localStorage.setItem(DB_KEYS.POSTS, JSON.stringify(posts));
        return newPost;
    }
};
