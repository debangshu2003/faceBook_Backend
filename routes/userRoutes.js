const express = require('express')
const router = express.Router()
const User = require('../models/user');
const multer = require('multer')
const { validPassword, validEmail, validPhNumber } = require('../library/validations')
// const upload = require('../middleware/upload')
const { jwtAuthMiddleware, generateToken } = require('../middleware/jwt')
const upload = require('../middleware/upload')




// // password validation
// const validPassword = (name, password) => {
//     //   this.validStringData(name, password)
//     const strongPwdRegex = /^(?=.*\d)(?=.*[!@#$%^&*])(?=.*[a-z])(?=.*[A-Z]).{8,}$/;
//     if (!strongPwdRegex.test(password)) {
//         throw `${name} is invalid. Your password must be atleast 8 characters long, with one upper case,lower case character, one number and a special character.`;

//     }
// }


// const fs = require('fs')
const path = require('path');
const { error } = require('console');
// // const path = './uploads'
// if (!fs.existsSync('uploads')){
//     fs.mkdirSync('uploads')
// }

// set multer to store files in /uploads folder

// const storage = multer.diskStorage({
//     destination: (req, file, cb) => {
//         cb(null, 'uploades/');
//     },
//     filename: (req, file, cb) => {
//         const suffix = Date.now();
//         cb(null, suffix + '-' + file.originalname)
//     }
// }) 

// Configure multer to store files in memory as buffer ***
// const storage = multer.memoryStorage();
// const upload = multer({ storage })


router.post('/signup', upload.single('avatar'), async (req, res) => {
    try {
        const data = req.body
        // photo save file
        // const avatarPath = req.file ? req.file.path : null // get the file path if uploaded
        // const avatar = ({ avatar: avatarPath })

        // if (req.file) {
        //     data.avatar = req.file.path //Add avatar to user data
        // }

        // // photo save to db ***
        const avatarBase64 = req.file ? req.file.buffer.toString('base64') : null;
        const mineType = req.file.mimeType // e.g. image/jpeg
        const avatar = ({ avatar: avatarBase64 })
        if (req.file) {
            data.avatar = `data:${mineType};avatarBase64,${avatarBase64}`
        }

        // validpassword
        validPassword("password", req.body.password);
        //validEmail
        validEmail("email", req.body.email);
        //validPhNumber
        // validPhNumber('mobile', req.body.module)

        // Date of birth
        if (req.body.dob) {
            const [dd, mm, yyyy] = req.body.dob.split('-');
            req.body.dob = new Date(`${yyyy}-${mm}-${dd}`)
        }

        const newUser = new User(data)
        const response = await newUser.save();
        console.log('data saved');
        const payload = {
            id: response.id
        }
        console.log(JSON.stringify(payload));
        const token = generateToken(payload)
        res.status(200).json({ response: response, token: token })

    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Internal server error' })
    }
})

router.post('/login', async (req, res) => {
    try {
        // Extract emailId and password from requst body
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ error: 'emailID and password are required' })
        }
        // find the user email
        const user = await User.findOne({ email: email })

        // password match
        if (!user || !(await user.comparePassword(password))) {
            return res.status(401).json({ error: 'Invalide Username or password' })
        }
        // generate Token
        const payload = {
            id: user.id
        }
        const token = generateToken(payload)
        res.json({ token })
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Internal server error' })
    }
});

router.get('/auth/me', jwtAuthMiddleware, async (req, res) => {
    try {
        const userData = req.user;
        console.log("User Data:", userData);
        const userId = userData.id;
        const user = await user.findById(userId)
        res.status(200).json({ user })
    } catch (err) {
        console.error(err);
        res.status(401).json({ error: 'internal Server Error' })
    }
})

module.exports = router