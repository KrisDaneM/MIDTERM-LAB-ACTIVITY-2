const express = require('express');
const app = express();

const path = require('path');
const mime = require('mime-types');
const multer = require('multer');
const fs = require('fs');
    
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir);
}


app.use(express.static('public'));


const fileStorage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadsDir);
    },
    filename: function (req, file, cb) {
        cb(null, file.originalname);
    },
});

const upload = multer({ storage: fileStorage });

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index1.html'));
});


app.post('/uploads', upload.single('myFile'), (req, res) => {
    if (!req.file) {
        return res.status(400).send('No file uploaded.');
    }

    console.log('Uploaded file:', req.file);

    const detectedMime = mime.lookup(req.file.originalname);
    console.log('Detected MIME type:', detectedMime);

    res.sendFile(path.join(__dirname, 'file-uploaded.html'));
});


app.get('/file-upload', (req, res) => {
    res.sendFile(path.join(__dirname, 'index1.html'));
});


app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});
