/**
 * Mock Comment Service using LocalStorage
 */

const DB_KEYS = {
    COMMENTS: '05social_db_comments',
    POSTS: '05social_db_posts'
};

export const commentService = {
    getByPostId: async (postId) => {
        try {
            const comments = JSON.parse(localStorage.getItem(DB_KEYS.COMMENTS) || '[]');
            return comments.filter(c => c.postId == postId).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        } catch (e) {
            return [];
        }
    },

    create: async (postId, content) => {
        const comments = JSON.parse(localStorage.getItem(DB_KEYS.COMMENTS) || '[]');
        const user = JSON.parse(localStorage.getItem('05social_user'));

        if (!user) throw new Error("Authentication required");

        const newComment = {
            id: Date.now(),
            postId: postId,
            content: content,
            user: user,
            createdAt: new Date().toISOString()
        };

        comments.push(newComment);
        localStorage.setItem(DB_KEYS.COMMENTS, JSON.stringify(comments));

        // Update comment count in posts
        const posts = JSON.parse(localStorage.getItem(DB_KEYS.POSTS) || '[]');
        const updatedPosts = posts.map(p => {
            if (p.id == postId) {
                return { ...p, commentsCount: (p.commentsCount || 0) + 1 };
            }
            return p;
        });
        localStorage.setItem(DB_KEYS.POSTS, JSON.stringify(updatedPosts));

        return newComment;
    }
};
