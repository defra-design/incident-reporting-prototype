//
// For guidance on how to create routes see:
// https://prototype-kit.service.gov.uk/docs/create-routes
//
const express = require('express')
const router = express.Router()

router.post('/incident-type-answer', function (req, res) {

  var incidenttype = req.session.data['incident-type']

  if (incidenttype == "other"){
    res.redirect('other/incident-type')
  }
  else if (incidenttype == "flooding"){
      res.redirect('flooding/flood-risk')
  }
  else if (incidenttype == "waterquality"){
      res.redirect('waterquality/watertype')
  }
  else if (incidenttype == "blockage"){
      res.redirect('blockage/river')
  }
  else {
    res.redirect(incidenttype+'/location-map-or-desc')
  }
})

router.post('/other-incident-type-answer', function (req, res) {

  var incidenttype = req.session.data['other-incident-type']

  if (incidenttype == "other"){
    res.redirect('outcomes/something-else')
  }
  else {
    res.redirect('other/location-map-or-desc')
  }
})

// SMELLS

router.post('/smell-source-answer', function (req, res) {

  var source = req.session.data['smell-source']
  var incidenttype = req.session.data['incidentType']

  if (source == 'no'){
    res.redirect(incidenttype+'/smell-description')
  }
  else {
    res.redirect(incidenttype+'/reported')
  }
})

router.post('/smell-regulated-answer', function (req, res) {

  var amenity = req.session.data['ea-regulated']
  var incidenttype = req.session.data['incidentType']

  if (amenity == 'neighbour' || amenity == 'local' || amenity == 'rubbish') {
    // Send user to next page
    res.redirect(incidenttype+'/la_smell_localsource')
  }
  else if (amenity == 'unknown'){
    // Send user to next page
    res.redirect(incidenttype+'/la_smell_unknownsource')
  }
  else {
    res.redirect(incidenttype+'/smell-source-details')
  }
})

router.post('/source-details-answer', function (req, res) {

  var response = req.session.data['smell-details']
  var incidenttype = req.session.data['incidentType']

  if (response == 'no'){
    res.redirect(incidenttype+'/la_smell_unknownsource')
  }
  else {
    res.redirect(incidenttype+'/location-home')
  }
})

router.post('/location-home-or-away', function (req, res) {

  var incidenttype = req.session.data['incidentType']
  var check = req.session.data['location-home-or-away']
    if (check == "no"){
      res.redirect(incidenttype+'/location-option')
    }
    else {
      res.redirect(incidenttype+'/location-address')
    }
})

router.post('/reported-answer', function (req, res) {

  var reported = req.session.data['reported']
  var incidenttype = req.session.data['incidentType']

  if (reported == 'no'){
    res.redirect(incidenttype+'/recurring')
  }
  else {
    res.redirect(incidenttype+'/when')
  }
})

router.post('/recurring-answer', function (req, res) {

  var recurring = req.session.data['recurring']
  var incidenttype = req.session.data['incidentType']

  if (recurring == 'no'){
    res.redirect(incidenttype+'/when-new')
  }
  else {
    res.redirect(incidenttype+'/past')
  }
})

router.post('/current-answer', function (req, res) {

  var source = req.session.data['current']
  var incidenttype = req.session.data['incidentType']

  if (source == 'no'){
    res.redirect(incidenttype+'/smell-strength-gone')
  }
  else {
    res.redirect(incidenttype+'/smell-strength')
  }
})

router.post('/effect-on-health-answer', function (req, res) {

  var check = req.session.data['symptoms']
  var incidenttype = req.session.data['incidentType']

  if (check.includes("None")){
    res.redirect(incidenttype+'/otherInfo')
  }
  else {
    res.redirect(incidenttype+'/medical-help')
  }
})


// Water pollution

router.post('/still-or-running', function (req, res) {

    var type = req.session.data['pollution-watertype']
    var incidenttype = req.session.data['incidentType']

    if ((type == "sea") || (type == "lake")) {
        res.redirect(incidenttype+'/less-than-100-sq-metres')
    }
    else
    {
    res.redirect(incidenttype+'/less-than-10-metres')
    }
  })

router.post('/flow-small-or-large-response', function (req, res) {
    var size = req.session.data['pollution-size']
    var incidenttype = req.session.data['incidentType']

    if (size == 'larger'){
        res.redirect(incidenttype+'/length')
    }
    else {
        res.redirect(incidenttype+'/effect-on-wildlife')
    }
})

