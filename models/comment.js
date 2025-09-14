const { text } = require('body-parser');
const { trim } = require('lodash');
const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
    postId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Post',
        required: true
    },
    author:{
        type: String,
        required: true,
        trim: true
    },
    text:{
        type: String,
        required: true,
        trim: true
    },
    // commentsCount: [{
    //     type: mongoose.Schema.Types.ObjectId,
    //     ref: 'Comment'
    // }],
     commentsLikesCount: {
        type: Number,
        default: 0
    },

    commentsUnLikesCount: {
        type: Number,
        default: 0
    },
    textCount: {
        type: Number,
        default: 0
    },
    createdAt:{
        type: Date,
        default: Date.now
    }
});
const comment = mongoose.model('comment',commentSchema);
module.exports = comment;