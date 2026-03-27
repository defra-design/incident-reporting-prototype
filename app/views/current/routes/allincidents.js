module.exports = (router) => {

  router.post('/all-incident-type-answer', function (req, res) {
    var incidenttype = req.session.data['other-incident-type']
    if (incidenttype == "other"){
      res.redirect('outcomes/something-else')
    }
    else if (incidenttype == "vermin"){
      res.redirect('regulated-sites/description')
    }
    else if (incidenttype == "water-pollution"){
      res.redirect('water-pollution/watertype')
    }
    else if (incidenttype == "smell"){
      res.redirect('smell/source')
    }
    else {
      res.redirect('location/location-option')
    }
  })

};
