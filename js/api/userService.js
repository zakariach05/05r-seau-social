/**
 * Mock User Service using LocalStorage
 */

export const userService = {
    getProfile: async (username) => {
        const user = JSON.parse(localStorage.getItem('05social_user'));
        // In a real app we would find by username in a users list
        // For the demo, if it's the logged in user, return it
        if (user && user.username === username) {
            return user;
        }
        return { username, bio: "Utilisateur de 05social", avatar: null };
    },

    updateProfile: async (data) => {
        const user = JSON.parse(localStorage.getItem('05social_user'));
        const updatedUser = { ...user, ...data };

        // Update Session
        localStorage.setItem('05social_user', JSON.stringify(updatedUser));

        // Also update user info in existing posts in DB (simulation)
        const posts = JSON.parse(localStorage.getItem('05social_db_posts') || '[]');
        const updatedPosts = posts.map(p => {
            if (p.user.username === user.username) {
                return { ...p, user: updatedUser };
            }
            return p;
        });
        localStorage.setItem('05social_db_posts', JSON.stringify(updatedPosts));

        return updatedUser;
    }
};
