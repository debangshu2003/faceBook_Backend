const express = require('express')
const app = express()
const router = express.Router()
const { jwtAuthMiddleware } = require('../middleware/jwt');
const friendship = require('../models/friendship');
const user = require('../models/user');
const { default: mongoose } = require('mongoose');

// const interceptor = require('express-interceptor');
// const mainIntercept = interceptor(function(req,res){
//     return {
//         isInterceptable:function(){
//             console.log('isInterceptable');
//             return true
//         },
//         intercept:function(body, send){
//             console.log('intercept',body);
//             let ob = JSON.parse(body);
//             ob.value = 'TEST'
//             let finalval = JSON.stringify(ob)
//             send(finalval)
//         },
//         afterSend:(oldBody, newBody)=>{
//             console.log('AfterSend');
//             console.log(oldBody, '===', newBody);


//         }
//     }
// })
// app.use(mainIntercept);

router.post('/request/:id', jwtAuthMiddleware, async (req, res) => {
    try {
        // console.log('Decoded user from JWT:', req.user);

        const senderId = req.user?.userData?.id // assuming user Id available from authentication middleware
        const receiverId = req.params.id;
        // console.log('Checking existing request with sender:', senderId);
        // console.log('Checking existing request with receiver:', receiverId);


        //Input validaation
        if (!receiverId) {
            return res.status(404).json({ message: 'Recever ID is require.' })
        }

        if (senderId === receiverId) {
            return res.status(400).json({ message: 'Cannot send friend request to yourself.' })

        }
        // check if users exist 
        const receiver = await user.findById(receiverId);
        if (!receiver) return res.status(404).json({ message: 'user not found' })
        // console.log(receiver);

        // check if a request already exists or if they are already friends
        const existingRequest = await friendship.findOne({
            sender: senderId,
            receiver: receiverId
        });
        console.log('existingRequest', existingRequest);
        // console.log('Checking existing request with sender:', senderId);
        // console.log('Checking existing request with receiver:', receiverId);

        if (existingRequest) {
            return res.status(400).json({ message: 'You are already friendswith this user.' })
        }

        const newRequest = new friendship({
            sender: senderId,
            receiver: receiverId
        })
        // console.log('newRequest', newRequest);

        await newRequest.save();
        res.status(500).json({ message: 'Friend request sent', request: newRequest })
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'internal server error' })

    }
});

router.put('/accept/:id', jwtAuthMiddleware, async (req, res) => {
    try {
        const requestId = req.params.id;
        console.log(requestId);

        // Validate Id 
        if (!mongoose.Types.ObjectId.isValid(requestId)) {
            return res.status(400).json({ message: 'Invalid request ID', })
        }

        // const ObjectId = new mongoose.Types.ObjectId(requestId)
        // console.log(ObjectId);

        // const all = await friendship.find();
        // console.log("All friend requests in db:", all);
        
        const request = await friendship.findById(requestId);
        console.log('Friend request found: ', request);

        if (!request) {
            return res.status(400).json({ message: 'Frind request not found' });
        }

        // optional: Ensure only receive can accept

        if (request.receiver.toString() !== req.user.id) {
            return res.status(403).json({ message: 'Not authorized to accept this request' });
        }

        // Check Status 
        if (request.status !== 'pending') {
            return res.status(400).json({ message: 'Request already handled' })
        }

        // Accept 
        request.status = 'accepted';
        await request.save();


        res.status(200).json({ message: 'Friend request accepted', request })

    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'internal server error' })
    }
})

router.get('/', async (req, res) => {
    try {
        const friends = await friendship.find()
        console.log('Fetched All friends');
        res.status(200).json(friends)
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'internal server error' })
    }
})


module.exports = router