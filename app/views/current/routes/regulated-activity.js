module.exports = (router) => {

  router.post('/source-details-answer', function (req, res) {

    var response = req.session.data['smell-details']
    var incidenttype = req.session.data['incidentType']

    if (response == 'no'){
      res.redirect('outcomes/la_smell_unknownsource')
    }
    else {
      res.redirect(incidenttype+'/location')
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

  router.post('/hotsite-answer', function (req, res) {

    var source = req.session.data['hotsites']

    if (source == 'no'){
      res.redirect('before-you-start/source-activity')
    }
    else {
      res.redirect('before-you-start/incident-type')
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
      res.redirect('before-you-start/source-details')
    }
  })

};
