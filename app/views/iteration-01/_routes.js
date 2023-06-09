//
// For guidance on how to create routes see:
// https://prototype-kit.service.gov.uk/docs/create-routes
//
const express = require('express')
const router = express.Router()

router.post('/incident-type-answer', function (req, res) {

  var incidenttype = req.session.data['incident-type']

  if (incidenttype == "other"){
    res.redirect('something-else')
  }
  else {
    res.redirect('location')
  }
})

router.post('/anonymous-answer', function (req, res) {

  // Make a variable and give it the value from 'how-many-balls'
  var anonymous = req.session.data['anonymous']

  if (anonymous == "no"){
    // Send user to next page
    res.redirect('success')
  }
  else {
    res.redirect('personal-details')
  }
})


module.exports = router
