const express = require('express');
const router = express.Router();

const { createUser, getUsers, getUserById, updateUser, deleteUser } = require('../controller/user');
const { createPost, getPosts, getPostById, updatePost, deletePost } = require('../controller/post');
const { createComment, getCommentsByPostId, getCommentById, updateComment, deleteComment } = require('../controller/comment');

// User routes
router.post('/users', createUser);
router.get('/users', getUsers);
router.get('/users/:id', getUserById);
router.put('/users/:id', updateUser);
router.delete('/users/:id', deleteUser);

// Post routes
router.post('/posts', createPost);
router.get('/posts', getPosts);
router.get('/posts/:id', getPostById);
router.put('/posts/:id', updatePost);
router.delete('/posts/:id', deletePost);

// Comment routes
router.post('/comments', createComment);
router.get('/comments/:postId', getCommentsByPostId);
router.get('/comment/:id', getCommentById);
router.put('/comments/:id', updateComment);
router.delete('/comments/:id', deleteComment);

module.exports = router;