module.exports = router => {

  router.post('/current/report-manager-testing/viewer/iws/iws-criteria', (req, res) => {
    var criteria = req.session.data['illwaste-criteria']

    if (criteria === 'yes') {
      res.redirect('/current/report-manager-testing/viewer/iws/iws-why')
    } else {
      res.redirect('/current/report-manager-testing/reports')
    }
  })

  router.post('/current/report-manager-testing/viewer/iws/iws-date-determined', (req, res) => {
    res.redirect('/current/report-manager-testing/viewer/iws/iws-date-determined')
  })

}
