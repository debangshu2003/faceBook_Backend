const multer = require('multer')
const path = require('path');
const user = require('../models/user');


/*
// set up multer to store files in /uploads folder
const storage = multer.diskStorage({
destination: (req,file,cb)=>{
    cb(null, 'uploadsPhoto');
},
filename: (req, file, cb)=>{
    const suffix = Date.now();
    cb(null, suffix + '-' + file.originalname)
}
})*/

// Configure multer to store file in memory as Buffer
// const storage = multer.memoryStorage();
// const upload = multer({ storage })



// photo save to db 
    // const avatarBase64 = req.file ? req.file.buffer.toString('base64') : null;
    // const mineType = req.file.mimeType // e.g. image/jpeg
    // const avatar = ({ avatar: avatarBase64 })
    // if (req.file) {
    //     data.avatar = `data:${mineType};avatarBase64,${avatarBase64}`
    // }




// const path = require('path')
// const multer = require('multer')


// ***************************** save file
// var storage = multer.diskStorage({
//     destination: function (req, file, cb) {
//         cb(null, 'uploads/')
//     },
//     filename: function (req, file, cb) {
//         let ext = path.extname(file.originalname)
//         cb(null, Date.now() + ext)
//     }
// })

// var upload = multer({
//     storage: storage,
//     fileFilter: function (req, file, callback) {
//         if (
//             file.mimetype == "image/png" ||
//             file.mimetype == "image/jpg" ||
//             file.mimetype == "image/jpeg"
//         ) {
//             callback(null, true)
//         } else {
//             console.log("Only JPG & PNG file Supported ")
//             callback(null, false)
//         }
//     },
//     limits: {
//         fileSize: 1024 * 1024 * 2
//     }
// })

//************************** save DB
// photo save to db ***

const storage = multer.memoryStorage();
const upload = multer({ storage })

        // const avatarBase64 = req.file ? req.file.buffer.toString('base64') : null;
        // const mineType = req.file.mimeType // e.g. image/jpeg
        // const avatar = ({ avatar: avatarBase64 })
        // if (req.file) {
        // data.avatar = `data:${mineType};avatarBase64,${avatarBase64}`
        // }

module.exports = upload;

