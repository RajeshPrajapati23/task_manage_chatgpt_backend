import multer from "multer";
import fs from "fs";
import path from "path";

const storage = multer.diskStorage({
  destination: async function (req, file, cb) {
    const folder = path.join(path.resolve(), "uploads");
    if (!fs.existsSync(folder)) fs.mkdirSync(folder);
    cb(null, folder);
  },
  filename: function (req, file, cb) {
    const fileobj = path.parse(file.originalname);
    cb(null, fileobj.name + "-" + Date.now() + fileobj.ext);
  },
});

export const upload_single = multer({
  storage,
  limits: { fileSize: 1024 * 1024 * 10 }, // 1mb
});