router.post('/still-small-or-large-response', function (req, res) {
  var size = req.session.data['pollution-size']
  var incidenttype = req.session.data['incidentType']

  if (size == 'larger'){
      res.redirect(incidenttype+'/area')
  }
  else {
      res.redirect(incidenttype+'/other-information')
  }
})

router.post('/aquaticlife-answer', function (req, res) {

  var deadfish = req.session.data['deadfish']

  if (deadfish == 'no'){
    res.redirect('contact')
  }
  else {
    res.redirect("waterquality/impact/aquaticlife02")
  }
})

// Contact details

router.post('/anonymous-answer', function (req, res) {

  // Make a variable and give it the value from 'how-many-balls'
  var anonymous = req.session.data['anonymous']

  if (anonymous == "no"){
    // Send user to next page
    res.redirect('updates')
  }
  else {
    res.redirect('outcomes/success')
  }
})

router.post('/contact-answer', function (req, res) {

  var emailaddress = req.session.data['contact-by-email']

  if (emailaddress){
    res.redirect('volunteer-media')
  }
  else {
    res.redirect('volunteer-media-contact')
  }
})


// Universal

router.post('/previously-reported', function (req, res) {

  var incidenttype = req.session.data['incidentType']
  var check = req.session.data['reported']

  if (check == "no"){
    res.redirect(incidenttype+'/recurring')
  }
  else {
    res.redirect(incidenttype+'/when')
  }
})

router.post('/when-seen-answer', function (req, res) {

  var incidenttype = req.session.data['incidentType']
  var check = req.session.data['when']

  if (incidenttype == "waterquality"){
    if ((check == "thisweek") || (check == "date")) {
      res.redirect(incidenttype+'/date')
    }
    else {
      res.redirect(incidenttype+'/appearance')
    }
  }
  else if (incidenttype == "smells"){
    if ((check == "thisweek") || (check == "date")) {
      res.redirect('smells/date')
    }
    else {
      res.redirect('smells/current')
    }
  }
  else if (incidenttype == "blockage"){
    if ((check == "thisweek") || (check == "date")) {
      res.redirect('blockage/date')
    }
    else {
      res.redirect('blockage/flood-possibility')
    }
  }
  else {
    if (check == "thisweek"){
      res.redirect(incidenttype+'/date')
    }
    else {
      res.redirect(incidenttype+'/appearance')
    }
  }
})

router.post('/recurring-answer', function (req, res) {

  var incidenttype = req.session.data['incidentType']
  var check = req.session.data['recurring']

  if (check == "no"){
    res.redirect(incidenttype+'/when')
  }
  else {
    res.redirect(incidenttype+'/past')
  }
})

// Location

router.post('/location-option-answer', function (req, res) {

  var incidenttype = req.session.data['incidentType']
  var check = req.session.data['location-method']


    if (check == "map"){
      res.redirect(incidenttype+'/location-map')
    }
    else if (check == "address"){
      res.redirect(incidenttype+'/location-address')
    }
    else {
      res.redirect(incidenttype+'/location-description')
    }
})

router.post('/location-do-you-know', function (req, res) {

  var check = req.session.data['location-check']

  if (check == "no"){
    res.redirect('location/location-mapping')
  }
  else {
    res.redirect('location/location-address')
  }
})

router.post('/location-home-or-away', function (req, res) {

  var incidenttype = req.session.data['incidentType']
  var risk = req.session.data['flood-or-risk']
  var check = req.session.data['location-home-or-away']

  if (check == "no"){
    res.redirect(incidenttype+'/'+risk+'/location-map-or-desc')
  }
  else {
    res.redirect(incidenttype+'/'+risk+'/location-address')
  }
})

router.post('/location-mapping', function (req, res) {

  var check = req.session.data['location-mapping']

  if (check == "no"){
    res.redirect('location/location-description')
  }
  else {
    res.redirect('location/location-address')
  }
})

router.post('/location-mapping-pinpoint', function (req, res) {

  var check = req.session.data['location-mapping-pinpoint']

  if (check == "no"){
    res.redirect('location/location-end')
  }
  else {
    res.redirect('location/location-mapping-option')
  }
})


