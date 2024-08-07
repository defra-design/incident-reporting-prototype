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
  else if (incidenttype == "water-pollution"){
      res.redirect('water-pollution/watertype')
  }
  else if (incidenttype == "blockage"){
      res.redirect('blockage/river')
  }
  else {
    res.redirect(incidenttype+'/location-map-or-desc')
  }
})

// ALL INCIDENTS

router.post('/other-incident-type-answer', function (req, res) {

  var incidenttype = req.session.data['other-incident-type']

  if (incidenttype == "other"){
    res.redirect('outcomes/something-else')
  }
  else if (incidenttype == "vermin"){
    res.redirect('other/vermin-source')
  }
  else if (incidenttype == "water-pollution"){
    res.redirect('outcomes/report-to-ea-wp')
  }
  else if (incidenttype == "smell"){
    res.redirect('before-you-start/smell-reporter')
  }
  else {
    res.redirect('other/location-map-or-desc')
  }
})

router.post('/vermin-amenity-answer', function (req, res) {

  var source = req.session.data['vermin-amenity']

  if (source == 'dunno'){
    res.redirect('outcomes/something-else')
  }
  else {
    res.redirect('other/other-source-details')
  }
})

router.post('/bys-smell-amenity-answer', function (req, res) {

  var amenity = req.session.data['smell-amenity']

  if (amenity == 'wastesite'){
    // Send user to next page
    res.redirect('outcomes/report-to-ea-smell')
  }
  else if (amenity == 'neighbour' || amenity == 'local') {
    // Send user to next page
    res.redirect('outcomes/la_smell_localsource')
  }
  else if (amenity == 'dunno'){
    // Send user to next page
    res.redirect('outcomes/la_smell_unknownsource')
  }
  else {
    res.redirect('outcomes/report-to-ea-smell')
  }
})

router.post('/bys-smell-source-answer', function (req, res) {

  var source = req.session.data['smell-source']

  if (source == 'yes'){
    res.redirect('before-you-start/smell-amenity')
  }
  else {
    res.redirect('outcomes/la_smell_unknownsource')
  }
})

router.post('/reporter-answer', function (req, res) {

  var source = req.session.data['reporter']

  if (source == 'yes'){
    res.redirect('before-you-start/smell-source')
  }
  else {
    res.redirect('outcomes/do-not-report')
  }
})

