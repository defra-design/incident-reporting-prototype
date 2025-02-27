module.exports = (router) => {

    // - - - - - - - -
    // fishing-test routes
    // - - - - - - - -

    router.post('/test-location-option-answer', function (req, res) {
        let answer = req.session.data['location-method'];
        if (answer == "map"){
            res.redirect("fishing-test/location-map")
        } else if (answer == "desc") {
            res.redirect("fishing-test/location-description")
        }
    })

    router.post('/test-ongoing', function (req, res) {
        let answer = req.session.data['ongoing'];
        if (answer == "Yes"){
            res.redirect("fishing-test/number-of-people")
        } else {
            res.redirect("fishing-test/description")
        }
        })

    router.post('/fishing-when', function (req, res) {
        let when = req.session.data['when'];
        if (when == "Earlier today" || when == "Yesterday"){
            res.redirect("fishing-test/time")
        } else if (when == "Before yesterday") {
            res.redirect("fishing-test/date")
        } else {
            res.redirect("fishing-test/reportreason")
        }
        })

    router.post('/test-reportreason', function (req, res) {
        let whyillegal = req.session.data['fish-illegality']
    
            // check if nothing selected, create error message and redirect back to page
            req.session.data.reasonError = [];
            if (whyillegal === undefined || whyillegal.length == 0) {
                req.session.data.reasonError.push({
                text: "Select why you think the fishing is illegal",
                href: "#fish-illegality",
                });
                res.redirect('fishing-test/reportreason')
            }
            // if something is selected
            else if (whyillegal.includes("The type of equipment being used")){
            res.redirect('fishing-test/equipment')
            }
            else {
            res.redirect('fishing-test/type-of-fish')
            }
        })

        router.post('/test-caughtorkilled', function (req, res) {
            let fishtaken = req.session.data['fish-taken']
            if (fishtaken == 'Yes'){
                res.redirect('fishing-test/number-of-fish')
            }
            else {
                res.redirect("fishing-test/contact")
            }
            })



    // - - - - - - - -
    // fishing routes
    // - - - - - - - -

    router.post('/ongoing', function (req, res) {
    let answer = req.session.data['ongoing'];
    if (answer == "Yes"){
        res.redirect("fishing/number-of-people")
    } else {
        res.redirect("fishing/description")
    }
    })

    // router.post('/reportreason', function (req, res) {
    // let whyillegal = req.session.data['fish-illegality']

    //     // validation
    //     req.session.data.reasonError = [];
    //     if (whyillegal = []) {
    //     req.session.data.reasonError.push({
    //         text: "Select why you think the fishing is illegal",
    //         href: "#fish-illegality",
    //     });
    //     res.redirect("fishing/reportreason");
    //     }

    // else if (!(whyillegal)){
    //   res.redirect('fishing/type-of-fish')
    // }
    // else if (whyillegal.includes("The type of equipment being used")){
    //   res.redirect('fishing/equipment')
    // }
    // else {
    //   res.redirect('fishing/type-of-fish')
    // }
    // })

    router.post('/caughtorkilled', function (req, res) {
    let fishtaken = req.session.data['fish-taken']
    if (fishtaken == 'Yes'){
        res.redirect('fishing/number-of-fish')
    }
    else {
        res.redirect("contact")
    }
    })

};
