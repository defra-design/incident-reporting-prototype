module.exports = (router) => {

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
    else if (response == 'vermin'){
      res.redirect('regulated-sites/vermin-type')
    }
    else {
      res.redirect('regulated-sites/description')
    }
  })

  router.post('/regulated-recurring-answer', function (req, res) {

    var recurrence = req.session.data['recurring']

    if (recurrence == 'no')
    {
      res.redirect('regulated-sites/effect-on-daily-life')
    }
    else {
      res.redirect('regulated-sites/days-of-week')
    }
  })

  router.post('/regulated-recurring-answer', function (req, res) {

    var incidenttype = req.session.data['regulated-incident-type']

    if (incidenttype == 'dust' || incidenttype == 'mud' || incidenttype == 'litter' || incidenttype == 'noise')
    {
      // Send user to next page
      res.redirect('regulated-sites/description-'+incidenttype)
    }
    else {
      res.redirect('regulated-sites/effect-on-daily-life')
    }
  })

  router.post('/regulated-effect-on-health-answer', function (req, res) {

    var check = req.session.data['health-issues']
    if (!(check)){
      res.redirect('contact-details')
    }
    else if (check.includes("None")){
      res.redirect('contact-details')
    }
    else {
      res.redirect('regulated-sites/medical-help')
    }
  })

  
  
  // new routes

  router.post('/regulated-site-known-answer', function (req, res) {

    var siteknown = req.session.data['siteknown']

    if (siteknown == 'No'){
      res.redirect('outcomes/call-us')
    }
    else {
      res.redirect('regulated-sites/site-finder')
    }
  })


};
