module.exports = (router) => {

const multer = require('multer')
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'app/assets/uploads/')
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname)
  }
})
const upload = multer({storage: storage})

router.post('/media-upload/upload', upload.single('fileUpload'), function (req, res) {
    req.session.data.fileName = req.file.filename
    console.log(req.file.fileName)
    res.redirect('check');
})

};

