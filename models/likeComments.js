const mongoose = require("mongoose");

const likeCommentsSchema = new mongoose.Schema({
  comments: {
         type: mongoose.Schema.Types.ObjectId,
         ref: 'comment',
         required: true
     },
     user: {
         type: mongoose.Schema.Types.ObjectId,
         ref: 'user',
         required: true
     },
     createdAt: {
         type: Date,
         default: Date.now
     }
 });
 

const likeComments = mongoose.model('likeComments', likeCommentsSchema);
module.exports = likeComments;