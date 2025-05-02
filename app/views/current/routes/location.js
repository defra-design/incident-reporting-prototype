module.exports = (router) => {

// - - - - - - - -
// location routes
// - - - - - - - -

router.post('/location-option', function (req, res) {
    let answer = req.session.data['location-method'];
    if (answer == "map"){
        res.redirect("location/location-map")
    } else if (answer == "GPS") {
        res.redirect("location/location-current")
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

};
