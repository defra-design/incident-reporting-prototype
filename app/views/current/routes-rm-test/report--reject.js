module.exports = router => {

  // "Reject report" button
  router.get('/current/report-manager-testing/reports/:reportId/reject', (req, res) => {
    let report = req.session.data.testreports.find(report => report.id === req.params.reportId)

    res.render('/current/report-manager-testing/reports/reject/index', {
      report
    })
  })
  router.post('/current/report-manager-testing/reports/:reportId/reject', (req, res) => {
    res.redirect(`/current/report-manager-testing/reports/${req.params.reportId}/reject/check`)
  })


  // "Reject report" button confirm
  router.get('/current/report-manager-testing/reports/:reportId/reject/check', (req, res) => {
    let report = req.session.data.testreports.find(report => report.id === req.params.reportId)

    res.render('/current/report-manager-testing/reports/reject/check', {
      report
    })
  })
  router.post('/current/report-manager-testing/reports/:reportId/reject/check', (req, res) => {
    let report = req.session.data.testreports.find(report => report.id === req.params.reportId)

    report.action = 'View report'
    report.reportStatus = 'rejected'

    // delete req.session.data.rejecttextarea
    // delete req.session.data.rejectcheckboxes

    req.flash('success', '<p class="govuk-heading-m govuk-!-margin-bottom-4">Report rejected</p><p class="govuk-body govuk-!-margin-bottom-0"><a href="/current/report-manager-testing/reports" class="govuk-link--no-visited-state">Back to list of reports</a></p>')

    res.redirect(`/current/report-manager-testing/reports/${req.params.reportId}`)

  })


}