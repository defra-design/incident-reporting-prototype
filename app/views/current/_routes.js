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


// Fishing

router.post('/fishing-reason-answer', function (req, res) {

  var whyillegal = req.session.data['fish-illegality']

  if (whyillegal.includes("equipment")){
      res.redirect("fishing/equipment")
  } else {
      res.redirect("fishing/type-of-fish")
  }
})

router.post('/caughtorkilled-answer', function (req, res) {

  var fishtaken = req.session.data['fish-taken']

  if (fishtaken == 'yes'){
    res.redirect('fishing/number-of-fish')
  }
  else {
      res.redirect("fishing/otherInfo")
  }
})

router.post('/caughtorkilled-answer-new', function (req, res) {

  var fishtaken = req.session.data['fish-taken']

  if (fishtaken == 'no'){
    res.redirect('fishing/otherInfo')
  }
  else {
      res.redirect("fishing/otherInfo")
  }
})

router.post('/fishing-current-answer', function (req, res) {

  var ongoing = req.session.data['ongoing']

  if (ongoing == 'yes'){
      res.redirect('fishing/reportreason')
  }
  else {
      res.redirect("fishing/when")
  }
})

router.post('/fish-type-answer', function (req, res) {

  var fishtype = req.session.data['fish-type']

  if (fishtype.includes("salmon")){
      res.redirect("fishing/number-of-fish")
  }
  else {
      res.redirect("fishing/caughtorkilled")
  }
})

// Flooding

router.post('/flood-risk-answer', function (req, res) {

  var risk = req.session.data['flood-or-risk']
  if (risk == "past"){
    res.redirect('outcomes/historic-flooding')
  }
  else {
  res.redirect("flooding/"+risk+"/source")
  }
})

// optional - exit loop to check for flood before reporting

router.post('/flood-check-answer', function (req, res) {

  var check = req.session.data['flood-check']

  if (check == "no"){
    res.redirect('flooding/flood-risk')
  }
  else {
    res.redirect('flooding/flood-risk')
  }
})

// optional - exit loop to whether in EA remit

router.post('/flood-source-answer', function (req, res) {

    var source = req.session.data['flood-source']
    var risk = req.session.data['flood-or-risk']

    if (source.includes("utilities") || source.includes("minor-river") || source.includes("drains")){
        res.redirect('outcomes/contact-local-council')
    }
    else
    {
    res.redirect("flooding/"+risk+"/location-map-or-desc")
    }
  })

// SMELLS

router.post('/smell-source-answer', function (req, res) {

  var source = req.session.data['smell-source']

  if (source == 'no'){
    res.redirect('smells/smell-description')
  }
  else {
    res.redirect("smells/reported")
  }
})

router.post('/current-answer', function (req, res) {

  var source = req.session.data['current']

  if (source == 'no'){
    res.redirect('smells/smell-strength-gone')
  }
  else {
    res.redirect("smells/smell-strength")
  }
})


// Water quality

router.post('/pollution-source-answer', function (req, res) {

    var source = req.session.data['pollution-watertype']

    if (source.includes("sea")){
        res.redirect('waterquality/extent-sea')
    }
    else
    {
    res.redirect("waterquality/extent")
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

// blockages

router.post('/blockage-cause-answer', function (req, res) {

  var cause = req.session.data['block-cause']
  if (cause == "blockage"){
    res.redirect('blockage/location-map-or-desc')
  }
  else {
    res.redirect('blockage/source')
  }
})

router.post('/main-river-answer', function (req, res) {

  var mainriver = req.session.data['main-river']

  if (mainriver == "Yes"){
    // Send user to next page
    res.redirect('blockage/rivername')
  }
  else {
    res.redirect('outcomes/contact-local-council-blockages')
  }
})

router.post('/ea-asset-answer', function (req, res) {

  var remit = req.session.data['ea-asset']

  if (remit == "yes"){
    // Send user to next page
    res.redirect('blockage/cause')
  }
  else if (remit == "dunno"){
    // Send user to next page
    res.redirect('outcomes/call-us')
  }
  else {
    res.redirect('outcomes/contact-local-council-blockages')
  }
})

router.post('/flood-possibility-answer', function (req, res) {

  var floodpossibility = req.session.data['flood-possibility']

  if (floodpossibility == "flood"){
    // Send user to next page
    res.redirect('blockage/flood-risk-danger')
  }
  else if (floodpossibility == "yes"){
    // Send user to next page
    res.redirect('blockage/flood-imminence')
  }
  else {
    res.redirect('blockage/otherInfo')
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

router.post('/location-home-or-away', function (req, res) {

  var incidenttype = req.session.data['incidentType']
  var risk = req.session.data['flood-or-risk']
  var check = req.session.data['location-home-or-away']
  if (incidenttype == "flooding"){
    if (check == "no"){
      res.redirect(incidenttype+'/'+risk+'/location-map-or-desc')
    }
    else {
      res.redirect(incidenttype+'/'+risk+'/location-address')
    }
  }
  else {
    if (check == "no"){
      res.redirect(incidenttype+'/location-map-or-desc')
    }
    else {
      res.redirect(incidenttype+'/location-address')
    }
  }
})

router.post('/location-map-or-desc', function (req, res) {

  var incidenttype = req.session.data['incidentType']
  var risk = req.session.data['flood-or-risk']
  var check = req.session.data['location-map-or-desc']

  if (incidenttype == "flooding"){
    if (check == "map"){
      res.redirect(incidenttype+'/'+risk+'/location-mapping-option')
    }
    else if (check == "address"){
      res.redirect(incidenttype+'/'+risk+'/location-address-option')
    }
    else {
      res.redirect(incidenttype+'/'+risk+'/location-desc-option')
    }
  }
  else {
    if (check == "map"){
      res.redirect(incidenttype+'/location-mapping-option')
    }
    else if (check == "address"){
      res.redirect(incidenttype+'/location-address-option')
    }
    else if (check == "coordinates"){
      res.redirect(incidenttype+'/when')
    }
    else if (check == "w3w"){
      res.redirect(incidenttype+'/when')
    }
    else {
      res.redirect(incidenttype+'/location-desc-option')
    }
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

router.post('/location-mapping-option', function (req, res) {
  console.log(`OSGB point from map: ${req.session.data['point']}`)
  res.redirect('waterquality/reported')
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
