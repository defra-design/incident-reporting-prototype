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
    console.log(req.file)

    // 1. Create array for the files
    if (!req.session.data.uploadedFiles) {
      req.session.data.uploadedFiles = [];
    }
    
    // 2. push the new file into the array
    req.session.data.uploadedFiles.push(req.file)

    // Counter
    req.session.data.numUploaded = req.session.data.uploadedFiles.length
    req.session.data.numAvailable = 5 - req.session.data.uploadedFiles.length
    res.redirect('check');
  })


  // Delete the file
  router.get('/media-upload/:filename/removeimage', function (req, res) {
    
    // get the file to be deleted
    let fileNameToBeDeleted = req.params.filename
    console.log("filename to be deleted: " + fileNameToBeDeleted)

    // get all the files
    let uploadedFiles = req.session.data.uploadedFiles

    // remove file
    const index = uploadedFiles.findIndex(key => key.filename === fileNameToBeDeleted);
    console.log("Index: " + index); 
    uploadedFiles.splice(index,1);

    // Counter
    req.session.data.numUploaded = req.session.data.uploadedFiles.length
    req.session.data.numAvailable = 5 - req.session.data.uploadedFiles.length
    res.redirect('/current/media-upload/check');
  })

};
