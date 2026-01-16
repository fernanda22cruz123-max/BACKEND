const express = require('express');
const router = express.Router();
const upload = require('../middlewares/uploads');
const { uploadImage } = require('../controllers/uploads.controller');

router.post('/uploads', upload.single('imagen'), uploadImage);

module.exports = router;
