module.exports = router => {

  // "Add details" button
  router.post('/current/report-manager-v2/reports/:reportId/addinfo', (req, res) => {
    let report = req.session.data.reports.find(report => report.id === req.params.reportId)

    res.render('/current/report-manager-v2/reports/addinfo/index', {
      report
    })

  })

  // "Confirm and add details" button
  router.post('/current/report-manager-v2/reports/:reportId/confirmaddinfo', (req, res) => {
    let report = req.session.data.reports.find(report => report.id === req.params.reportId)

    report.action = ""
    report.reportStatus = "sentForCat"
    
    req.flash('success', 'Report sent for categorisation')

    delete req.session.data.addinfoNGR

    res.redirect(`/current/report-manager-v2/reports/${report.id}`)
  })

}