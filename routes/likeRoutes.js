// •	POST /posts/:id/like → Like or Unlike post

const express = require('express');
const router = express.Router();
const like = require('../models/like');
const post = require('../models/Post');
const user = require('../models/user')
const { includes } = require('lodash');
const { jwtAuthMiddleware } = require('../middleware/jwt');


// Route to like a post
router.post('/:postId/like', jwtAuthMiddleware, async (req, res) => {
    try {

        const postId = req.params.postId;
        const userId = req.user.userData?.id;
        console.log('postId: ', postId);
        console.log('userId: ', userId);
        console.log("req.user:", req.user);
        

        if (!userId) {
      return res.status(401).json({ message: "Invalid token: user not found" });
    }


        // chake post
        const Post = await post.findById(postId)
        if (!Post) {
            return res.status(404).json({ message: 'Post not found' })
        }
        console.log("Post: ", Post);


        //chake alreadylike yes or not
        const alreadylike = await like.findOne({ post: postId, user: userId })
        if (alreadylike) {
            return res.status(404).json({ message: 'Already liked' })
        }
        
        console.log('alreadyLike: ', alreadylike);

        //Create Like
        const newLike = await like.create({ post: postId, user: userId })

        console.log('newlike: ', newLike);


        // update post likesCount
        await post.findByIdAndUpdate(postId, { $inc: { likesCount: 1 } })

        res.status(201).json({ message: 'post liked successfully', likeId: newLike._id, post: newLike.post, user: newLike.user })

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal server error' });
    }
});



router.get('/posts/:id/like', async (req, res) => {
    try {
        const likeId = req.params.id;
        console.log('likeId:', likeId);
        const likes = await like.find()
        .sort({createdAt: -1});
        console.log('Fetched All likeAndUnlike');
        res.status(200).json(likes)

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal server error' });
    }

})

module.exports = router;