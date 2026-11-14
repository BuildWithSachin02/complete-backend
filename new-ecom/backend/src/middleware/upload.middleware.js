
const multer = require('multer');

// 1. Image RAM mein temporarily store hogi
const storage = multer.memoryStorage();

// 2. File validation
const fileFilter = (req, file, cb) => {

    // Check karo ki uploaded file image hai ya nahi
    if (file.mimetype.startsWith('image/')) {

        // Image accept karo
        cb(null, true);

    } else {

        // Image ke alawa doosri files reject karo
        cb(new Error('Only image files are allowed!'), false);
    }
};

// 3. Multer configuration
const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024
    }
});

// 4. Export middleware
module.exports = upload;
