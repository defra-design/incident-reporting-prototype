module.exports = (router) => {

  router.get("/agent-view-v3-5/new-report", (req, res) => {
    req.session.data = null
  res.redirect('description');
  });

  router.post("/agent-view-v3-5/report-submitted", (req, res) => {
    req.session.data = null
  res.redirect('description');
  });

  router.post("/agent-view-v3-5/description", (req, res) => {
    let incidenttype = req.session.data["create-type"]

    if ((!incidenttype) || (incidenttype == "Water pollution") || (incidenttype == "Odour") || (incidenttype == "Blockage in a watercourse") || (incidenttype == "Noise") || (incidenttype == "Burning of waste") ){
      res.redirect('description')
    }
    else {
      res.redirect('description-showall')
    }
  });

  // Validation on "Check report" v 3.5 button click:
  router.post("/agent-view-v3-5/checkreport", (req, res) => {

    let description = req.session.data["create-description"]
    let type = req.session.data["create-type"]
    let notifyMethod = req.session.data["create-method-notified"]
    let notifyTodayTime = req.session.data["create-notified-today-time"]
    let notifyDay = req.session.data["create-notified-date-day"]
    let notifyMonth = req.session.data["create-notified-date-month"]
    let notifyYear = req.session.data["create-notified-date-year"]
    let notifyBeforeTodayTime = req.session.data["create-notified-before-today-time"]

    let photos = req.session.data["create-reporter-photos"]
    let email = req.session.data["create-reporter-email"]
    let reporterType = req.session.data["create-reporter-type"]
    let waterCompanyName = req.session.data["create-reporter-watercompanyname"]
    let organisationName = req.session.data["create-reporter-org-name"]
    let firstName = req.session.data["create-reporter-first-name"]
    let lastName = req.session.data["create-reporter-last-name"]

    let locationChoice = req.session.data["create-location-choice"]
    let gridref = req.session.data["create-location-gridref"]
    let building = req.session.data["create-location-building"]
    let postcode = req.session.data["create-location-postcode"]

    let dateObserved = req.session.data["create-date-observed-choice"]
    let todayTime = req.session.data["create-date-observed-time-today"]
    let yesterdayTime = req.session.data["create-date-observed-time-yesterday"]
    let otherDateDay = req.session.data["create-date-observed-otherdate-day"]
    let otherDateMonth = req.session.data["create-date-observed-otherdate-month"]
    let otherDateYear = req.session.data["create-date-observed-otherdate-year"]
    let otherDateTime = req.session.data["create-date-observed-time-before"]
    
    let dateTimeNow = new Date()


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
    if (description.length > 1750) {
      req.session.data.descriptionError.push({
        text: "Incident description is too long",
        href: "#create-description",
      });
    }
    if (!type) {
      req.session.data.descriptionError.push({
        text: "Select an incident type",
        href: "#create-type",
      });
    }
    if ((notifyMethod == "Email today") & (!notifyTodayTime)) {
      req.session.data.descriptionError.push({
        text: "Enter the time the email was received today",
        href: "#create-notified-today-time",
      });
    }
    if ((notifyMethod == "Email before today") & (!notifyDay)) {
      req.session.data.descriptionError.push({
        text: "Enter the day the email was received",
        href: "#create-notified-date-day",
      });
    }
    if ((notifyMethod == "Email before today") & (!notifyMonth)) {
      req.session.data.descriptionError.push({
        text: "Enter the month the email was received",
        href: "#create-notified-date-month",
      });
    }
    if ((notifyMethod == "Email before today") & (!notifyYear)) {
      req.session.data.descriptionError.push({
        text: "Enter the year the email was received",
        href: "#create-notified-date-year",
      });
    }
    if ((notifyMethod == "Email before today") & (!notifyBeforeTodayTime)) {
      req.session.data.descriptionError.push({
        text: "Enter the time the email was received",
        href: "#create-notified-before-today-time",
      });
    }
    if (req.session.data.descriptionError.length > []) {
      res.redirect("description");
    } else {

      // Reporter validation
      if ((photos == "Yes") & (email == "")) {
        req.session.data.reporterError.push({
          text: "Enter an email address",
          href: "#create-reporter-email",
        });
      }
      if (!reporterType) {
        req.session.data.reporterError.push({
          text: "Select a type of reporter",
          href: "#create-reporter-type",
        });
      }
      if ((reporterType == "watercomp") & (!waterCompanyName)) {
        req.session.data.reporterError.push({
          text: "Select a water company",
          href: "#create-reporter-watercompanyname",
        });
      }
      if ((reporterType == "publicorg") & (!organisationName)) {
        req.session.data.reporterError.push({
          text: "Enter an organisation name",
          href: "#create-reporter-org-name",
        });
      }
      if ((firstName) && (firstName.length > 20)) {
        req.session.data.reporterError.push({
          text: "First name must be 20 characters or less",
          href: "#create-reporter-first-name",
        });
      }
      if ((lastName) && (lastName.length > 40)) {
        req.session.data.reporterError.push({
          text: "Last name must be 40 characters or less",
          href: "#create-reporter-last-name",
        });
      }
      if ((organisationName) && (organisationName.length > 50)) {
        req.session.data.reporterError.push({
          text: "Organisation name must be 50 characters or less",
          href: "#create-reporter-org-name",
        });
      }
      if (req.session.data.reporterError.length > []) {
        res.redirect("reporter");
      } else {

        // Location validation
          if (!locationChoice) {
            req.session.data.locationError.push({
              text: "Select grid reference or address",
              href: "#create-location-choice",
            });
          }
        if ((locationChoice == "gridref") & (!gridref)) {
          req.session.data.locationError.push({
            text: "Enter a grid reference",
            href: "#create-location-gridref",
          });
        } 
        if ((locationChoice == "address") & (!building)) {
          req.session.data.locationError.push({
            text: "Enter a building number or name",
            href: "#create-location-building",
          });
        } 
        if ((locationChoice == "address") & (!postcode)) {
          req.session.data.locationError.push({
            text: "Enter a postcode",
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
              href: "#create-date-observed-choice",
            });
          }
          if ((dateObserved == "create-date-observed-choice-todaytime") & (!todayTime)) {
            req.session.data.dateError.push({
              text: "Enter a time",
              href: "#create-date-observed-time-today",
            });
          }
          if ((dateObserved == "create-date-observed-choice-yesterdaytime") & (!yesterdayTime)) {
            req.session.data.dateError.push({
              text: "Enter a time",
              href: "#create-date-observed-time-yesterday",
            });
          }
          if ((dateObserved == "create-date-observed-choice-otherdate") & (!otherDateDay)) {
            req.session.data.dateError.push({
              text: "Enter a day",
              href: "#create-date-observed-otherdate-day",
            });
          }
          if ((dateObserved == "create-date-observed-choice-otherdate") & (!otherDateMonth)) {
            req.session.data.dateError.push({
              text: "Enter a month",
              href: "#create-date-observed-otherdate-month",
            });
          }
          if ((dateObserved == "create-date-observed-choice-otherdate") & (!otherDateYear)) {
            req.session.data.dateError.push({
              text: "Enter a year",
              href: "#create-date-observed-otherdate-year",
            });
          }
          if ((dateObserved == "create-date-observed-choice-otherdate") & (!otherDateTime)) {
            req.session.data.dateError.push({
              text: "Enter a time",
              href: "#create-date-observed-time-before",
            });
          }
          if (req.session.data.dateError.length > []) {
            res.redirect("date");
          } else {
          req.session.data.dateTimeNow = dateTimeNow;
          res.redirect("check");
        }
      }
      }
    }
  });

}

