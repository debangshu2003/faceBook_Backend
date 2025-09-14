const express = require('express')
const router = express.Router();
const user = require('../models/user')
const likeComments = require('../models/likeComments')
const comments = require('../models/comment');
const { jwtAuthMiddleware } = require('../middleware/jwt');


router.post('/:commentId/like', jwtAuthMiddleware, async (req, res) => {
    try {
        const commentsId = req.params.commentId;
        const userId = req.user.userData?.id;
        console.log('commentsId: ', commentsId);
        console.log('userId: ', userId);
        console.log("req.user:", req.user);

        if (!userId) {
            return res.status(404).json({ message: "Invalid token: user not found" })
        }
        console.log('userId :', userId);


        // Chake Comment
        const Comments = await comments.findById(commentsId)
        if (!Comments) {
            return res.status(404).json({ message: 'Comments not found' })
        }
        console.log('Comments: ', comments);


        //chake alreadylike yes or not

        const alreadyLike = await likeComments.findOne({ comments: commentsId, user: userId })
        if (alreadyLike) {
            return res.status(404).json({ message: 'Comments alrady liked' })
        }
        console.log('alreadyLike: ', alreadyLike);


        //Create Like
        const newLikeComments = await likeComments.create({ comments: commentsId, user: userId })
        console.log('newlikeComment: ', newLikeComments);


        // update post likesCount
        await comments.findByIdAndUpdate(commentsId, { $inc: { commentsLikesCount: 1 } })

        res.status(201).json({ message: 'Comments liked successfully', likeCommentId: newLikeComments._id, post: newLikeComments.post, user: newLikeComments.user })


    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal server error' });
    }
})



module.exports = router