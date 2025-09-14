// const { create } = require('lodash');
const mongoose = require('mongoose');
// const { type } = require('os');
// const { ref } = require('process');

const notificationSchema = new mongoose.Schema({

    recipient: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },
    sender: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },
    // receiver: {
    //     type: mongoose.Schema.Types.ObjectId,
    //     ref: "user",
    //     required: true
    // },
    type: {
        type: String,
        enum: ['like', 'comment', 'friendRequests'],
        required: true
    },
    content: {
        type: String, // E.g., "John sent you a friend request", "Jane liked your post"
        required: true
    },
    relatedEntity: {
        type: mongoose.Schema.Types.ObjectId, // E.g., ID of the Post, Comment, or User
        required: true,
    },
    // readBy: [{
    //     readerId: {
    //         type: mongoose.Schema.Types.ObjectId,
    //         ref: 'user',
    //     },
    //     readAt: {
    //         type: Date,
    //         default: Date.now,
    //     },
    // },],
    read: {
        type: Boolean,
        default: false,
    },
    createdAt: {
        type: Date,
        default: Date.now
    },

});

const notification = mongoose.model('notification', notificationSchema)
module.exports = notification;