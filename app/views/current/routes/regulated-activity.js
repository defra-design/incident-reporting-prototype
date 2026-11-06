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


};


// For v1
module.exports = (router) => {

  router.post('/regulated-hotsite-answer-v1', function (req, res) {

    var source = req.session.data['hotsites']

    if (source == 'no'){
      res.redirect('regulated-sites-v1/source-activity')
    }
    else {
      res.redirect('regulated-sites-v1/incident-type')
    }
  })

  router.post('/regulated-source-answer-v1', function (req, res) {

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
      //res.redirect('regulated-sites-v1/site-known')
      res.redirect('regulated-sites-v1/source-details')
    }
  })


  router.post('/regulated-source-details-answer-v1', function (req, res) {

    var response = req.session.data['regulated-source-details']

    if (response == 'no'){
      res.redirect('outcomes/call-us')
    }
    else {
      res.redirect('regulated-sites-v1/home')
    }
  })

  router.post('/regulated-incident-answer-v1', function (req, res) {

    var response = req.session.data['regulated-incident-type']

    if (response == 'other'){
      res.redirect('outcomes/call-us')
    }
    else if (response == 'smell'){
      res.redirect('smell/location')
    }
    else {
      res.redirect('regulated-sites-v1/home')
    }
  })

  router.post('/regulated-recurring-answer-v1', function (req, res) {

    var recurrence = req.session.data['recurringPattern']

    if (recurrence == 'no')
    {
      res.redirect('regulated-sites-v1/effect-on-daily-life')
    }
    else {
      res.redirect('regulated-sites-v1/days-of-week')
    }
  })

  router.post('/regulated-effect-on-health-answer-v1', function (req, res) {

    var check = req.session.data['health-issues']
    if (!(check)){
      res.redirect('media')
    }
    else if (check.includes("None")){
      res.redirect('media')
    }
    else {
      res.redirect('regulated-sites-v1/medical-help')
    }
  })

  router.post('/regulated-site-known-answer-v1', function (req, res) {

    var siteknown = req.session.data['siteknown']

    if (siteknown == 'No'){
      res.redirect('outcomes/call-us')
    }
    else {
      res.redirect('regulated-sites-v1/site-finder')
    }
  })

  router.post('/other-incident-answer-v1', function (req, res) {

    var otherincident = req.session.data['otherIncident']
    if (!(otherincident)){
      res.redirect('media')
    }
    else if (otherincident.includes("None")){
      res.redirect('media')
    }
    else {
      res.redirect('regulated-sites-v1/secondary-report')
    }
  })


};
