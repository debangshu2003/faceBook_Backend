const express = require('express')
const router = express.Router()
const notification = require('../models/notification')
const { jwtAuthMiddleware } = require('../middleware/jwt');


router.post('/', jwtAuthMiddleware, async (req, res) => {
    try {
        const { recipient, sender, type, content, relatedEntity } = req.body
        console.log('recipient:', recipient);
        console.log('sender:', sender);
        console.log('type:', type);
        console.log('content:', content);
        console.log('relatedEntity:', relatedEntity);


        // basic validation
        if (!recipient || !sender || !type || !content || !relatedEntity) {
            return res.status(400).json({ message: 'Missing required fields for notification' })
        }

        // prevent seif notification
        if (recipient.toString() === sender.toString()) {
            return res.status(404).json({ message: 'sender and recipient cannot be same' })
        }

        const newNotification = new notification({
            recipient,
            sender,
            type,
            content,
            relatedEntity
        });
        console.log('newNotification: ', newNotification);


        await newNotification.save()
        res.status(200).json(newNotification)

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal server error' });
    }
});


router.get('/:notificationId', jwtAuthMiddleware, async (req, res) => {
    try {
        const notificationId = req.params.notificationId;
        console.log('notificationId: ', notificationId);
        const Notification = await notification.findById(notificationId)
        if (!Notification) {
            return res.status(404).json({ message: 'Notification not found' })
        };
            // .sort({ createdAt: -1 });
        console.log('Fetched all notification');
        res.status(202).json(Notification)
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal server error' });
    }
});
module.exports = router