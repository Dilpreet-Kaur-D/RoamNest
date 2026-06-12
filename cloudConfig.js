const cloudinary = require('cloudinary').v2;//sdk(collection of functions that help you talk to Cloudinary if not then u have to use fetch and all)
const { CloudinaryStorage } = require('multer-storage-cloudinary');//stores that file on the internet.
const multer = require('multer');//Multer is Express middleware...Take uploaded files out of the request and convert to.-->req.body and req.file

cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET
});
//key name should be same here

//info related to storage on cloudinary
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'wanderlust_DEV',
    allowedFormats: ["png","jpg","jpeg","avif"]// supports promises as well
    },
});

module.exports={
    cloudinary,
    storage
}

// Multer:
// "I have a file."

// CloudinaryStorage:
// "Okay, I'll ask Cloudinary SDK to upload it."

// Cloudinary SDK:
// "Okay, I'll send an HTTP request to Cloudinary servers."