module.exports = (router) => {

    router.post('/when', function (req, res) {
    let when = req.session.data['when'];
    if (when == "Earlier today" || when == "Yesterday"){
        res.redirect("date-and-time/time")
    } else if (when == "Before yesterday") {
        res.redirect("date-and-time/date")
    } else {
        res.redirect("date-and-time/next-question")
    }
    })

};

