// •	GET /users/:id → View user profile
// •	PUT /users/:id → Update profile
// •	PUT /users/avatar → Update profile photo

const express = require('express')
const router = express.Router()
const User = require('../models/user');
const multer = require('multer')
const { jwtAuthMiddleware } = require('../middleware/jwt');
const user = require('../models/user');
const upload = require('../middleware/upload');
const { isNull } = require('lodash');
upload.single('avatar')




// View user profile
router.get('/:id', jwtAuthMiddleware, async (req, res) => {
    try {
        // Find user profile
        const userId = req.params.id
        const response = await user.findOne({ _id: userId })
        console.log('Response Fetched');
        res.status(200).json(response)
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'internal server error' })

    }
});

//Update profile
router.put('/:id', jwtAuthMiddleware, async (req, res) => {
    try {
        const userId = req.params.id;
        const UpdateUserProfile = req.body;
        const response = await user.findByIdAndUpdate(userId, UpdateUserProfile, {
            new: true,
            runValidators: true
        })
        if (!response) {
            return res.status(404).json({ error: 'Person not found' })
        }
        console.log('Data Updated');
        res.status(202).json(response)

    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'internal server error' })
    }
});


//Update profile photo

router.put('/avatar/:id', upload.single('avatar'), async (req, res) => {
    try {
          
        if (!req.file) {
            return res.status(400).join({ error: 'No image Uploaded' })
            
        }

        const userId = req.params.id;

        const avatarBase64 = req.file.buffer.toString('base64');
        const mineType = req.file.mimeType // e.g. image/jpeg
        // const avatar = ({ avatar: avatarBase64 })
        const avatarData = `data:${mineType};avatarBase64,${avatarBase64}`

        


        const updateUser = await user.findByIdAndUpdate(userId, {
            new: true,
            avatar: avatarData
        });

        if (!updateUser) {
            return res.status(404).json({ error: 'User not found' })
        }

        // console.log('Data Updated');
        res.status(202).json({
            message: 'Profile Photo update successfully',
            avatar: updateUser.avatar
        })

    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'internal server error' })
    }
})

module.exports = router