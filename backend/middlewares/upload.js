import multer from "multer";

const storage = multer.memoryStorage();

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    if (!file.originalname.endsWith(".xlsx")) {
      cb(new Error("Solo se permiten archivos .xlsx"));
    }
    cb(null, true);
  }
});

export default upload;