module.exports = (router) => {

  // - - - - - - - -
  // site finder routes
  // - - - - - - - -

  router.post('/site-finder', function (req, res) {
    const answer = req.session.data['location-method']
  
    if (answer == 'map') {
      res.redirect('/current/regulated-sites-v2/site-finder-map')
    } else if (answer == 'list') {
      res.redirect('/current/regulated-sites-v2/site-finder-list')
    } else {
      res.redirect('/current/regulated-sites-v2/site-address')
    }
  })
  
  // router.post('/problem', function (req, res) {
  //   const answer = req.session.data['at-home']
  //
  //   if (answer == 'Yes') {
  //     res.redirect('/current/search/address-search')
  //   } else {
  //     res.redirect('/current/search/location-option')
  //   }
  // })

  router.post('/problem-v2', function (req, res) {
    const answer = req.session.data['at-home']
  
    if (answer == 'Yes') {
      res.redirect('/current/location/address-search')
    } else {
      res.redirect('/current/location/location-option')
    }
  })
  
  router.post('/search-source-details-answer', function (req, res) {
  
    var response = req.session.data['regulated-source-details']
    var incidenttype = req.session.data['incidentType']
  
    if (response == 'no'){
      res.redirect('outcomes/call-us')
    }
    else {
      if (incidenttype == 'smell'){
        res.redirect('regulated-sites-v2/smell-description')
      }
      else if (incidenttype == 'noise' || incidenttype == 'dust' || incidenttype == 'mud' || incidenttype == 'litter'){
        res.redirect('regulated-sites-v2/description')
      }
      else if (incidenttype == 'vermin'){
        res.redirect('regulated-sites-v2/recurring')
      }
    }
    
  })
  
  // - - - - - - - -
  // end site finder routes
  // - - - - - - - -

  router.post('/regulated-hotsite-answer', function (req, res) {

    var source = req.session.data['hotsites']

    if (source == 'no'){
      res.redirect('regulated-sites/source-activity')
    }
    else {
      res.redirect('regulated-sites/incident-type')
    }
  })

  router.post('/regulated-source-answer', function (req, res) {

    var amenity = req.session.data['ea-regulated']

    if (amenity == 'neighbour' || amenity == 'local' || amenity == 'rubbish') {
      // Send user to next page
      res.redirect('outcomes/la_smell_localsource')
    }
    else if (amenity == 'unknown'){
      // Send user to next page
      res.redirect('outcomes/call-us')
    }
    else {
      res.redirect('regulated-sites/source-details')
    }
  })


  router.post('/regulated-source-details-answer', function (req, res) {

    var response = req.session.data['regulated-source-details']

    if (response == 'no'){
      res.redirect('outcomes/call-us')
    }
    else {
      res.redirect('regulated-sites/incident-type')
    }
  })

  router.post('/regulated-incident-answer', function (req, res) {

    var response = req.session.data['regulated-incident-type']

    if (response == 'other'){
      res.redirect('outcomes/call-us')
    }
    else if (response == 'smell'){
      res.redirect('smell/location')
    }
    else {
      res.redirect('regulated-sites/home')
    }
  })

  router.post('/regulated-recurring-answer', function (req, res) {

    var recurrence = req.session.data['recurringPattern']

    if (recurrence == 'no')
    {
      res.redirect('regulated-sites/effect-on-daily-life')
    }
    else {
      res.redirect('regulated-sites/days-of-week')
    }
  })

  router.post('/regulated-effect-on-health-answer', function (req, res) {

    var check = req.session.data['health-issues']
    if (!(check)){
      res.redirect('media')
    }
    else if (check.includes("None")){
      res.redirect('media')
    }
    else {
      res.redirect('regulated-sites/medical-help')
    }
  })

  router.post('/regulated-site-known-answer', function (req, res) {

    var siteknown = req.session.data['siteknown']

    if (siteknown == 'No'){
      res.redirect('outcomes/call-us')
    }
    else {
      res.redirect('regulated-sites/site-finder')
    }
  })

  router.post('/other-incident-answer', function (req, res) {

    var otherincident = req.session.data['otherIncident']
    if (!(otherincident)){
      res.redirect('media')
    }
    else if (otherincident.includes("None")){
      res.redirect('media')
    }
    else {
      res.redirect('regulated-sites/secondary-report')
    }
  })


  // For v2

  router.post('/regulated-hotsite-answer-v2', function (req, res) {

    var source = req.session.data['hotsites']

    if (source == 'no'){
      res.redirect('regulated-sites-v2/source-activity')
    }
    else {
      res.redirect('regulated-sites-v2/incident-type')
    }
  })

  router.post('/regulated-source-answer-v2', function (req, res) {

    var amenity = req.session.data['ea-regulated']

    if (amenity == 'neighbour' || amenity == 'local' || amenity == 'rubbish') {
      // Send user to next page
      res.redirect('outcomes/la_smell_localsource')
    }
    else if (amenity == 'unknown'){
      // Send user to next page
      res.redirect('outcomes/call-us')
    }
    else {
      //res.redirect('regulated-sites-v2/site-known')
      res.redirect('regulated-sites-v2/source-details')
    }
  })


  router.post('/regulated-source-details-answer-v2', function (req, res) {

    var response = req.session.data['regulated-source-details']

    if (response == 'no'){
      res.redirect('outcomes/call-us')
    }
    else {
      res.redirect('regulated-sites-v2/home')
    }
  })

  router.post('/regulated-incident-answer-v2', function (req, res) {

    var response = req.session.data['regulated-incident-type']

    if (response == 'other'){
      res.redirect('outcomes/call-us')
    }
    else if (response == 'smell'){
      res.redirect('smell/location')
    }
    else {
      res.redirect('regulated-sites-v2/home')
    }
  })

  router.post('/regulated-recurring-answer-v2', function (req, res) {

    var recurrence = req.session.data['recurringPattern']

    if (recurrence == 'no')
    {
      res.redirect('regulated-sites-v2/effect-on-daily-life')
    }
    else {
      res.redirect('regulated-sites-v2/days-of-week')
    }
  })

  router.post('/regulated-effect-on-health-answer-v2', function (req, res) {

    var check = req.session.data['health-issues']
    if (!(check)){
      res.redirect('media')
    }
    else if (check.includes("None")){
      res.redirect('media')
    }
    else {
      res.redirect('regulated-sites-v2/medical-help')
    }
  })

  router.post('/regulated-site-known-answer-v2', function (req, res) {

    var siteknown = req.session.data['siteknown']

    if (siteknown == 'No'){
      res.redirect('outcomes/call-us')
    }
    else {
      res.redirect('regulated-sites-v2/site-finder')
    }
  })

  router.post('/other-incident-answer-v2', function (req, res) {

    var otherincident = req.session.data['otherIncident']
    if (!(otherincident)){
      res.redirect('media')
    }
    else if (otherincident.includes("None")){
      res.redirect('media')
    }
    else {
      res.redirect('regulated-sites-v2/secondary-report')
    }
  })


};
