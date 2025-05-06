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

  // Create an empty array for the files
    let uploadedFiles = [
    ]
  
  // Upload the file
  router.post('/media-upload/upload', upload.single('fileUpload'), function (req, res) {
    // console.log(req.session.data.fileName)
    
    // push the new file into the array
    uploadedFiles.push(req.session.data.file)
    console.log(uploadedFiles.length)
    
    // overwrite the previous file???
    req.session.data.fileName = req.file.filename

    res.redirect('check');
  })

};

