module.exports = (router) => {

  // Define storage for uploaded files
  const multer = require('multer')
  const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, 'app/assets/uploads/')
    },
    filename: function (req, file, cb) {
      cb(null, file.originalname)
    }
  })
  // Initialize Multer with the storage configuration
  const upload = multer({storage: storage})
  
  // Upload the file
  router.post('/media-upload/upload', upload.single('fileUpload'), function (req, res) {
    console.log("boo")
    console.log(req.file)

    // 1. Create array for the files
    if (!req.session.data.uploadedFiles) {
      req.session.data.uploadedFiles = [];
    }
    
    // 2. push the new file into the array
    req.session.data.uploadedFiles.push(req.file)

    res.redirect('check');
  })

};
