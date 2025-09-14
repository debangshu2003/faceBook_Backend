// •	POST /posts → Create post
// •	GET /posts → Get all posts (feed)
// •	GET /posts/user/:id → Get user posts
// •	DELETE /posts/:id → Delete post


const express = require('express')
const router = express.Router();
const post = require('../models/Post')
const upload = require('../middleware/upload')
const user = require('../models/user')
const { jwtAuthMiddleware } = require('../middleware/jwt')
const multer = require('multer')
const mongoose = require('mongoose')

router.post('/posts/:id', jwtAuthMiddleware, upload.single('avatar'), async (req, res) => {
    try {
        const { caption } = req.body;
        if (!caption) {
            return res.status(400).json({ message: 'Caption is required' })
        }
        const newPost = new post({
            userId: req.params.id,
            caption: req.body.caption,
            avatar: req.file ? req.file.filename : null

        })
        // console.log(newPost.userId);
        // console.log(newPost.caption);
        // console.log(newPost.avatar);

        await newPost.save()
        res.status(201).json({
            message: 'post created successfully'
        })

    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'internal server error' })

    }
});

// •	GET /posts → Get all posts (feed)
router.get('/', async(req, res)=>{
    try{
    const posts = await post.find();
    res.status(200).json(posts)
    }catch(err){
        console.log(err);
        res.status(500).json({ error: 'internal server error' })
    }
})

// •	GET /posts/user/:id → Get user posts
router.get('/user/:id', async (req, res) => {
    try {
        const userId = req.params.id;
        console.log('userid :', userId);

        // Check if the provided ID is a valid MongoDB ObjectId
        if (!mongoose.Types.ObjectId.isValid(postId)) {
            return res.status(400).json({ message: 'Invalid post ID' });
        }

        // Optional: Check if the user exists
        const userData = await user.findById(userId);
        // console.log('userData :',userData);

        if (!userData) {
            return res.status(404).json({ message: 'user not found' })
        }
        // Find all posts where the 'author' field matches the provided user Id
        // Assuming 'author' is a reference to the user model's _id
        const posts = await post.find({ userId: req.params.id }).sort({ createdAt: -1 });
        console.log('posts :', posts);

        if (!posts.length) {
            return res.status(404).json({ message: 'No posts found for this user' })
        }

        res.status(200).json(posts)

    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'internal server error' })

    }
});

// •	DELETE /posts/:id → Delete post

router.delete('/:id', jwtAuthMiddleware, async (req, res) => {
    try {
        const postId = req.params.id;
        console.log('Looking for post with ID:', postId);

        // Find And delete the post using findByIdAndDelete
        const deletedpost = await post.findByIdAndDelete(postId);
        if (!deletedpost) {
            return res.status(404).json({ message: 'post not found' })
        }
        res.status(200).json({ message: 'post deleted successfully', deletedpost })

    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'internal server error' })
    }
})

module.exports = router
