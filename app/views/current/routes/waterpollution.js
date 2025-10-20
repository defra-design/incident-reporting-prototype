module.exports = (router) => {

    router.post('/large-or-small-response', function (req, res) {
        var size = req.session.data['pollution-size']
        var water = req.session.data['pollution-watertype']

        if ((water.includes("sea") || water.includes("lake")) && size == 'Yes'){
            res.redirect('water-pollution/area')
        }
        else if (size == 'Yes'){
              res.redirect('water-pollution/length')
        }
        else {
            res.redirect('water-pollution/substance')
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
