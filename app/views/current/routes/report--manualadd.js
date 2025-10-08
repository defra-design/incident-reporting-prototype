module.exports = router => {

  // "Confirm copied to NIRS" button
  router.post('/reports/:reportId/manualadd', (req, res) => {
    let report = req.session.data.reports.find(report => report.id === req.params.reportId)

    res.render('reports/manualadd/index', {
      report
    })

  })

  // "Confirm NIRS reference" button
  router.post('/reports/:reportId/confirmmanualadd', (req, res) => {
    let report = req.session.data.reports.find(report => report.id === req.params.reportId)

    report.action = 'View report'
    report.reportStatus = 'added'
    
    req.flash('success', 'Report marked as added to NIRS')

    delete req.session.data.manAddNIRSref

    res.redirect(`/reports/${report.id}`)
  })

}