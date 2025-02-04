module.exports = (router) => {

    router.post('/images', function (req, res) {
    let images = req.session.data['image-upload'];
    if (images == "Yes"){
        res.redirect("media-upload/upload")
    } else {
        res.redirect("media-upload/next-question")
    }
    })

};

