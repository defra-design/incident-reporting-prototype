module.exports = (router) => {

    // const multer = require('multer')
    // const storage = multer.diskStorage({
    //   destination: function (req, file, cb) {
    //     cb(null, 'app/assets/uploads/')
    //   },
    //   filename: function (req, file, cb) {
    //     cb(null, file.originalname)
    //   }
    // })
    // const upload = multer({storage: storage})
    

    // Add your routes here
    router.post('/upload', function (req, res) {
        res.redirect('media-upload/check');
    })
    
    // // Add your routes here
    // router.post('/upload', upload.single('fileUpload'), function (req, res) {
    //     console.log(req.file)
    
    //     req.session.data.fileName = req.file.fileName
    
    //     res.redirect('media-upload/check');
    // })

};

