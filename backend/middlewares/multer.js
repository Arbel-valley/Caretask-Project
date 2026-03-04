import multer from 'multer';

const storage = multer.diskStorage({
  destination: function (req, file, callback) {
    callback(null, 'uploads/'); // ✅ simpan file ke folder uploads
  },
  filename: function (req, file, callback) {
    callback(null, Date.now() + '-' + file.originalname); // biar nama file unik
  },
});

const upload = multer({ storage });

export default upload;
