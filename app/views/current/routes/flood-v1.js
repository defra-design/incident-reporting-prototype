module.exports = (router) => {

// - - - - - - - -
// blockage in a watercourse routes
// - - - - - - - -


// Flooding

router.post('/flood-risk-answer', function (req, res) {

  var risk = req.session.data['floodType']
  if (risk == "past"){
    res.redirect('outcomes/historic-flooding')
  }
  else {
  res.redirect("flooding/source")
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

// optional - exit loop to whether in EA remit

router.post('/flood-source-answer', function (req, res) {

    var source = req.session.data['flood-source']

    if (source.includes("utilities") || source.includes("minor-river") || source.includes("drains")){
        res.redirect('outcomes/contact-local-council')
    }
    else
    {
    res.redirect("flooding/cause")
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

router.post('/flood-origin-answer', function (req, res) {

  var source = req.session.data['flood-source']
  var type = req.session.data['incidentType']
  
  if (source.includes("brook") || source.includes("drain") || source.includes("sewer")){

      res.redirect('flooding/flood-off-ramp')
  }
  else if (source.includes("something"))
  {
    res.redirect("flooding/contact-ea-or-local-council")
  }
  else
  {
    //res.redirect("location/location-option")
    res.redirect("flooding/flood-cause")
  }
})
};
