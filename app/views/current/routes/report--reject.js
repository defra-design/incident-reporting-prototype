module.exports = router => {

  // "Reject report" button
  router.get('/current/report-manager-v2/reports/:reportId/reject', (req, res) => {
    let report = req.session.data.reports.find(report => report.id === req.params.reportId)

    res.render('/current/report-manager-v2/reports/reject/index', {
      report
    })
  })
  router.post('/current/report-manager-v2/reports/:reportId/reject', (req, res) => {
    res.redirect(`/current/report-manager-v2/reports/${req.params.reportId}/reject/check`)
  })


  // "Reject report" button confirm
  router.get('/current/report-manager-v2/reports/:reportId/reject/check', (req, res) => {
    let report = req.session.data.reports.find(report => report.id === req.params.reportId)

    res.render('/current/report-manager-v2/reports/reject/check', {
      report
    })
  })
  router.post('/current/report-manager-v2/reports/:reportId/reject/check', (req, res) => {
    let report = req.session.data.reports.find(report => report.id === req.params.reportId)

    report.action = 'View report'
    report.reportStatus = 'rejected'

    delete req.session.data.rejecttextarea
    delete req.session.data.rejectcheckboxes

    req.flash('success', 'Report rejected')

    res.redirect(`/current/report-manager-v2/reports/${req.params.reportId}`)

  })


}