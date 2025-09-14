const express = require('express')
const app = express();
const db = require('./db')
require('dotenv').config()
app.use(express.json())

const bodyParser = require('body-parser');
app.use(bodyParser.json());
const PORT = process.env.PORT || 3000;


// import the router file
const userRoutes = require('./routes/userRoutes')
const userProfileRoutes = require('./routes/userProfileRoutes')
const friendshipRoutes = require('./routes/friendshipRoutes')
const postRoutes = require('./routes/postRoutes')
const likeRoutes = require('./routes/likeRoutes')
const commentRoutes = require('./routes/commentRoutes')
const likeCommentsRoutes = require('./routes/likeCommentsRoutes');
const notificationRoutes = require('./routes/notificationRoutes');
//use the routers
app.use('/user', userRoutes)
app.use('/user',userProfileRoutes)
app.use('/friendship',friendshipRoutes)
app.use('/post',postRoutes)
app.use('/like',likeRoutes)
app.use('/comment',commentRoutes)
app.use('/likeComments',likeCommentsRoutes)
app.use('/notification',notificationRoutes)


app.listen(PORT, ()=>{
    console.log('Listen on port 3000');
    
})