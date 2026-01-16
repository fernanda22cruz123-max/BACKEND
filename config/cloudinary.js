const cloudinary = require('cloudinary').v2;

cloudinary.config({
  cloud_name: 'derhjatih',
  api_key: '644447219328916',
  api_secret: '**********'
});

module.exports = cloudinary;
