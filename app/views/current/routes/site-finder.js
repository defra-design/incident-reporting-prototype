module.exports = (router) => {

// - - - - - - - -
// location routes
// - - - - - - - -

router.post('/site-finder', function (req, res) {
  const answer = req.session.data['location-method']

  if (answer == 'map') {
    res.redirect('/current/search/site-finder-map')
  } else if (answer == 'list') {
    res.redirect('/current/search/site-finder-list')
  } else {
    res.redirect('/current/search/site-address')
  }
})

router.post('/problem', function (req, res) {
  const answer = req.session.data['at-home']

  if (answer == 'Yes') {
    res.redirect('/current/search/address-search')
  } else {
    res.redirect('/current/search/location-option')
  }
})

router.post('/search-source-details-answer', function (req, res) {

  var response = req.session.data['regulated-source-details']

  if (response == 'no'){
    res.redirect('outcomes/call-us')
  }
  else {
    res.redirect(req.get('Referrer') || '/current/search/source-details')
  }
  
})

router.post('/search-location-option', function (req, res) {
    let answer = req.session.data['location-method'];
    if (answer == "map"){
        res.redirect("search/location-map")
    } else if (answer == "GPS") {
        res.redirect("search/location-map-gps")
      } else if (answer == "address") {
        res.redirect("search/address-search")
    }else if (answer == "desc") {
        res.redirect("search/location-description")
    }
})

router.post('/location-current-confirm', function (req, res) {
    let GPSLocationCheck = req.session.data['GPS-location-check']

    if (GPSLocationCheck == "wrong")
      {
        res.redirect("location/location-option")
      }
    else if (GPSLocationCheck == "edit")
      {
        res.redirect("location/location-map-showGPS")
      }
    else {
        res.redirect("location/next-question")
      }
})

router.post('/location-end', function (req, res) {
    let GPSLocationCheck = req.session.data['GPS-location-check']

    var incidenttype = req.session.data['incidentType']
    if (GPSLocationCheck == "wrong")
      {
        res.redirect("location/location-option")
      }
    else if (GPSLocationCheck == "edit")
      {
        res.redirect("location/location-map-showGPS")
      }
    else {
        res.redirect("location/next-question")
      }
})

// SHARED FEATURE if at home

router.post('/location-home-or-away', function (req, res) {

  var incidenttype = req.session.data['incidentType']
  var risk = req.session.data['flood-or-risk']
  var check = req.session.data['at-home']
  if (incidenttype == "flooding"){
    if (check == "no"){
      res.redirect(incidenttype+'/'+risk+'/location-option')
    }
    else {
      res.redirect(incidenttype+'/'+risk+'/location-address')
    }
  }
  else if (incidenttype == "smell"){
    if (check == "no"){
      res.redirect(incidenttype+'/location-option')
    }
    else {
      res.redirect('address-lookup/address-search')
    }
  }
  else {
    if (check == "no"){
      res.redirect('location/location-option')
    }
    else {
      res.redirect('location/address-search')
    }
  }
})

router.post('/location-home-or-away-v2', function (req, res) {

  var incidenttype = req.session.data['incidentType']
  var risk = req.session.data['flood-or-risk']
  var check = req.session.data['at-home']
  if (incidenttype == "flooding"){
    if (check == "no"){
      res.redirect(incidenttype+'/'+risk+'/location-option')
    }
    else {
      res.redirect(incidenttype+'/'+risk+'/location-address')
    }
  }
  else if (incidenttype == "smell"){
    if (check == "no"){
      res.redirect('location/location-option')
    }
    else {
      // not sure why this different address search is used for smell
      //res.redirect('address-lookup/address-search')
      res.redirect('location/address-search')
    }
  }
  else {
    if (check == "no"){
      res.redirect('location/location-option')
    }
    else {
      res.redirect('location/address-search')
    }
  }
})

router.post('/location-option-answer', function (req, res) {

  var incidenttype = req.session.data['incidentType']
  var check = req.session.data['location-method']
    if (check == "map"){
      res.redirect(incidenttype+'/location-map')
    }
    else if (check == "GPS"){
      res.redirect(incidenttype+'/location-current')
    }
    else if (check == "address"){
      res.redirect(incidenttype+'/location-address')
    }
    else {
      res.redirect(incidenttype+'/location-description')
    }
})

router.post('/location-exit', function (req, res) {
  var incidenttype = req.session.data['incidentType']

  if (req.session.data['incidentType']){
    
    if (incidenttype == "flooding"){
      //var response = req.session.data['floodType']
      //if (response == 'past' || response == 'current'){
        res.redirect('date-and-time/when')
      //}else {
      //  res.redirect('flooding/flood-description')
      //}  
    }
    else if (req.session.data['flood-danger']){
      res.redirect('media')
    }    
    else if (incidenttype == "regulated"){
      var response = req.session.data['regulated-incident-type']
      if (response == 'vermin'){
        res.redirect('regulated-sites/vermin-type')
      }
      else {
      res.redirect('regulated-sites/description')
      }
    }
    else {
    res.redirect('date-and-time/when')
    }
  }
  else {
    res.redirect('location/next-question')
  }
    
})

router.post('/location-exit-v2', function (req, res) {
  var incidenttype = req.session.data['incidentType']

    if (req.session.data['incidentType']){
      if (req.session.data['flooding']){
        res.redirect('date-and-time/when')
      }
      else if (incidenttype == "flood-danger"){
        res.redirect('media')
      }
      else if (incidenttype == 'smell'){
        res.redirect('regulated-sites-v2/smell-description')
      }
      else if (incidenttype == 'noise'){
        res.redirect('regulated-sites-v2/description')
      }
      else if (incidenttype == 'vermin'){
        res.redirect('regulated-sites-v2/recurring')
      }
      else if (incidenttype == 'dust'){
        res.redirect('regulated-sites-v2/description')
      }
      else if (incidenttype == 'mud'){
        res.redirect('regulated-sites-v2/description')
      }
      else if (incidenttype == 'litter'){
        res.redirect('regulated-sites-v2/description')
      }
      else if (incidenttype == "regulated"){
        var response = req.session.data['regulated-incident-type']
        if (response == 'vermin'){
          res.redirect('regulated-sites-v2/vermin-type')
        }        
        else {
        res.redirect('regulated-sites-v2/description')
        }
      }
      else {
      res.redirect('date-and-time/when')
      }
    }
    else {
      res.redirect('location/next-question')
    }
})

};
