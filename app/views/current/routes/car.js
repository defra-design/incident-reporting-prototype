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

    if ((!incidenttype) || (incidenttype == "Water pollution") || (incidenttype == "Odour") || (incidenttype == "Blockage in a watercourse") ){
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
          text: "Select 'yes' if the reporter has images or videos",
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

}

