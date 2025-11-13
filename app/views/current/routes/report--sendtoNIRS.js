module.exports = router => {

  // "Send to NIRS" button
  router.get('/current/report-manager-v3/reports/:reportId/sendtoNIRS', (req, res) => {
    let report = req.session.data.reports.find(report => report.id === req.params.reportId)

    res.render('/current/report-manager-v3/reports/sendtoNIRS/index', {
      report
    })
  })
  router.post('/current/report-manager-v3/reports/:reportId', (req, res) => {
    res.redirect(`/current/report-manager-v3/reports/${req.params.reportId}/sendtoNIRS`)
  })

  // "Send to NIRS" button confirm 
  router.post('/current/report-manager-v3/reports/:reportId/sendtoNIRS', (req, res) => {
    let report = req.session.data.reports.find(report => report.id === req.params.reportId)

    report.action = 'View report'
    report.reportStatus = 'added'

    req.flash('success', '<p class="govuk-heading-m govuk-!-margin-bottom-4">Report sent to NIRS</p><p class="govuk-body govuk-!-margin-bottom-0"><a href="/current/report-manager-v3/reports" class="govuk-link--no-visited-state">Back to list of reports</a></p><p class="govuk-body govuk-!-margin-top-5"><form action="/current/agent-view-v3-5/description"><button type="submit" class="govuk-button govuk-!-margin-bottom-0" data-module="govuk-button">Start a new report</button></form></p>')

    delete req.session.data.passingNotes
    delete req.session.data.passPerson
    delete req.session.data.passPersonPhone

    res.redirect(`/current/report-manager-v3/reports/${report.id}`)
  })

  // "Send to NIRS and close" button 
  router.get('/current/report-manager-v3/reports/:reportId/sendtoNIRS/close', (req, res) => {
    let report = req.session.data.reports.find(report => report.id === req.params.reportId)

    res.render('/current/report-manager-v3/reports/sendtoNIRS/close', {
      report
    })

  })
  router.post('/current/report-manager-v3/reports/:reportId/sendtoNIRS/close', (req, res) => {
    let report = req.session.data.reports.find(report => report.id === req.params.reportId)

    report.action = 'View report'
    report.reportStatus = 'added'

    req.flash('success', '<p class="govuk-heading-m govuk-!-margin-bottom-4">Report sent to NIRS and closed</p><p class="govuk-body govuk-!-margin-bottom-0"><a href="/current/report-manager-v3/reports" class="govuk-link--no-visited-state">Back to list of reports</a></p><p class="govuk-body govuk-!-margin-top-5"><form action="/current/agent-view-v3-5/description"><button type="submit" class="govuk-button govuk-!-margin-bottom-0" data-module="govuk-button">Start a new report</button></form></p>')

    res.redirect(`/current/report-manager-v3/reports/${report.id}`)
  })

}
