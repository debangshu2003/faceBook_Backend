const mongoose = require('mongoose')

const postSchema = new mongoose.Schema({

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: true
    },
    caption: {
        type: String,
        required: true
    },
    avatar: {
        type: String,
        required: true
    },

    likesCount: {
        type: Number,
        default: 0
    },

    unLikesCount: {
        type: Number,
        default: 0
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});
const post = mongoose.model('post', postSchema)
module.exports = post;