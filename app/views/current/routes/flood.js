module.exports = (router) => {

// - - - - - - - -
// blockage in a watercourse routes
// - - - - - - - -



// Flooding

router.post('/flood-risk-answer', function (req, res) {

  var risk = req.session.data['incidentType']
  if (risk == "past"){
    res.redirect('outcomes/historic-flooding')
  }
  else {
  res.redirect("flooding/"+risk+"/source")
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
    res.redirect("location/location-option")
    }
  })
};
