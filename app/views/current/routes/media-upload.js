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
    // {
    //   fieldname: 'fileUpload',
    //   originalname: 'baby-bear.jpg',
    //   encoding: '7bit',
    //   mimetype: 'image/jpeg',
    //   destination: 'app/assets/uploads/',
    //   filename: 'baby-bear.jpg',
    //   path: 'app/assets/uploads/baby-bear.jpg',
    //   size: 66217
    // }

    // 1. Create array for the files
    if (!req.session.data.uploadedFiles) {
      req.session.data.uploadedFiles = [];
    }
    
    // 2. push the new file into the array
    req.session.data.uploadedFiles.push(req.file)

    
    
    // req.session.data.fileName = req.file.filename
    // console.log(req.session.data.uploadedFiles.length)

    res.redirect('check');
  })

};
