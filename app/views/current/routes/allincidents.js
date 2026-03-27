module.exports = (router) => {

  router.post('/all-incident-type-answer', function (req, res) {
    var incidenttype = req.session.data['myIncident']
    if (incidenttype == "wastecrime"){
      res.redirect('allincidents/waste-type')
    }
    else {
      res.redirect('location/location-option')
    }
  })

};
