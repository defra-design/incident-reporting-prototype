module.exports = (router) => {

    router.post('/when', function (req, res) {
    let when = req.session.data['when'];
    if (when == "Earlier today" || when == "Yesterday"){
        res.redirect("date-and-time/time")
    } else if (when == "Before yesterday") {
        res.redirect("date-and-time/date")
    } else {
        res.redirect("date-and-time/next-question")
    }
    })

router.post('/date-and-time-next', function (req, res) {
    let when = req.session.data['when']
    let recenttime = req.session.data['recent-time']
    if (when == "Earlier today" || when == "Yesterday"){
        res.redirect("date-and-time/time")
    }
    else if (when == "Before yesterday") {
        res.redirect("date-and-time/date")
    }
    else {
        //let incidentype = req.session.data['incidentType'];
        let incidentype = req.session.data['regulated-incident-type'];
        if (incidentype == "regulated")
          {
          res.redirect("regulated-sites/pattern")
        }
        else if (incidentype == "smell")
          {
          res.redirect("smell/smell-strength")
        }
        else if (incidentype == "water-pollution")
          {
          res.redirect("water-pollution/large-or-small")
        }
        else if (incidentype == "blockage")
          {
          res.redirect("blockage/history")
        }
        else if (incidentype == "floodrisk")
          {
          res.redirect("flooding/flood-possibility")
        }
        else if (incidentype == "flood")
          {
          res.redirect("flooding/flood-depth")
        }
        else if (incidentype == "other")
          {
          res.redirect("allincidents/report")
        }
        else {
          res.redirect("date-and-time/next-question")
        }
    }
})

router.post('/time-next', function (req, res) {
    let recenttime = req.session.data['recent-time']
    req.session.data.recenttimeError = [];
    if (recenttime === undefined || recenttime.length == 0) {
        req.session.data.recenttimeError.push({
        text: "Enter a time",
        href: "#how-known",
        });
        res.redirect('date-and-time/time')
    }
    else {
        var incidentype = req.session.data['incidentType']
        if (incidentype == "regulated")
          {
          res.redirect("regulated-sites/pattern")
        }
        else if (incidentype == "smell")
          {
          res.redirect("smell/current")
        }
        else if (incidentype == "water-pollution")
          {
          res.redirect("water-pollution/substance")
        }
        else if (incidentype == "blockage")
          {
          res.redirect("blockage/history")
        }
        else if (incidentype == "other" || incidentype == "flooding")
          {
          res.redirect("allincidents/report")
        }        
        else
          {
          res.redirect("date-and-time/next-question")
        }
    }
})

router.post('/time-next-v1', function (req, res) {
  let recenttime = req.session.data['recent-time']
  req.session.data.recenttimeError = [];
  if (recenttime === undefined || recenttime.length == 0) {
      req.session.data.recenttimeError.push({
      text: "Enter a time",
      href: "#how-known",
      });
      res.redirect('date-and-time/time')
  }
  else {
      var incidentype = req.session.data['incidentType']
      var regulatedincidenttype = req.session.data['regulated-incident-type']
      var floodtype = req.session.data['floodType']
      //if (incidentype == "regulated")
        //{
        //res.redirect("regulated-sites-v1/pattern")
     // } else 
     if (incidentype == "vermin")
        {
        res.redirect("regulated-sites-v1/effect-on-daily-life")
      }
      else if (incidentype == "smell")        {
        //res.redirect("smell/current")
        res.redirect("smell/smell-strength")
      }
      else if (incidentype == "noise" || incidentype == "dust" || incidentype == "mud" || incidentype == "litter")
        {
        res.redirect("regulated-sites-v1/pattern")
      }
      else if (incidentype == "water-pollution")
        {
        res.redirect("water-pollution/substance")
      }
      else if (incidentype == "blockage")
        {
        res.redirect("blockage/history")
      }
      else if (incidentype == "other")
        {
        res.redirect("allincidents/report")
      }  
      else if (incidentype == "flooding")
        {
        if (floodtype == "floodrisk")
          {
          res.redirect("flooding/flood-report")
        }
        else
          {
          res.redirect("flooding/flood-impact")
        }
      }      
      else
        {
        res.redirect("date-and-time/next-question")
      }
  }
})

router.post('/time-next-v2', function (req, res) {
  let recenttime = req.session.data['recent-time']
  req.session.data.recenttimeError = [];
  if (recenttime === undefined || recenttime.length == 0) {
      req.session.data.recenttimeError.push({
      text: "Enter a time",
      href: "#how-known",
      });
      res.redirect('date-and-time/time')
  }
  else {
      var incidentype = req.session.data['incidentType']
      var regulatedincidenttype = req.session.data['regulated-incident-type']
      var floodtype = req.session.data['floodType']
      //if (incidentype == "regulated")
        //{
        //res.redirect("regulated-sites-v2/pattern")
     // } else 
     if (incidentype == "vermin")
        {
        res.redirect("regulated-sites-v2/effect-on-daily-life")
      }
      else if (incidentype == "smell")        {
        //res.redirect("smell/current")
        res.redirect("smell/smell-strength")
      }
      else if (incidentype == "noise" || incidentype == "dust" || incidentype == "mud" || incidentype == "litter")
        {
        res.redirect("regulated-sites-v2/pattern")
      }
      else if (incidentype == "water-pollution")
        {
        res.redirect("water-pollution/substance")
      }
      else if (incidentype == "blockage")
        {
        res.redirect("blockage/history")
      }
      else if (incidentype == "other")
        {
        res.redirect("allincidents/report")
      }  
      else if (incidentype == "flooding")
        {
        if (floodtype == "floodrisk")
          {
          res.redirect("flooding/flood-report")
        }
        else
          {
          res.redirect("flooding/flood-impact")
        }
      }      
      else
        {
        res.redirect("date-and-time/next-question")
      }
  }
})

router.post('/date-and-time-next-v1', function (req, res) {
  let when = req.session.data['when']
  let recenttime = req.session.data['recent-time']
  if (when == "Earlier today" || when == "Yesterday"){
      res.redirect("date-and-time/time")
  }
  else if (when == "Before yesterday") {
      res.redirect("date-and-time/date")
  }
  // for the flooding journey only 
  else if (when == "Another day") {
    res.redirect("date-and-time/date-and-time")
}
  else {
    var regulatedincidenttype = req.session.data['regulated-incident-type']
    var incidentype = req.session.data['incidentType']
    var floodtype = req.session.data['floodType']
    //if (incidentype == "regulated")
      //{
      //res.redirect("regulated-sites-v1/pattern")
   // } else 
      if (incidentype == "vermin")
      {
      res.redirect("regulated-sites-v1/effect-on-daily-life")
      }
      else if (incidentype == "smell")
        {
        res.redirect("smell/smell-strength")
      }
      else if (incidentype == "noise" || incidentype == "dust" || incidentype == "mud" || incidentype == "litter")
        {
        res.redirect("regulated-sites-v1/pattern")
      }
      else if (incidentype == "water-pollution")
        {
        res.redirect("water-pollution/large-or-small")
      }
      else if (incidentype == "blockage")
        {
        res.redirect("blockage/history")
      }
      else if (incidentype == "floodrisk")
        {
        res.redirect("flooding/flood-possibility")
      }
      else if (incidentype == "flooding")
        {
        if (floodtype == "floodrisk")
          {
          res.redirect("flooding/flood-report")
        }
        else
          {
          res.redirect("flooding/flood-impact")
        }
      }
      else if (incidentype == "other")
        {
        res.redirect("allincidents/report")
      }
      else {
        res.redirect("date-and-time/next-question")
      }
  }
})

router.post('/date-and-time-next-v2', function (req, res) {
  let when = req.session.data['when']
  let recenttime = req.session.data['recent-time']
  if (when == "Earlier today" || when == "Yesterday"){
      res.redirect("date-and-time/time")
  }
  else if (when == "Before yesterday") {
      res.redirect("date-and-time/date")
  }
  // for the flooding journey only 
  else if (when == "Another day") {
    res.redirect("date-and-time/date-and-time")
}
  else {
    var regulatedincidenttype = req.session.data['regulated-incident-type']
    var incidentype = req.session.data['incidentType']
    var floodtype = req.session.data['floodType']
    var rarsVersion = req.session.data['rarsVersion']
    //if (incidentype == "regulated")
      //{
      //res.redirect("regulated-sites-v2/pattern")
   // } else 
      if (incidentype == "vermin")
      {
      res.redirect("regulated-sites-v2/effect-on-daily-life")
      }
      else if (incidentype == "smell")
        {
        res.redirect("smell/smell-strength")
      }
      else if (incidentype == "noise" || incidentype == "dust" || incidentype == "mud" || incidentype == "litter")
        {
        if (rarsVersion == "v2"){
          res.redirect("regulated-sites-v2/pattern")
        }
        else {
          res.redirect("regulated-sites-v1/pattern")
        }
      }
      else if (incidentype == "water-pollution")
        {
        res.redirect("water-pollution/large-or-small")
      }
      else if (incidentype == "blockage")
        {
        res.redirect("blockage/history")
      }
      else if (incidentype == "floodrisk")
        {
        res.redirect("flooding/flood-possibility")
      }
      else if (incidentype == "flooding")
        {
        if (floodtype == "floodrisk")
          {
          res.redirect("flooding/flood-report")
        }
        else
          {
          res.redirect("flooding/flood-impact")
        }
      }
      else if (incidentype == "other")
        {
        res.redirect("allincidents/report")
      }
      else {
        res.redirect("date-and-time/next-question")
      }
  }
})

};
