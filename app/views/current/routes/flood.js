module.exports = (router) => {

// - - - - - - - -
// blockage in a watercourse routes
// - - - - - - - -


// Flooding

router.post('/flood-risk-answer', function (req, res) {

  var risk = req.session.data['floodType']
  
  if (risk == "current"){
  res.redirect("flooding/danger")
  }
  else {
    res.redirect("flooding/flood-source")
  }
})

// optional - exit loop to check for flood before reporting

router.post('/flood-check-answer', function (req, res) {

  var check = req.session.data['flood-check']

  if (check == "no"){
    res.redirect('flooding/flood-risk')
  }
  else {
    res.redirect('flooding/flood-risk')
  }
})

// optional - exit loop to check for immediate risk to life before reporting

router.post('/flood-check-danger', function (req, res) {

  var danger = req.session.data['flood-danger']

  if (danger == "yes"){
    res.redirect('flooding/danger-message')
  }
  else {
    res.redirect('flooding/flood-source')
  }
})

router.post('/flood-origin-answer', function (req, res) {

  var type = req.session.data['incidentType']
  var risk = req.session.data['floodRisk']
  var source = req.session.data['flood-source']
  
  // if Something that may cause a flood or I don't know
  //if (risk.includes("Something") || risk.includes("I don't know"))
  //{
  //  if (source.includes("canal") || source.includes("drain") || source.includes("sewer")){
  //    res.redirect('flooding/flood-off-ramp')
  //  }
  //  else if (source.includes("Something"))
  //  {
  //    res.redirect("flooding/contact-ea-or-local-council")
  //  }
  //  else {
  //    res.redirect("flooding/flood-cause")
  //  }  
  //}
  //else 
  //{
   if (source.includes("canal") || source.includes("drain") || source.includes("sewer"))
    {
      res.redirect('flooding/flood-off-ramp')
    }
    else if (source.includes("Something"))
    {
      res.redirect("flooding/contact-ea-or-local-council")
    }
    else
    {
      res.redirect("location/location-option")
    }
  //}
  })

// optional - exit loop to whether in EA remit

router.post('/flood-source-answer', function (req, res) {

    var source = req.session.data['flood-source']

    if (source.includes("utilities") || source.includes("minor-river") || source.includes("drains")){
        res.redirect('outcomes/contact-local-council')
    }
    else
    {
    res.redirect("flooding/home")
    }
  })

router.post('/flooding-possibility-answer', function (req, res) {

    var possibility = req.session.data['flood-possibility']

    if (possibility == "Yes"){
      res.redirect('flooding/flood-imminence')
    }
    else {
      res.redirect('flooding/flood-recurrence')
    }
  })

// Flood type routing depending on whether it's a current or past flood 
router.post('/flooding-type-answer', function (req, res) {

    var type = req.session.data['floodType']

    //if (type == "current"){
      res.redirect('flooding/flood-report')
   // }
   // else {
   //   res.redirect('media')
   // }
  })

  // Flood condition routing depending on whether it's a current or past flood
  router.post('/flooding-condition-answer', function (req, res) {

    var type = req.session.data['floodType']

    if (type == "current" || type == "floodrisk"){
      res.redirect('flooding/flood-vulnerability')
    }
    else {
      res.redirect('date-and-time/when')
    }
  })

router.post('/flood-danger-answer', function (req, res) {

  var property = req.session.data['flood-danger']
  var type = req.session.data['incidentType']

  if (property.includes("home") || property.includes("garden")){
      res.redirect('location/address-search')
  }
  else
  {
  res.redirect("media")
  }
})

// Flood type routing depending on whether it's a past flood or not 
router.post('/flooding-report-answer', function (req, res) {

  var type = req.session.data['floodType']

  if (type == "past"){
    res.redirect('media')
  }
  else {
    res.redirect('flooding/flood-condition')
  }
})

};