module.exports = router => {

  // "Confirm copied to NIRS" button
  router.post('/current/report-manager-v3/reports/:reportId/manualadd', (req, res) => {
    let report = req.session.data.reports.find(report => report.id === req.params.reportId)

    res.render('/current/report-manager-v3/reports/manualadd/index', {
      report
    })

  })

  // "Confirm NIRS reference" button
  router.post('/current/report-manager-v3/reports/:reportId/confirmmanualadd', (req, res) => {
    let report = req.session.data.reports.find(report => report.id === req.params.reportId)

    report.action = 'View report'
    report.reportStatus = 'added'
    
    req.flash('success', 'Report marked as added to NIRS')

    delete req.session.data.manAddNIRSref

    res.redirect(`/current/report-manager-v3/reports/${report.id}`)
  })

}