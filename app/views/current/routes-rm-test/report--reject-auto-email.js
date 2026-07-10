module.exports = router => {

  // "Reject report" button

  router.get('/current/report-manager-testing/reports/:reportId/reject-auto-email', (req, res) => {
    let report = req.session.data.testreports.find(report => report.id === req.params.reportId)

    res.render('/current/report-manager-testing/reports/reject-auto-email/index', {
      report
    })
  })
  router.post('/current/report-manager-testing/reports/:reportId/reject-auto-email', (req, res) => {
    res.redirect(`/current/report-manager-testing/reports/${req.params.reportId}/reject-auto-email/check`)
  })


  // "Reject report" button confirm
  router.get('/current/report-manager-testing/reports/:reportId/reject-auto-email/check', (req, res) => {
    let report = req.session.data.testreports.find(report => report.id === req.params.reportId)

    res.render('/current/report-manager-testing/reports/reject-auto-email/check', {
      report
    })
  })
  router.post('/current/report-manager-testing/reports/:reportId/reject-auto-email/check', (req, res) => {
    let report = req.session.data.testreports.find(report => report.id === req.params.reportId)

    report.action = 'View report'
    report.reportStatus = 'rejected'

    // delete req.session.data.rejecttextarea
    // delete req.session.data.rejectcheckboxes

    req.flash('success', '<p class="govuk-heading-m govuk-!-margin-bottom-4">Report rejected</p><p class="govuk-body">An email has been sent to report-email@domain.co.uk. A copy has also been sent to the rejected emails folder in the ICS mailbox.</p><p class="govuk-body govuk-!-margin-bottom-0"><a href="/current/report-manager-testing/reports" class="govuk-link--no-visited-state">Back to list of reports</a></p>')

    res.redirect(`/current/report-manager-testing/reports/${req.params.reportId}`)

  })


}