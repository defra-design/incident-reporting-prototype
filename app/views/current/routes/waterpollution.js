module.exports = (router) => {

  router.post('/location-current', function (req, res) {
    let GPSLocationCheck = req.session.data['GPS-location-check']

    if (GPSLocationCheck == "wrong")
      {
        res.redirect("water-pollution/location-option")
      }
    else if (GPSLocationCheck == "edit")
      {
        res.redirect("water-pollution/location-map-showGPS")
      } 
    else {
        res.redirect("water-pollution/when")
      } 
      })


  router.post('/location-mapping-pinpoint-waterquality', function (req, res) {

      var check = req.session.data['location-mapping-pinpoint-waterquality']
    
      if (check == "no"){
        res.redirect('water-pollution/when')
      }
      else {
        res.redirect('water-pollution/location-map')
      }
    })
    
    router.post('/small-or-large-response', function (req, res) {
        var size = req.session.data['pollution-size']
        var water = req.session.data['pollution-watertype']
    
        if ((water.includes("sea") || water.includes("lake")) && size == 'Yes'){
            res.redirect('water-pollution/area')
        }
        else if (size == 'Yes'){
              res.redirect('water-pollution/length')
        }
        else {
            res.redirect('water-pollution/when')
        }
    })
    
    
    router.post('/location-mapping-option', function (req, res) {
      console.log(`OSGB point from map: ${req.session.data['point']}`)
      if (req.session.data['pollution-watertype'])
        {
        var source = req.session.data['pollution-watertype']
    
        if (source.includes("sea") || source.includes("lake")) {
            res.redirect('water-pollution/more-than-100-sq-metres')
        }
        else {
            res.redirect('water-pollution/more-than-10-metres')
        }
      }
      else {
          res.redirect('water-pollution/more-than-10-metres')
      }
    })
    
    router.post('/location-mapping-option-alt', function (req, res) {
      console.log(`OSGB point from map: ${req.session.data['point']}`)
      var source = req.session.data['pollution-watertype']
    
      if (source.includes("sea") || source.includes("lake")) {
          res.redirect('water-pollution/reported')
      }
      else {
          res.redirect('water-pollution/width')
      }
    })

};