router.post('/location-mapping-check', function (req, res) {

  var check = req.session.data['location-mapping-check']

  if (check == "no"){
    res.redirect('location/location-description')
  }
  else {
    res.redirect('location/location-end')
  }
})

// mapping for incidents

//water quality
router.post('/location-mapping-pinpoint-waterquality', function (req, res) {

  var check = req.session.data['location-mapping-pinpoint-waterquality']

  if (check == "no"){
    res.redirect('waterquality/when')
  }
  else {
    res.redirect('waterquality/location-map')
  }
})

//illegal fishing
router.post('/location-mapping-pinpoint-fishing', function (req, res) {

  var check = req.session.data['location-mapping-pinpoint-fishing']

  if (check == "no"){
    res.redirect('fishing/current')
  }
  else {
    res.redirect('fishing/location-map')
  }
})

//smells
router.post('/location-do-you-know-smells', function (req, res) {

  var check = req.session.data['location-check-smells']

  if (check == "no"){
    res.redirect('smells/location-mapping')
  }
  else {
    res.redirect('smells/location-address')
  }
})

router.post('/location-mapping-smells', function (req, res) {

  var check = req.session.data['location-mapping-smells']

  if (check == "no"){
    res.redirect('smells/location-description')
  }
  else {
    res.redirect('smells/location-address')
  }
})

router.post('/location-mapping-pinpoint-smells', function (req, res) {

  var check = req.session.data['location-mapping-pinpoint-smells']

  if (check == "no"){
    res.redirect('smells/when')
  }
  else {
    res.redirect('smells/location-mapping-option')
  }
})

//flood
router.post('/location-do-you-know-flood', function (req, res) {

  var check = req.session.data['location-check-flood']

  if (check == "no"){
    res.redirect('flooding/flood/location-mapping')
  }
  else {
    res.redirect('flooding/flood/location-address')
  }
})

router.post('/location-mapping-flood', function (req, res) {

  var check = req.session.data['location-mapping-flood']

  if (check == "no"){
    res.redirect('flooding/flood/location-description')
  }
  else {
    res.redirect('flooding/flood/location-address')
  }
})

router.post('/location-mapping-pinpoint-flood', function (req, res) {

  var check = req.session.data['location-mapping-pinpoint-flood']

  if (check == "no"){
    res.redirect('flooding/flood/when')
  }
  else {
    res.redirect('flooding/flood/location-mapping-option')
  }
})

//flood-risk
router.post('/location-do-you-know-flood-risk', function (req, res) {

  var check = req.session.data['location-check-flood-risk']

  if (check == "no"){
    res.redirect('flooding/risk/location-mapping')
  }
  else {
    res.redirect('flooding/risk/location-address')
  }
})

router.post('/location-mapping-flood-risk', function (req, res) {

  var check = req.session.data['location-mapping-flood-risk']

  if (check == "no"){
    res.redirect('flooding/risk/location-description')
  }
  else {
    res.redirect('flooding/risk/location-address')
  }
})

router.post('/location-mapping-pinpoint-flood-risk', function (req, res) {

  var check = req.session.data['location-mapping-pinpoint-flood-risk']

  if (check == "no"){
    res.redirect('flooding/risk/cause')
  }
  else {
    res.redirect('flooding/risk/location-mapping-option')
  }
})

//flood-common (not used yet)
router.post('/location-do-you-know-flood-common', function (req, res) {

  var check = req.session.data['location-check-flood-common']

  if (check == "no"){
    res.redirect('flooding/common-includes/location-mapping')
  }
  else {
    res.redirect('flooding/common-includes/location-address')
  }
})

router.post('/location-mapping-flood-common', function (req, res) {

  var check = req.session.data['location-mapping-flood-common']

  if (check == "no"){
    res.redirect('flooding/common-includes/location-description')
  }
  else {
    res.redirect('flooding/common-includes/location-address')
  }
})

router.post('/location-mapping-pinpoint-flood-common', function (req, res) {

  var check = req.session.data['location-mapping-pinpoint-flood-common']

  if (check == "no"){
    res.redirect('flooding/common-includes/cause')
  }
  else {
    res.redirect('flooding/common-includes/location-mapping-option')
  }
})


//agent

router.post('/agent-signin', function (req, res) {

  var user = req.session.data['user']

  if (user == "dutyofficer"){
    res.redirect('agent-view/duty-officer/home')
  }
  else {
    res.redirect('agent-view/home')
  }
})

module.exports = router
