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

    var response = req.session.data['ea-regulated']
    var incidenttype = req.session.data['incidentType']

    if (response == 'no'){
      res.redirect('outcomes/la_smell_unknownsource')
    }
    else {
      res.redirect('regulated-sites/source-details')
    }
  })

  router.post('/regulated-source-details-answer', function (req, res) {

    var response = req.session.data['source-details']

    if (response == 'no'){
      res.redirect('regulated-sites/call-us')
    }
    else {
      res.redirect('regulated-sites/incident-type')
    }
  })

  router.post('/regulated-incident-answer', function (req, res) {

    var response = req.session.data['incident-type']

    if (response == 'other'){
      res.redirect('regulated-sites/call-us')
    }
    else if (response == 'smell'){
      res.redirect('smell/location')
    }
    else if (response == 'vermin'){
      res.redirect('regulated-sites/vermin-type')
    }
    else {
      res.redirect('regulated-sites/home')
    }
  })


  router.post('/regulated-answer', function (req, res) {

    var amenity = req.session.data['ea-regulated']
    var incidenttype = req.session.data['incidentType']

    if (amenity == 'neighbour' || amenity == 'local' || amenity == 'rubbish') {
      // Send user to next page
      res.redirect('outcomes/la_smell_localsource')
    }
    else if (amenity == 'unknown'){
      // Send user to next page
      res.redirect('outcomes/contact-local-council')
    }
    else {
      res.redirect('regulated-sites/source-details')
    }
  })

  router.post('/source-answer', function (req, res) {

    var source = req.session.data['smell-source']
    var incidenttype = req.session.data['incidentType']

    if (source == 'no'){
      res.redirect('outcomes/la_smell_unknownsource')
    }
    else {
      res.redirect(incidenttype+'/smell-description')
    }
  })

};
