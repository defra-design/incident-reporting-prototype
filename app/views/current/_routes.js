const express = require('express')
const router = express.Router()


// Media upload route
  const multer = require('multer')
  const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, 'app/assets/uploads/')
    },
    filename: function (req, file, cb) {
      cb(null, file.originalname)
    }
  })
  const upload = multer({storage: storage})
  
  router.post('/media-upload/upload', upload.single('fileUpload'), function (req, res) {
      console.log(req.file)
      console.log("test!")
      
      
      req.session.data.fileName = req.file.filename
      
      console.log(req.file.fileName)

      res.redirect('check');
  })



// incident specific routes
require("./routes/fishing")(router);
require("./routes/waterpollution")(router);
require("./routes/regulated-activity")(router);
require("./routes/blockage")(router);
require("./routes/date-and-time")(router);
// require("./routes/media-upload")(router);
require("./routes/location")(router);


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
    res.redirect('outcomes/la_smell_localsource')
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

// Contact details

router.post('/anonymous-answer', function (req, res) {

  var anonymous = req.session.data['anonymous']

  if (anonymous == "no"){
    // Send user to next page
    res.redirect('updates')
  }
  else {
    res.redirect('outcomes/success')
  }
})

router.post('/contact-details-answer', function (req, res) {

  var isdev = req.session.data['contact-dev']
  var email = req.session.data['contact-by-email']
  var phone = req.session.data['contact-by-phone']

  if (isdev){
    // Send user to next page
    res.redirect('images-and-video')
  }
  else if (email || phone){
    // Send user to next page
    res.redirect('contact-permission')
  }
  else {
    res.redirect('images-and-video')
  }
})

router.post('/contact-answer', function (req, res) {

  var contact = req.session.data['contact-dev']

  if (contact == "Yes"){
    res.redirect('contact-details')
  }
  else {
    res.redirect('images-and-video')
  }
})




// optional - exit loop to whether in EA remit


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

router.post('/hotsite-answer', function (req, res) {

  var source = req.session.data['hotsites']

  if (source == 'no'){
    res.redirect('smell/smell-source-details')
  }
  else {
    res.redirect('incident-type')
  }
})

router.post('/smell-regulated-answer', function (req, res) {

  var amenity = req.session.data['ea-regulated']
  var incidenttype = req.session.data['incidentType']

  if (amenity == 'neighbour' || amenity == 'local' || amenity == 'rubbish') {
    // Send user to next page
    res.redirect('outcomes/la_smell_localsource')
  }
  else if (amenity == 'unknown'){
    // Send user to next page
    res.redirect('outcomes/la_smell_unknownsource')
  }
  else {
    res.redirect(incidenttype+'/smell-source-details')
  }
})


// Water quality

router.post('/aquaticlife-answer', function (req, res) {

  var deadfish = req.session.data['deadfish']

  if (deadfish == 'no'){
    res.redirect('contact')
  }
  else {
    res.redirect("water-pollution/impact/aquaticlife02")
  }
})


//time and date

router.post('/date-and-time-next', function (req, res) {
    let when = req.session.data['when'];

    if (req.session.data['recent-time'])
      {
        let incidentype = req.session.data['incident-type'];
        if ((incidentype == "noise") || (incidentype == "vermin") || (incidentype == "dust") )
          {
          res.redirect("regulated-sites/recurring")
        }
        else {
          res.redirect("date-and-time/next-question")
        }
      }
    else if (when == "Earlier today" || when == "Yesterday"){
        res.redirect("date-and-time/time")
    }
    else if (when == "Before yesterday") {
        res.redirect("date-and-time/date")
    } else {
        let incidentype = req.session.data['incident-type'];
        if ((incidentype == "noise") || (incidentype == "vermin") || (incidentype == "dust") )
          {
          res.redirect("regulated-sites/recurring")
        }
        else {
          res.redirect("date-and-time/next-question")
        }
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
      res.redirect('blockage/water-level')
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
      res.redirect(incidenttype+'/'+risk+'/location-option')
    }
    else {
      res.redirect(incidenttype+'/'+risk+'/location-address')
    }
  }
  else if (incidenttype == "smell"){
    if (check == "no"){
      res.redirect(incidenttype+'/location-option')
    }
    else {
      res.redirect('address-lookup/address-search')
    }
  }
  else {
    if (check == "no"){
      res.redirect('location/location-option')
    }
    else {
      res.redirect('location/address-search')
    }
  }
})

