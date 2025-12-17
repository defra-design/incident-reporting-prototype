module.exports = router => {

  // "Add location" button
  router.post('/current/report-manager-testing/reports/:reportId/addlocation', (req, res) => {
    let report = req.session.data.testreports.find(report => report.id === req.params.reportId)

    res.render('/current/report-manager-testing/reports/addlocation/index', {
      report
    })

  })

  // "Confirm location" button
  router.post('/current/report-manager-testing/reports/:reportId/confirmaddlocation', (req, res) => {
    let report = req.session.data.testreports.find(report => report.id === req.params.reportId)

    report.action = "Check category"
    report.area = "Greater Manchester, Merseyside and Cheshire"
    report.cat = "Cat 3"

    delete req.session.data.addlocationNGR

    res.redirect(`/current/report-manager-testing/reports/addlocation/spinner.html`)
  })

}