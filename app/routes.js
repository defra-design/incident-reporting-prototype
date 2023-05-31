//
// For guidance on how to create routes see:
// https://prototype-kit.service.gov.uk/docs/create-routes
//

const govukPrototypeKit = require('govuk-prototype-kit')
const router = govukPrototypeKit.requests.setupRouter()

// Add your routes here

router.post('/incident-type-answer', function (req, res) {

  // Make a variable and give it the value from 'how-many-balls'
  var incidenttype = req.session.data['incident-type']

  // Check whether the variable matches a condition
  if (incidenttype == "other"){
    // Send user to next page
    res.redirect('/something-else')
  } else {
    // Send user to ineligible page
    res.redirect('/location')
  }
})

router.post('/location-answer', function (req, res) {

  // Make a variable and give it the value from 'how-many-balls'
  var incidenttype = req.session.data['incident-type']

  // Check whether the variable matches a condition
  if (incidenttype == "smell"){
    // Send user to next page
    res.redirect('/personal-details')
  }
  else if (incidenttype == "illegal-fishing"){
    // Send user to next page
    res.redirect('/fishing/illegality')
  }
  else {
    // Send user to ineligible page
    res.redirect('/success')
  }

})

router.post('/fishing-activity-answer', function (req, res) {

  // Make a variable and give it the value from 'how-many-balls'
  var whyillegal = req.session.data['fish-illegality']

  if (whyillegal.includes("equipment")){
      res.redirect("/fishing/equipment")
  } else {
      res.redirect("/fishing/type-of-fish")
  }
})

router.post('/anonymous-answer', function (req, res) {

  // Make a variable and give it the value from 'how-many-balls'
  var anonymous = req.session.data['anonymous']

  if (anonymous == "no"){
    // Send user to next page
    res.redirect('/success')
  }
  else {
      res.redirect("/personal-details")
  }
})