router.post('/vermin-source-answer', function (req, res) {

  var source = req.session.data['vermin-source']

  if (source == 'no'){
    res.redirect('outcomes/la_vermin_unknownsource')
  }
  else {
    res.redirect('other/vermin-amenity')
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

// SMELL REMIT

router.post('/smell-source-answer', function (req, res) {

  var source = req.session.data['smell-source']
  var incidenttype = req.session.data['incidentType']

  if (source == 'no'){
    res.redirect('outcomes/la_smell_unknownsource')
  }
  else {
    res.redirect(incidenttype+'/smell-ea-amenity')
  }
})

router.post('/source-details-answer', function (req, res) {

  var response = req.session.data['smell-details']
  var incidenttype = req.session.data['incidentType']

  if (response == 'no'){
    res.redirect('outcomes/la_smell_unknownsource')
  }
  else {
    res.redirect(incidenttype+'/location')
  }
})

router.post('/smells-source-answer', function (req, res) {

  var source = req.session.data['smell-source']
  var incidenttype = req.session.data['incidentType']

  if (source == 'no'){
    res.redirect('outcomes/la_smell_unknownsource')
  }
  else {
    res.redirect(incidenttype+'/smell-description')
  }
})

router.post('/smell-hotsite-answer', function (req, res) {

  var source = req.session.data['hotsites']
  var incidenttype = req.session.data['incidentType']

  if (source == 'no'){
    res.redirect('smell/smell-source-details')
  }
  else {
    res.redirect(incidenttype+'/location')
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

router.post('/location-do-you-know-smells', function (req, res) {

  var check = req.session.data['location-check-smells']

  if (check == "no"){
    res.redirect('smells/location-mapping')
  }
  else {
    res.redirect('smells/location-address')
  }
})

router.post('/smell-regulated-answer', function (req, res) {

  var amenity = req.session.data['ea-regulated']
  var incidenttype = req.session.data['incidentType']

  if (amenity == 'neighbour' || amenity == 'local') {
    // Send user to next page
    res.redirect('outcomes/la_smell_localsource')
  }
  else if (amenity == 'unknown'){
    // Send user to next page
    res.redirect('outcomes/la_smell_unknownsource')
  }
  else if (amenity == 'wastespreading') {
    // Send user to next page
    res.redirect(incidenttype+'/agri-water')
  }
  else {
    res.redirect(incidenttype+'/smell-source-details')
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

// Water quality

router.post('/pollution-source-answer', function (req, res) {

    var source = req.session.data['pollution-watertype']

    if (source.includes("sea")){
        res.redirect('water-pollution/extent-sea')
    }
    else
    {
    res.redirect("water-pollution/extent")
    }
  })


router.post('/extent-small-or-large', function (req, res) {

      var extent = req.session.data['pollution-extent']

      if (extent == 'small'){
        res.redirect('water-pollution/width')
      }
      else {
        res.redirect("water-pollution/extent02")
      }
    })

router.post('/aquaticlife-answer', function (req, res) {

  var deadfish = req.session.data['deadfish']

  if (deadfish == 'no'){
    res.redirect('contact')
  }
  else {
    res.redirect("water-pollution/impact/aquaticlife02")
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

  if (incidenttype == "water-pollution"){
    if ((check == "thisweek") || (check == "date")) {
      res.redirect(incidenttype+'/date')
    }
    else {
      res.redirect(incidenttype+'/appearance')
    }
  }
  else if (incidenttype == "smell"){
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
    res.redirect('water-pollution/when')
  }
  else {
    res.redirect('water-pollution/location-map')
  }
})

router.post('/small-or-large-response', function (req, res) {
    var size = req.session.data['pollution-size']
    var incidenttype = req.session.data['incidentType']

    if (size == 'longer'){
        res.redirect(incidenttype+'/length')
    }
    else if (size == 'larger'){
          res.redirect(incidenttype+'/area')
    }
    else {
        res.redirect(incidenttype+'/reported')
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

//agent view v2-2

router.post("/agent-view-v2-2/description", (req, res) => {
  if (req.body.hasOwnProperty("complete")) {
    req.session.data['create-description-status'] = true;
  } else {
    req.session.data['create-description-status'] = false;
  }
  res.redirect("description");
})

router.get("/agent-view-v2-2/new-report", (req, res) => {
    req.session.data = null
res.redirect('type');
});


// ---------- agent view v2.3 ----------

router.get("/agent-view-v2-3/new-report", (req, res) => {
    req.session.data = null
res.redirect('description');
});

router.post("/agent-view-v2-3/type", (req, res) => {
  var incidenttype = req.session.data['create-type']
  if (incidenttype == "Other"){
    res.redirect('type-another')
  }
  else {
    res.redirect('type')
  }
});


// ---------- agent view v3.1 ----------

router.post("/agent-view-v3-1/cancelreport", (req, res) => {
  req.session.data = null;
res.redirect('description');
});

router.post("/agent-view-v3-1/report-submitted", (req, res) => {
  req.session.data = null;
res.redirect('description');
});

// ---------- agent view v3-2 ----------

// cancel report button
router.post("/agent-view-v3-2/cancelreport", (req, res) => {
  req.session.data = null;
res.redirect('details');
});

router.post("/agent-view-v3-2/report-submitted", (req, res) => {
  req.session.data = null;
res.redirect('details');
});

// incident type validation and routing
router.post("/agent-view-v3-2/details", (req, res) => {
  var incidenttype = req.session.data['create-type']

  if (!incidenttype){
    req.session.data.incidentTypeError = true;
    res.redirect('details.html')
  }  else {

    if (incidenttype == "Water pollution"){
      res.redirect('questions-waterpoll.html')
      req.session.data.incidentTypeError = false;
    }
    else if (incidenttype == "Odour"){
      res.redirect('questions-odour.html')
      req.session.data.incidentTypeError = false;
    }
    else if (incidenttype == "Blockage in a watercourse"){
      res.redirect('questions-blockage.html')
      req.session.data.incidentTypeError = false;
    }
    else {
      res.redirect('questions-generic.html')
      req.session.data.incidentTypeError = false;
    }

  }
});

router.post("/agent-view-v3-2/details-showall", (req, res) => {
  var incidenttype = req.session.data['create-type']

  if (!incidenttype){
    req.session.data.incidentTypeError = true;
    res.redirect('details-showall.html')
  }  else {

    if (incidenttype == "Water pollution"){
      res.redirect('questions-waterpoll.html')
      req.session.data.incidentTypeError = false;
    }
    else if (incidenttype == "Odour"){
      res.redirect('questions-odour.html')
      req.session.data.incidentTypeError = false;
    }
    else if (incidenttype == "Blockage in a watercourse"){
      res.redirect('questions-blockage.html')
      req.session.data.incidentTypeError = false;
    }
    else {
      res.redirect('questions-generic.html')
      req.session.data.incidentTypeError = false;
    }

  }
});




module.exports = router
