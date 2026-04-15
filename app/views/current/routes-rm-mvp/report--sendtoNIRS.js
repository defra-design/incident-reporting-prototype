module.exports = router => {

  // "Send to NIRS" button
  router.get('/current/report-manager-MVP/reports/:reportId/sendtoNIRS', (req, res) => {
    let report = req.session.data.mvpreports.find(report => report.id === req.params.reportId)

    res.render('/current/report-manager-MVP/reports/sendtoNIRS/index', {
      report
    })
  })
  router.post('/current/report-manager-MVP/reports/:reportId', (req, res) => {
    res.redirect(`/current/report-manager-MVP/reports/${req.params.reportId}/sendtoNIRS`)
  })

  // "Send to NIRS" button confirm 
  router.post('/current/report-manager-MVP/reports/:reportId/sendtoNIRS', (req, res) => {
    let report = req.session.data.mvpreports.find(report => report.id === req.params.reportId)

    report.action = 'View report'
    report.reportStatus = 'added'

    req.flash('success', '<p class="govuk-heading-m govuk-!-margin-bottom-4">Report sent to NIRS</p><p class="govuk-body govuk-!-margin-bottom-0"><a href="/current/agent-view-v3-5/description" class="govuk-link--no-visited-state">Create a new report</a></p>')

    delete req.session.data.verbalPassPhone
    delete req.session.data.verbalPassEmail
    delete req.session.data.verbalPassNotes
    delete req.session.data.silentPassName
    delete req.session.data.silentPassEmail
    delete req.session.data.silentPassNotes
    delete req.session.data.silentPassDSP
    delete req.session.data.closeEmail
    delete req.session.data.sendToNIRS

    res.redirect(`/current/report-manager-MVP/reports/${report.id}`)
  })

  // "Send to NIRS and close" button 
  router.get('/current/report-manager-MVP/reports/:reportId/sendtoNIRS/close', (req, res) => {
    let report = req.session.data.mvpreports.find(report => report.id === req.params.reportId)

    res.render('/current/report-manager-MVP/reports/sendtoNIRS/close', {
      report
    })

  })
  router.post('/current/report-manager-MVP/reports/:reportId/sendtoNIRS/close', (req, res) => {
    let report = req.session.data.mvpreports.find(report => report.id === req.params.reportId)

    report.action = 'View report'
    report.reportStatus = 'added'

    req.flash('success', '<p class="govuk-heading-m govuk-!-margin-bottom-4">Report sent to NIRS and closed</p><p class="govuk-body govuk-!-margin-bottom-0"><a href="/current/agent-view-v3-5/description" class="govuk-link--no-visited-state">Create a new report</a></p>')

    res.redirect(`/current/report-manager-MVP/reports/${report.id}`)
  })

}
