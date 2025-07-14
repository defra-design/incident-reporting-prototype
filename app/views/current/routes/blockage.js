module.exports = (router) => {

// - - - - - - - -
// blockage in a watercourse routes
// - - - - - - - -



router.post('/main-river-answer', function (req, res) {

  var mainriver = req.session.data['main-river']

  if (mainriver == "Yes"){
    // Send user to next page
    res.redirect('blockage/rivername')
  }
  else {
    res.redirect('outcomes/contact-local-council-blockages')
  }
})

router.post('/blockage-cause-answer', function (req, res) {

  var cause = req.session.data['block-cause']
  if (cause == "tree" || cause == "other") {
    res.redirect('blockage/location-option')
  }
  else {
    res.redirect('blockage/source')
  }
})

router.post('/ea-asset-answer', function (req, res) {

  var remit = req.session.data['ea-asset']

  if (remit == "yes"){
    // Send user to next page
    res.redirect('blockage/cause')
  }
  else if (remit == "dunno"){
    // Send user to next page
    res.redirect('outcomes/call-us')
  }
  else {
    res.redirect('outcomes/contact-local-council-blockages')
  }
})

router.post('/blockage-location-option', function (req, res) {
    let answer = req.session.data['location-method'];
    if (answer == "map"){
        res.redirect("blockage/location-map")
    } else if (answer == "GPS") {
        res.redirect("blockage/location-map-gps")
    }else if (answer == "desc") {
        res.redirect("blockage/location-description")
    }
})

// router.post('/blockage-currentlocation', function (req, res) {
//     let answer = req.session.data['GPS-location-check'];
//     if (answer == "yes"){
//         res.redirect("blockage/location-description-optional")
//     } else if (answer == "edit") {
//         res.redirect("blockage/location-map")
//     }else if (answer == "wrong") {
//         res.redirect("blockage/location-option")
//     }
// })

router.post('/blockage-when', function (req, res) {
    let when = req.session.data['when'];
    if (when == "Earlier today" || when == "Yesterday"){
        res.redirect("blockage/time")
    } else if (when == "Before yesterday") {
        res.redirect("blockage/date")
    } else {
        res.redirect("blockage/water-level")
    }
})

router.post('/flood-possibility-answer', function (req, res) {

  var floodpossibility = req.session.data['flood-possibility']

  if (floodpossibility == "There's already flooding"){
    res.redirect('blockage/flood-risk-danger')
  }
  else if (floodpossibility == "Yes"){
    res.redirect('blockage/flood-risk-danger')
  }
  else {
    res.redirect('contact-details')
  }
})

};
