module.exports = router => {

  router.post('/current/report-manager-testing/viewer/iws/iws-criteria', (req, res) => {
    var criteria = req.session.data['illwaste-criteria']

    if (criteria === 'yes') {
      res.redirect('/current/report-manager-testing/viewer/iws/iws-why')
    } else {
      res.redirect('/current/report-manager-testing/viewer/iws/off-ramp')
    }
  })

  router.post('/current/report-manager-testing/viewer/iws/iws-why', (req, res) => {
    res.redirect('/current/report-manager-testing/viewer/iws/iws-date-determined')
  })

  router.post('/current/report-manager-testing/viewer/iws/iws-date-determined', (req, res) => {
    res.redirect('/current/report-manager-testing/viewer/iws/iws-substantiated')
  })

  router.post('/current/report-manager-testing/viewer/iws/iws-substantiated', (req, res) => {
    var criteria = req.session.data['iws-substantiated']

    if (criteria === 'yes') {
      res.redirect('/current/report-manager-testing/viewer/iws/iws-date-substantiated')
    } else {
      res.redirect('/current/report-manager-testing/viewer/iws/off-ramp')
    }
  })

  router.post('/current/report-manager-testing/viewer/iws/iws-date-substantiated', (req, res) => {
    res.redirect('/current/report-manager-testing/viewer/iws/iws-method-substantiation')
  })

  router.post('/current/report-manager-testing/viewer/iws/iws-method-substantiation', (req, res) => {
    res.redirect('/current/report-manager-testing/viewer/iws/iws-success')
  })

}
