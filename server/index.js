const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const UPLOAD_DIR = path.join(__dirname, '../public/images');

if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, UPLOAD_DIR);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'photo-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
        cb(null, true);
    } else {
        cb(new Error('Not an image! Please upload an image.'), false);
    }
  }
});

app.post('/api/upload', upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No image file provided' });
  }

  const publicPath = `/images/${req.file.filename}`;
  res.status(200).json({ 
    message: 'File uploaded successfully', 
    src: publicPath,
    caption: req.body.caption || "My New Photo"
  });
});

app.get('/api/images', (req, res) => {
  fs.readdir(UPLOAD_DIR, (err, files) => {
    if (err) {
      console.error('Error reading upload directory:', err);
      return res.status(500).json({ error: 'Failed to retrieve images', items: [] });
    }

    const imageFiles = files
      .filter(file => ['.jpg', '.jpeg', '.png', '.gif', '.webp'].includes(path.extname(file).toLowerCase()))
      // sort by modification time or name, let's just reverse so newest is first logically? Standard sort string usually suffices
      .sort((a,b) => fs.statSync(path.join(UPLOAD_DIR,b)).mtime.getTime() - fs.statSync(path.join(UPLOAD_DIR,a)).mtime.getTime());

    // Generate response object matching what frontend expects
    const images = imageFiles.map((filename, index) => {
      // Map existing known photos to original captions, new ones to "Gallery Photo"
      let cap = "Gallery Photo";
      if(filename === "photo1.jpg") cap = "In My Element";
      else if(filename === "photo2.jpg") cap = "City Vibes";
      else if(filename === "photo3.jpg") cap = "Nature Trails";
      else if(filename === "photo4.jpg") cap = "Historical Heritage";
      else if(filename === "photo5.jpg") cap = "Casual Look";

      return {
        src: `/images/${filename}`,
        caption: cap
      };
    });

    res.status(200).json({ items: images });
  });
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
