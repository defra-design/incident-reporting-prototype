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

    // Create array for the files
    if (!req.session.data.uploadedFiles) {
      req.session.data.uploadedFiles = [];
    }

    // push the new file into the array
    req.session.data.uploadedFiles.push(req.session.data.file)
    console.log(req.session.data.uploadedFiles.length)
    
    
    req.session.data.fileName = req.file.filename
    console.log(req.file.fileName)
    // delete req.session.data.file;

    res.redirect('check');
  })

};

