module.exports = (router) => {

    router.post('/location-option', function (req, res) {
    let answer = req.session.data['location-option'];
    if (answer == "map"){
        res.redirect("fishing/location-map")
    } else if (answer == "desc") {
        res.redirect("fishing/location-desc")
    }
    })

    router.post('/current', function (req, res) {
    let answer = req.session.data['current'];
    if (answer == "yes"){
        res.redirect("fishing/current-number")
    } else {
        res.redirect("fishing/description")
    }
    })

    router.post('/reportreason', function (req, res) {
    let whyillegal = req.session.data['fish-illegality']
    if (whyillegal.includes("equipment") ){
        res.redirect("fishing/equipment")
    } else {
        res.redirect("fishing/type-of-fish")
    }
    })

    router.post('/caughtorkilled', function (req, res) {
    let fishtaken = req.session.data['fish-taken']
    if (fishtaken == 'yes'){
        res.redirect('fishing/number-of-fish')
    }
    else {
        res.redirect("other-information")
    }
    })

};

