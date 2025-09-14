const express = require('express');
const router = express.Router();
const post = require('../models/Post');
const comments = require('../models/comment');
// const user = require('../models/user')
const { jwtAuthMiddleware } = require('../middleware/jwt');


router.post('/posts/:id', async (req, res) => {
    try {
        // const commentId = req.params.id;
        const postId = req.params.id
        const { author, text } = req.body;

        const newComment = new comments({
            text,
            author,
            postId
        });
        console.log("postId :", postId);
        console.log(newComment.text);
        console.log(newComment.author);
        console.log(newComment.postId);

        //save the new comment to the data bade
        await newComment.save()

        // Find the post and add new comment
        const Post = await post.findById(postId)
        // console.log("post:", Post);


        if (!Post) {
            return res.status(404).json({ message: 'Post not found' })
        };

        // if(!Array.isArray(post.comments)){
        //     post.comments = []
        // }
        // Post.comments.push(newComment._id);
        // await post.save()

        res.status(200).json({ message: 'Comment added Succfully', newComment })

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal server error' });
    }

});

router.get('/posts/:id/comments', async (req, res) => {
    try {

        const postId = req.params.id
        const Comments = await comments.find({ postId: postId })
        // .populate('postedBy', 'username email')
        .sort({createdAt: -1});
        console.log('Fetched All comments');
        res.status(200).json(Comments)
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'internal server error' })
    }
});


// •	DELETE /comments/:id → Delete comment 
router.delete('/:id',async(req,res)=>{
    try{
    const commentId = req.params.id;
    const Comments = await comments.findByIdAndDelete(commentId)
    if (!Comments) {
        return res.status(404).json({error:'comment not found'})
    }
    console.log('comment Delete');
    res.status(200).json({message:'Comment delete successfully',Comments})
    
}catch(err){
    console.log(err);
        res.status(500).json({ error: 'internal server error' })
}
})

module.exports = router;