router.post('/location-option-answer', function (req, res) {

  var incidenttype = req.session.data['incidentType']
  var check = req.session.data['location-method']


    if (check == "map"){
      res.redirect(incidenttype+'/location-map')
    }
    else if (check == "GPS"){
      res.redirect(incidenttype+'/location-current')
    }
    else if (check == "address"){
      res.redirect(incidenttype+'/location-address')
    }
    else {
      res.redirect(incidenttype+'/location-description')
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

router.post('/check-answers-routing', function (req, res) {

  var incidenttype = req.session.data['incidentType']
  res.redirect('check-answers/'+incidenttype+'.html')
})


// incident specific routing

//SMELL

router.post('/effect-on-health-answer', function (req, res) {

  var check = req.session.data['symptoms']
  if (!(check)){
    res.redirect('contact-details')
  }
  else if (check.includes("None")){
    res.redirect('contact-details')
  }
  else {
    res.redirect('smell/medical-help')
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

// -------------------------------------
// ---------- agent view v2.2 ----------
// -------------------------------------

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


// -------------------------------------
// ---------- agent view v2.3 ----------
// -------------------------------------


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

// ---- Error messaging for manage a report agent view ----- //

router.post('/manage-report-routing', function (req, res) {
    let nirs = req.session.data['nirsEntry']
    let ngrEntry = req.session.data['ngr']
    let category = req.session.data['category']
    let categoryReason = req.session.data['category-reason']
    req.session.data.nirsEntryError = [];
    if (nirs === undefined || ngrEntry.length == 0 ) {
        if (ngrEntry.length == 0) {
          req.session.data.nirsEntryError.push({
          text: "Enter a national grid reference, like SP 23916 82277",
          href: "#ngr"
          })
        }
        if (nirs === undefined) {
          req.session.data.nirsEntryError.push({
          text: "Select 'yes' if you want to send the report to NIRS",
          href: "#nirsEntry"
          })
        }
    res.redirect('agent-view-v2-3/view-reports/waterquality_manage')
    }
    else if (nirs == "yes") {
        if (ngrEntry.length == 0 || category === undefined || categoryReason.length == 0) {
          if (ngrEntry.length == 0) {
            req.session.data.nirsEntryError.push({
            text: "Enter a national grid reference, like SP 23916 82277",
            href: "#ngr"
            })
          }
          if (category === undefined) {
              req.session.data.nirsEntryError.push({
              text: "Select a category",
              href: "#nirsEntry"
              })
            }
          if (categoryReason.length == 0) {
              req.session.data.nirsEntryError.push({
              text: "Enter a reason for categorisation",
              href: "#nirsEntry"
              })
            }
            res.redirect('agent-view-v2-3/view-reports/waterquality_manage')
        }
        else {
          res.redirect('agent-view-v2-3/view-reports/report-submitted')
        }
    }
    else if (nirs == "no") {
        res.redirect('agent-view-v2-3/view-reports/archived')
    }
})


// -------------------------------------
// ---------- agent view v3.1 ----------
// -------------------------------------

router.get("/agent-view-v3-1/new-report", (req, res) => {
  req.session.data = null
res.redirect('description');
});

router.post("/agent-view-v3-1/report-submitted", (req, res) => {
  req.session.data = null
res.redirect('description');
});

router.post("/agent-view-v3-1/description", (req, res) => {
  let incidenttype = req.session.data["create-type"]

  if ((!incidenttype) || (incidenttype == "Water pollution") || (incidenttype == "Odour") || (incidenttype == "Blockage in a watercourse") ){
    res.redirect('description')
  }
  else {
    res.redirect('description-showall')
  }
});

// Validation on "Check report" button click:
router.post("/agent-view-v3-1/checkreport", (req, res) => {

  let description = req.session.data["create-description"]
  let type = req.session.data["create-type"]

  let firstName = req.session.data["create-reporter-first-name"]
  let lastName = req.session.data["create-reporter-last-name"]
  let email = req.session.data["create-reporter-email"]
  let phone = req.session.data["create-reporter-phone"]
  let anonymous = req.session.data["create-reporter-decline"]
  let notifyMethod = req.session.data["create-method-notified"]
  let notifyDay = req.session.data["create-date-notified-day"]
  let notifyMonth = req.session.data["create-date-notified-month"]
  let notifyYear = req.session.data["create-date-notified-year"]
  let notifyTime = req.session.data["create-date-notified-time"]
  let contactConsent = req.session.data["create-reporter-contact"]
  let photos = req.session.data["create-reporter-photos"]
  let gridref = req.session.data["create-location-gridref"]
  let dateObserved = req.session.data["create-date-observed"]

  req.session.data.descriptionError = [];
  req.session.data.reporterError = [];
  req.session.data.locationError = [];
  req.session.data.dateError = [];

  // Incident description validation
  if (!description) {
    req.session.data.descriptionError.push({
      text: "Enter an incident description",
      href: "#create-description",
    });
  }
  if (!type) {
    req.session.data.descriptionError.push({
      text: "Select an incident type",
      href: "#create-type",
    });
  }
  if (req.session.data.descriptionError.length > []) {
    res.redirect("description");
  } else {

    // Reporter validation
    if (!firstName & !anonymous) {
      req.session.data.reporterError.push({
        text: "Enter a first name",
        href: "#create-reporter-first-name",
      });
    }
    if (!lastName & !anonymous) {
      req.session.data.reporterError.push({
        text: "Enter a last name",
        href: "#create-reporter-last-name",
      });
    }
    if (!email & !anonymous) {
      req.session.data.reporterError.push({
        text: "Enter an email address",
        href: "#create-reporter-email",
      });
    }
    if (!phone & !anonymous) {
      req.session.data.reporterError.push({
        text: "Enter a phone number",
        href: "#create-reporter-phone",
      });
    }
    if ((notifyMethod == "Email") & (!notifyDay || !notifyMonth || !notifyYear || !notifyTime)) {
      req.session.data.reporterError.push({
        text: "Enter the date and time the email was received",
        href: "#create-method-notified",
      });
    }
    if (!contactConsent) {
      req.session.data.reporterError.push({
        text: "Select contact consent preference",
        href: "#create-reporter-contact",
      });
    }
    if (!photos) {
      req.session.data.reporterError.push({
        text: "Select reporter photo option",
        href: "#create-reporter-photos",
      });
    }
    if (req.session.data.reporterError.length > []) {
      res.redirect("reporter");
    } else {

      // Location validation
      if (!gridref) {
        req.session.data.locationError.push({
          text: "Enter a grid reference",
          href: "#create-location-gridref",
        });
      } if (req.session.data.locationError.length > []) {
        res.redirect("location");
      } else {

        // Date validation
        if (!dateObserved) {
          req.session.data.dateError.push({
            text: "Select a date",
            href: "#create-date-observed",
          });
        } if (req.session.data.dateError.length > []) {
          res.redirect("date");
        } else {

        res.redirect("check");
      }
    }
    }
  }
});


// -------------------------------------
// ---------- agent view v3.2 ----------
// -------------------------------------

router.get("/agent-view-v3-2/new-report", (req, res) => {
  req.session.data = null
res.redirect('description');
});

router.post("/agent-view-v3-2/report-submitted", (req, res) => {
  req.session.data = null
res.redirect('description');
});

router.post("/agent-view-v3-2/description", (req, res) => {
  let incidenttype = req.session.data["create-type"]

  if ((!incidenttype) || (incidenttype == "Water pollution") || (incidenttype == "Odour") || (incidenttype == "Blockage in a watercourse") ){
    res.redirect('description')
  }
  else {
    res.redirect('description-showall')
  }
});

// Validation on "Check report" v 3.2 button click:
router.post("/agent-view-v3-2/checkreport", (req, res) => {

  let description = req.session.data["create-description"]
  let type = req.session.data["create-type"]
  let notifyMethod = req.session.data["create-method-notified"]
  let notifyDay = req.session.data["create-date-notified-day"]
  let notifyMonth = req.session.data["create-date-notified-month"]
  let notifyYear = req.session.data["create-date-notified-year"]
  let notifyTime = req.session.data["create-date-notified-time"]

  let photos = req.session.data["create-reporter-photos"]
  let email = req.session.data["create-reporter-email"]

  let locationChoice = req.session.data["create-locationChoice"]
  let gridref = req.session.data["create-location-gridref"]
  let postcode = req.session.data["create-location-postcode"]
  let firstLineAddress = req.session.data["create-location-firstLineAddress"]

  let dateObserved = req.session.data["create-date-observed"]
  let todayTime = req.session.data["create-date-observed-todaytime"]
  let yesterdayTime = req.session.data["create-date-observed-yesterdaytime"]
  let otherdateDay = req.session.data["create-date-observed-otherdate-day"]
  let otherdateMonth = req.session.data["create-date-observed-otherdate-month"]
  let otherdateYear = req.session.data["create-date-observed-otherdate-year"]
  let otherdateTime = req.session.data["create-date-observed-otherdate-time"]

  req.session.data.descriptionError = [];
  req.session.data.reporterError = [];
  req.session.data.locationError = [];
  req.session.data.dateError = [];

  // Incident description validation
  if (!description) {
    req.session.data.descriptionError.push({
      text: "Enter an incident description",
      href: "#create-description",
    });
  }
  if (!type) {
    req.session.data.descriptionError.push({
      text: "Select an incident type",
      href: "#create-type",
    });
  }
  if ((notifyMethod == "Email") & (!notifyDay)) {
    req.session.data.descriptionError.push({
      text: "Enter the day the email was received",
      href: "#create-date-notified-day",
    });
  }
  if ((notifyMethod == "Email") & (!notifyMonth)) {
    req.session.data.descriptionError.push({
      text: "Enter the month the email was received",
      href: "#create-date-notified-month",
    });
  }
  if ((notifyMethod == "Email") & (!notifyYear)) {
    req.session.data.descriptionError.push({
      text: "Enter the year the email was received",
      href: "#create-date-notified-year",
    });
  }
  if ((notifyMethod == "Email") & (!notifyTime)) {
    req.session.data.descriptionError.push({
      text: "Enter the time the email was received",
      href: "#create-date-notified-time",
    });
  }
  if (req.session.data.descriptionError.length > []) {
    res.redirect("description");
  } else {

    // Reporter validation
    if (!photos) {
      req.session.data.reporterError.push({
        text: "Select reporter photo option",
        href: "#create-reporter-photos",
      });
    }
    if ((photos == "Yes") & (email == "")) {
      req.session.data.reporterError.push({
        text: "Enter an email address",
        href: "#create-reporter-email",
      });
    }
    if (req.session.data.reporterError.length > []) {
      res.redirect("reporter");
    } else {

      // Location validation
      if (!locationChoice) {
        req.session.data.locationError.push({
          text: "Select location choice",
          href: "#create-locationChoice",
        });
      }
      if ((locationChoice == "National grid reference") & (!gridref)) {
        req.session.data.locationError.push({
          text: "Enter a grid reference",
          href: "#create-location-gridref",
        });
      }
      if ((locationChoice == "Address") & ((!postcode) || (!firstLineAddress))) {
        req.session.data.locationError.push({
          text: "Enter an address",
          href: "#create-location-postcode",
        });
      }
      if (req.session.data.locationError.length > []) {
        res.redirect("location");
      } else {

        // Date validation
        if (!dateObserved) {
          req.session.data.dateError.push({
            text: "Select a date",
            href: "#create-date-observed",
          });
        }
        if ((dateObserved == "Today") & (!todayTime)) {
          req.session.data.dateError.push({
            text: "Enter a time",
            href: "#create-date-observed-todaytime",
          });
        }
        if ((dateObserved == "Yesterday") & (!yesterdayTime)) {
          req.session.data.dateError.push({
            text: "Enter a time",
            href: "#create-date-observed-yesterdaytime",
          });
        }
        if ((dateObserved == "Before then") & (!otherdateDay)) {
          req.session.data.dateError.push({
            text: "Enter a day",
            href: "#create-date-observed-otherdate-day",
          });
        }
        if ((dateObserved == "Before then") & (!otherdateMonth)) {
          req.session.data.dateError.push({
            text: "Enter a month",
            href: "#create-date-observed-otherdate-month",
          });
        }
        if ((dateObserved == "Before then") & (!otherdateYear)) {
          req.session.data.dateError.push({
            text: "Enter a year",
            href: "#create-date-observed-otherdate-year",
          });
        }

        if ((dateObserved == "Before then") & (!otherdateTime)) {
          req.session.data.dateError.push({
            text: "Enter a time",
            href: "#create-date-observed-otherdate-time",
          });
        }
        if (req.session.data.dateError.length > []) {
          res.redirect("date");
        } else {

        res.redirect("check");
      }
    }
    }
  }
});


// -------------------------------------
// ---------- agent view v3.3 ----------
// -------------------------------------

router.get("/agent-view-v3-3/new-report", (req, res) => {
  req.session.data = null
res.redirect('description');
});

router.post("/agent-view-v3-3/report-submitted", (req, res) => {
  req.session.data = null
res.redirect('description');
});

router.post("/agent-view-v3-3/description", (req, res) => {
  let incidenttype = req.session.data["create-type"]

  if ((!incidenttype) || (incidenttype == "Water pollution") || (incidenttype == "Odour") || (incidenttype == "Blockage in a watercourse") ){
    res.redirect('description')
  }
  else {
    res.redirect('description-showall')
  }
});

// Validation on "Check report" v 3.3 button click:
router.post("/agent-view-v3-3/checkreport", (req, res) => {

  let description = req.session.data["create-description"]
  let type = req.session.data["create-type"]
  let notifyMethod = req.session.data["create-method-notified"]
  let notifyDay = req.session.data["create-date-notified-day"]
  let notifyMonth = req.session.data["create-date-notified-month"]
  let notifyYear = req.session.data["create-date-notified-year"]
  let notifyTime = req.session.data["create-date-notified-time"]

  let photos = req.session.data["create-reporter-photos"]
  let email = req.session.data["create-reporter-email"]

  let locationChoice = req.session.data["create-location-choice"]
  let gridref = req.session.data["create-location-gridref"]
  let postcode = req.session.data["create-location-postcode"]
  let firstLineAddress = req.session.data["create-location-firstLineAddress"]

  let dateObserved = req.session.data["create-date-observed-choice"]
  let todayOrYesterdayTime = req.session.data["create-date-observed-time"]
  let otherdateDay = req.session.data["create-date-observed-otherdate-day"]
  let otherdateMonth = req.session.data["create-date-observed-otherdate-month"]
  let otherdateYear = req.session.data["create-date-observed-otherdate-year"]
  let otherdateTime = req.session.data["create-date-observed-otherdate-time"]

  req.session.data.descriptionError = [];
  req.session.data.reporterError = [];
  req.session.data.locationError = [];
  req.session.data.dateError = [];

  // Incident description validation
  if (!description) {
    req.session.data.descriptionError.push({
      text: "Enter an incident description",
      href: "#create-description",
    });
  }
  if (!type) {
    req.session.data.descriptionError.push({
      text: "Select an incident type",
      href: "#create-type",
    });
  }
  if ((notifyMethod == "Email") & (!notifyDay)) {
    req.session.data.descriptionError.push({
      text: "Enter the day the email was received",
      href: "#create-date-notified-day",
    });
  }
  if ((notifyMethod == "Email") & (!notifyMonth)) {
    req.session.data.descriptionError.push({
      text: "Enter the month the email was received",
      href: "#create-date-notified-month",
    });
  }
  if ((notifyMethod == "Email") & (!notifyYear)) {
    req.session.data.descriptionError.push({
      text: "Enter the year the email was received",
      href: "#create-date-notified-year",
    });
  }
  if ((notifyMethod == "Email") & (!notifyTime)) {
    req.session.data.descriptionError.push({
      text: "Enter the time the email was received",
      href: "#create-date-notified-time",
    });
  }
  if (req.session.data.descriptionError.length > []) {
    res.redirect("description");
  } else {

    // Reporter validation
    if (!photos) {
      req.session.data.reporterError.push({
        text: "Select reporter photo option",
        href: "#create-reporter-photos",
      });
    }
    if ((photos == "Yes") & (email == "")) {
      req.session.data.reporterError.push({
        text: "Enter an email address",
        href: "#create-reporter-email",
      });
    }
    if (req.session.data.reporterError.length > []) {
      res.redirect("reporter");
    } else {

      // Location validation
      if (!locationChoice) {
        req.session.data.locationError.push({
          text: "Select location choice",
          href: "#create-location-choice-gridref",
        });
      }
      if ((locationChoice == "create-location-choice-gridref") & (!gridref)) {
        req.session.data.locationError.push({
          text: "Enter a grid reference",
          href: "#create-location-gridref",
        });
      }
      if ((locationChoice == "create-location-choice-address") & (!postcode)) {
        req.session.data.locationError.push({
          text: "Enter a postcode",
          href: "#create-location-postcode",
        });
      }
      if ((locationChoice == "create-location-choice-address") & (!firstLineAddress)) {
        req.session.data.locationError.push({
          text: "Enter first line of address",
          href: "#create-location-firstLineAddress",
        });
      }
      if (req.session.data.locationError.length > []) {
        res.redirect("location");
      } else {

        // Date validation
        if (!dateObserved) {
          req.session.data.dateError.push({
            text: "Select a date",
            href: "#create-date-observed-choice-todaytime",
          });
        }
        if ((dateObserved == "create-date-observed-choice-todaytime") & (!todayOrYesterdayTime)) {
          req.session.data.dateError.push({
            text: "Enter a time",
            href: "#create-date-observed-time",
          });
        }
        if ((dateObserved == "create-date-observed-choice-yesterdaytime") & (!todayOrYesterdayTime)) {
          req.session.data.dateError.push({
            text: "Enter a time",
            href: "#create-date-observed-time",
          });
        }
        if ((dateObserved == "create-date-observed-choice-otherdate") & (!otherdateDay)) {
          req.session.data.dateError.push({
            text: "Enter a day",
            href: "#create-date-observed-otherdate-day",
          });
        }
        if ((dateObserved == "create-date-observed-choice-otherdate") & (!otherdateMonth)) {
          req.session.data.dateError.push({
            text: "Enter a month",
            href: "#create-date-observed-otherdate-month",
          });
        }
        if ((dateObserved == "create-date-observed-choice-otherdate") & (!otherdateYear)) {
          req.session.data.dateError.push({
            text: "Enter a year",
            href: "#create-date-observed-otherdate-year",
          });
        }
        if ((dateObserved == "create-date-observed-choice-otherdate") & (!otherdateTime)) {
          req.session.data.dateError.push({
            text: "Enter a time",
            href: "#create-date-observed-otherdate-time",
          });
        }
        if (req.session.data.dateError.length > []) {
          res.redirect("date");
        } else {

        res.redirect("check");
      }
    }
    }
  }
});



// -------------------------------------
// ---------- agent view v3.4 ----------
// -------------------------------------

router.get("/agent-view-v3-4/new-report", (req, res) => {
  req.session.data = null
res.redirect('description');
});

router.post("/agent-view-v3-4/report-submitted", (req, res) => {
  req.session.data = null
res.redirect('description');
});

router.post("/agent-view-v3-4/description", (req, res) => {
  let incidenttype = req.session.data["create-type"]

  if ((!incidenttype) || (incidenttype == "Water pollution") || (incidenttype == "Odour") || (incidenttype == "Blockage in a watercourse") ){
    res.redirect('description')
  }
  else {
    res.redirect('description-showall')
  }
});

// Validation on "Check report" v 3.4 button click:
router.post("/agent-view-v3-4/checkreport", (req, res) => {

  let description = req.session.data["create-description"]
  let type = req.session.data["create-type"]
  let notifyMethod = req.session.data["create-method-notified"]
  let notifyDay = req.session.data["create-date-notified-day"]
  let notifyMonth = req.session.data["create-date-notified-month"]
  let notifyYear = req.session.data["create-date-notified-year"]
  let notifyTime = req.session.data["create-date-notified-time"]

  let photos = req.session.data["create-reporter-photos"]
  let email = req.session.data["create-reporter-email"]
  let orgType = req.session.data["create-reporter-org-type"]
  let waterCompanyName = req.session.data["create-reporter-watercompanyname"]
  let organisationName = req.session.data["create-reporter-org-name"]

  let gridref = req.session.data["create-location-gridref"]

  let dateObserved = req.session.data["create-date-observed-choice"]
  let todayOrYesterdayTime = req.session.data["create-date-observed-time"]
  let otherdateDay = req.session.data["create-date-observed-otherdate-day"]
  let otherdateMonth = req.session.data["create-date-observed-otherdate-month"]
  let otherdateYear = req.session.data["create-date-observed-otherdate-year"]
  let otherdateTime = req.session.data["create-date-observed-otherdate-time"]

  req.session.data.descriptionError = [];
  req.session.data.reporterError = [];
  req.session.data.locationError = [];
  req.session.data.dateError = [];

  // Incident description validation
  if (!description) {
    req.session.data.descriptionError.push({
      text: "Enter an incident description",
      href: "#create-description",
    });
  }
  if (!type) {
    req.session.data.descriptionError.push({
      text: "Select an incident type",
      href: "#create-type",
    });
  }
  if ((notifyMethod == "Email") & (!notifyDay)) {
    req.session.data.descriptionError.push({
      text: "Enter the day the email was received",
      href: "#create-date-notified-day",
    });
  }
  if ((notifyMethod == "Email") & (!notifyMonth)) {
    req.session.data.descriptionError.push({
      text: "Enter the month the email was received",
      href: "#create-date-notified-month",
    });
  }
  if ((notifyMethod == "Email") & (!notifyYear)) {
    req.session.data.descriptionError.push({
      text: "Enter the year the email was received",
      href: "#create-date-notified-year",
    });
  }
  if ((notifyMethod == "Email") & (!notifyTime)) {
    req.session.data.descriptionError.push({
      text: "Enter the time the email was received",
      href: "#create-date-notified-time",
    });
  }
  if (req.session.data.descriptionError.length > []) {
    res.redirect("description");
  } else {

    // Reporter validation
    if (!photos) {
      req.session.data.reporterError.push({
        text: "Select 'yes' if reporter has photos or videos",
        href: "#create-reporter-photos",
      });
    }
    if ((photos == "Yes") & (email == "")) {
      req.session.data.reporterError.push({
        text: "Enter an email address",
        href: "#create-reporter-email",
      });
    }
    if ((orgType == "water-company") & (!waterCompanyName)) {
      req.session.data.reporterError.push({
        text: "Select a water company",
        href: "#create-reporter-watercompanyname",
      });
    }
    if ((orgType == "other-org") & (!organisationName)) {
      req.session.data.reporterError.push({
        text: "Enter an organisation name",
        href: "#create-reporter-org-name",
      });
    }
    if (req.session.data.reporterError.length > []) {
      res.redirect("reporter");
    } else {

      // Location validation
      if (!gridref) {
        req.session.data.locationError.push({
          text: "Enter a grid reference",
          href: "#create-location-gridref",
        });
      } if (req.session.data.locationError.length > []) {
        res.redirect("location");
      } else {

        // Date validation
        if (!dateObserved) {
          req.session.data.dateError.push({
            text: "Select a date",
            href: "#create-date-observed-choice-todaytime",
          });
        }
        if ((dateObserved == "create-date-observed-choice-todaytime") & (!todayOrYesterdayTime)) {
          req.session.data.dateError.push({
            text: "Enter a time",
            href: "#create-date-observed-time",
          });
        }
        if ((dateObserved == "create-date-observed-choice-yesterdaytime") & (!todayOrYesterdayTime)) {
          req.session.data.dateError.push({
            text: "Enter a time",
            href: "#create-date-observed-time",
          });
        }
        if ((dateObserved == "create-date-observed-choice-otherdate") & (!otherdateDay)) {
          req.session.data.dateError.push({
            text: "Enter a day",
            href: "#create-date-observed-otherdate-day",
          });
        }
        if ((dateObserved == "create-date-observed-choice-otherdate") & (!otherdateMonth)) {
          req.session.data.dateError.push({
            text: "Enter a month",
            href: "#create-date-observed-otherdate-month",
          });
        }
        if ((dateObserved == "create-date-observed-choice-otherdate") & (!otherdateYear)) {
          req.session.data.dateError.push({
            text: "Enter a year",
            href: "#create-date-observed-otherdate-year",
          });
        }
        if ((dateObserved == "create-date-observed-choice-otherdate") & (!otherdateTime)) {
          req.session.data.dateError.push({
            text: "Enter a time",
            href: "#create-date-observed-otherdate-time",
          });
        }
        if (req.session.data.dateError.length > []) {
          res.redirect("date");
        } else {

        res.redirect("check");
      }
    }
    }
  }
});


// -----------------------------------
// ---------- agent view v4 ----------
// -----------------------------------
// cancel report button
router.post("/agent-view-v4/cancelreport", (req, res) => {
  req.session.data = null;
res.redirect('details');
});

router.post("/agent-view-v4/report-submitted", (req, res) => {
  req.session.data = null;
res.redirect('details');
});

// incident type validation and routing
router.post("/agent-view-v4/details", (req, res) => {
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

router.post("/agent-view-v4/details-showall", (req, res) => {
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




// shows all requests in console
router.use((req, res, next) => {
  const log = {
    method: req.method,
    url: req.originalUrl,
    data: req.session.data
  }
  console.log(JSON.stringify(log, null, 2))

next()
})


module.exports = router
