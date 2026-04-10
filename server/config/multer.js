const multer = require("multer");

// Use memory storage (store file in buffer)
const storage = multer.memoryStorage();

const upload = multer({ storage: storage });

module.exports = upload;
