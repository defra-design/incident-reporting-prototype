module.exports = (router) => {

// - - - - - - - -
// location routes
// - - - - - - - -

router.post('/location-option', function (req, res) {
    let answer = req.session.data['location-method'];
    if (answer == "map"){
        res.redirect("location/location-map")
    } else if (answer == "GPS") {
        res.redirect("location/location-map-gps")
      } else if (answer == "address") {
        res.redirect("location/address-search")
    }else if (answer == "desc") {
        res.redirect("location/location-description")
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

router.post('/location-home-or-away-v1', function (req, res) {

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
  // added for the site finder version
  var rarsVersion = req.session.data['rarsVersion']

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
      if (rarsVersion == "v2"){
        res.redirect('regulated-sites-v2/source-details')
      }
      else {
        res.redirect('date-and-time/when')
      }
    }
  }
  else {
    res.redirect('location/next-question')
  }
    
})

router.post('/location-exit-v1', function (req, res) {
  var incidenttype = req.session.data['incidentType']

    if (req.session.data['incidentType']){
      if (req.session.data['flooding']){
        res.redirect('date-and-time/when')
      }
      else if (incidenttype == "flood-danger"){
        res.redirect('media')
      }
      else if (incidenttype == 'smell'){
        res.redirect('regulated-sites-v1/smell-description')
      }
      else if (incidenttype == 'noise'){
        res.redirect('regulated-sites-v1/description')
      }
      else if (incidenttype == 'vermin'){
        res.redirect('regulated-sites-v1/recurring')
      }
      else if (incidenttype == 'dust'){
        res.redirect('regulated-sites-v1/description')
      }
      else if (incidenttype == 'mud'){
        res.redirect('regulated-sites-v1/description')
      }
      else if (incidenttype == 'litter'){
        res.redirect('regulated-sites-v1/description')
      }
      else if (incidenttype == "regulated"){
        var response = req.session.data['regulated-incident-type']
        if (response == 'vermin'){
          res.redirect('regulated-sites-v1/vermin-type')
        }        
        else {
        res.redirect('regulated-sites-v1/description')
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
  var rarsVersion = req.session.data['rarsVersion']

  if (rarsVersion == "v2"){
    res.redirect('regulated-sites-v2/site-finder-list')
  }
  else {  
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
  }
})

router.post('/site-finder-exit', function (req, res) {
  var incidenttype = req.session.data['incidentType']
  // added for the site finder version
  var rarsVersion = req.session.data['rarsVersion']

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
