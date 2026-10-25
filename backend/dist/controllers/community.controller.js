"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bookmarkPost = exports.likePost = exports.createPost = exports.getPosts = void 0;
const community_data_1 = require("../data/community.data");
let posts = [...community_data_1.mockCommunityPosts];
const getPosts = (req, res) => {
    const { category, search } = req.query;
    let results = [...posts];
    if (category && typeof category === 'string' && category !== 'all') {
        results = results.filter((p) => p.category === category);
    }
    if (search && typeof search === 'string') {
        const q = search.toLowerCase();
        results = results.filter((p) => p.title.toLowerCase().includes(q) ||
            p.story.toLowerCase().includes(q) ||
            p.location.toLowerCase().includes(q));
    }
    return res.json({
        success: true,
        total: results.length,
        posts: results,
    });
};
exports.getPosts = getPosts;
const createPost = (req, res) => {
    const { title, story, location, spentAmount, tags, imageUrl } = req.body;
    if (!title || !story) {
        return res.status(400).json({ success: false, message: 'Title and story required' });
    }
    const newPost = {
        id: `post-${Date.now()}`,
        authorName: 'Ananya Ray',
        authorRole: 'Local Explorer',
        authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
        createdAt: 'Just now',
        title,
        story,
        location: location || 'Cuttack, Odisha',
        imageUrl: imageUrl ||
            'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
        spentAmount: spentAmount || 'Under ₹100',
        tags: tags && Array.isArray(tags) ? tags : ['Local Discovery', 'Hidden Gem'],
        category: 'gems',
        likesCount: 1,
        commentsCount: 0,
        isLiked: true,
    };
    posts.unshift(newPost);
    return res.status(201).json({
        success: true,
        message: 'Discovery posted to TripMate community!',
        post: newPost,
    });
};
exports.createPost = createPost;
const likePost = (req, res) => {
    const { id } = req.params;
    const post = posts.find((p) => p.id === id);
    if (!post) {
        return res.status(404).json({ success: false, message: 'Post not found' });
    }
    post.isLiked = !post.isLiked;
    post.likesCount += post.isLiked ? 1 : -1;
    return res.json({
        success: true,
        isLiked: post.isLiked,
        likesCount: post.likesCount,
    });
};
exports.likePost = likePost;
const bookmarkPost = (req, res) => {
    const { id } = req.params;
    const post = posts.find((p) => p.id === id);
    if (!post) {
        return res.status(404).json({ success: false, message: 'Post not found' });
    }
    post.isBookmarked = !post.isBookmarked;
    return res.json({
        success: true,
        isBookmarked: post.isBookmarked,
    });
};
exports.bookmarkPost = bookmarkPost;
