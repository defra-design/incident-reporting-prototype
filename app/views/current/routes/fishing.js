module.exports = (router) => {

// - - - - - - - -
// fishing-test routes
// - - - - - - - -

router.post('/fishing-test-location-option', function (req, res) {
    let answer = req.session.data['location-method'];
    if (answer == "map"){
        res.redirect("fishing-test/location-map")
    } else if (answer == "GPS") {
        res.redirect("fishing-test/location-current")
    }else if (answer == "desc") {
        res.redirect("fishing-test/location-description")
    }
})

router.post('/fishing-test-currentlocation', function (req, res) {
    let answer = req.session.data['GPS-location-check'];
    if (answer == "yes"){
        res.redirect("fishing-test/location-description-optional")
    } else if (answer == "edit") {
        res.redirect("fishing-test/location-map")
    }else if (answer == "wrong") {
        res.redirect("fishing-test/location-option")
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
        res.redirect("fishing-test/people-fishing")
    }
})

router.post('/test-reportreason', function (req, res) {
    let whyillegal = req.session.data['fish-reportreason']
    req.session.data.reasonError = [];
    if (whyillegal === undefined || whyillegal.length == 0) {
        req.session.data.reasonError.push({
        text: "Select what illegal activity you want to report",
        href: "#fish-reportreason",
        });
        res.redirect('fishing-test/reportreason')
    }
    else if (whyillegal.length == 1 && whyillegal.includes("Fishing without permission")) {
      res.redirect('outcomes/contactPolice')
      }
    else {
    res.redirect('fishing-test/location-option')
    }
})

router.post('/test-post-location', function (req, res) {
    let whyillegal = req.session.data['fish-reportreason']
    if (whyillegal.includes("Fishing without a rod licence")){
    res.redirect('fishing-test/how-do-you-know')
    }
    else if (whyillegal.includes("Use of illegal fishing equipment")){
    res.redirect('fishing-test/equipment')
    }
    else if (whyillegal.includes("Fishing for protected species")){
    res.redirect('fishing-test/type-of-fish')
    }
    else {
    res.redirect('fishing-test/caughtorkilled')
    }
})

router.post('/test-licence', function (req, res) {
    let howknown = req.session.data['how-known']
    let whyillegal = req.session.data['fish-reportreason']
    req.session.data.howknownError = [];
    if (howknown.length == 0) {
        req.session.data.howknownError.push({
        text: "Describe how you know the people do not have a rod licence",
        href: "#how-known",
        });
        res.redirect('fishing-test/how-do-you-know')
    }
    else if (whyillegal.includes("Use of illegal fishing equipment")){
    res.redirect('fishing-test/equipment')
    }
    else if (whyillegal.includes("Fishing for protected species")){
    res.redirect('fishing-test/type-of-fish')
    }
    else {
    res.redirect('fishing-test/caughtorkilled')
    }
})

router.post('/test-equipment', function (req, res) {
    let equipment = req.session.data['fish-equipment']
    let whyillegal = req.session.data['fish-reportreason']
    req.session.data.equipmentError = [];
    if (equipment === undefined || equipment.length == 0) {
        req.session.data.equipmentError.push({
        text: "Select the equipment that is being used, or 'you do not know'",
        href: "#fish-equipment",
        });
        res.redirect('fishing-test/equipment')
    }
    else if (whyillegal.includes("Fishing for protected species")){
    res.redirect('fishing-test/type-of-fish')
    }
    else {
    res.redirect('fishing-test/caughtorkilled')
    }
})

router.post('/test-typeoffish', function (req, res) {
    let fishtype = req.session.data['fish-type']
    req.session.data.fishtypeError = [];
    if (fishtype === undefined || fishtype.length == 0) {
        req.session.data.fishtypeError.push({
        text: "Select the type of fish, or 'you do not know'",
        href: "#fish-type",
        });
        res.redirect('fishing-test/type-of-fish')
    }
    else {
    res.redirect('fishing-test/caughtorkilled')
    }
})

router.post('/test-caughtorkilled', function (req, res) {
    let fishtaken = req.session.data['fish-taken']
    if (fishtaken == 'Yes'){
        res.redirect('fishing-test/number-of-fish')
    }
    else {
        res.redirect("fishing-test/contact-details")
    }
})

router.post('/test-description-answer', function (req, res) {
    let description = req.session.data['description']
    if (description == 'Yes'){
        res.redirect('fishing-test/description-details')
    }
    else {
      let whyillegal = req.session.data['fish-reportreason']
      if (whyillegal.includes("Fishing without a rod licence")){
      res.redirect('fishing-test/how-do-you-know')
      }
      else if (whyillegal.includes("Use of illegal fishing equipment")){
      res.redirect('fishing-test/equipment')
      }
      else if (whyillegal.includes("Fishing for protected species")){
      res.redirect('fishing-test/type-of-fish')
      }
      else {
      res.redirect('fishing-test/caughtorkilled')
      }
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

router.post('/reportreason', function (req, res) {
    let whyillegal = req.session.data['fish-illegality']
    req.session.data.reasonError = [];
    if (whyillegal === undefined || whyillegal.length == 0) {
        req.session.data.reasonError.push({
        text: "Select why you think the fishing is illegal",
        href: "#fish-illegality",
        });
        res.redirect('fishing/reportreason')
    }
    else if (whyillegal.includes("The type of equipment being used")){
    res.redirect('fishing/equipment')
    }
    else {
    res.redirect('fishing/type-of-fish')
    }
})

router.post('/caughtorkilled', function (req, res) {
    let fishtaken = req.session.data['fish-taken']
    if (fishtaken == 'Yes'){
        res.redirect('fishing/number-of-fish')
    }
    else {
        res.redirect("contact")
    }
})

router.post('/description-answer', function (req, res) {
    let description = req.session.data['description']
    if (description == 'Yes'){
        res.redirect('fishing/description-details')
    }
    else {
        res.redirect("fishing/when")
    }
})

};
