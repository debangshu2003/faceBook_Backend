const mongoose = require("mongoose");
const { post } = require("../routes/likeRoutes");
const { type } = require("os");
const user = require("./user");

const likeSchema = new mongoose.Schema({
    // content: {
    //     type: String,
    //     required: true
    // },
    // likes: [{
    //     type: mongoose.Schema.Types.ObjectId,
    //     ref: 'user'
    // }],
    //  likesCount: {
    //     type: Number,
    //     default: 0
    // },
    // unLikes: [{
    //     type: mongoose.Schema.Types.ObjectId,
    //     ref: 'user'
    // }],

    // unLikesCount: {
    //     type: Number,
    //     default: 0
    // },
    post: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'post',
        required: true
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: true
    },
    // createdAt: {
    //     type: Date,
    //     default: Date.now
    // }
}, { timestamps: true });

likeSchema.index({ post: 1, user: 1 }, { unique: true })

const like = mongoose.model('like', likeSchema);
module.exports = like;