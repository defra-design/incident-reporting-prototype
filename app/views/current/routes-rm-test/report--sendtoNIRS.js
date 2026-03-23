module.exports = router => {

  router.get('/current/report-manager-testing/reports/:reportId/sendtoNIRS', (req, res) => {
    let report = req.session.data.testreports.find(report => report.id === req.params.reportId)

    res.render('/current/report-manager-testing/reports/sendtoNIRS/index', {
      report
    })
  })
  router.post('/current/report-manager-testing/reports/:reportId', (req, res) => {
    res.redirect(`/current/report-manager-testing/reports/${req.params.reportId}/sendtoNIRS`)
  })

  router.get('/current/report-manager-testing/reports/:reportId/sendtoNIRS/send', (req, res) => {
    let report = req.session.data.testreports.find(report => report.id === req.params.reportId)

    res.render('/current/report-manager-testing/reports/sendtoNIRS/send', {
      report
    })
  })
  router.post('/current/report-manager-testing/reports/:reportId/sendtoNIRS/send', (req, res) => {
    let report = req.session.data.testreports.find(report => report.id === req.params.reportId)

    report.action = 'View report'
    report.reportStatus = 'added'

    req.flash('success', '<p class="govuk-heading-m govuk-!-margin-bottom-4">Report sent for passing</p><p class="govuk-body govuk-!-margin-bottom-0"><a href="/current/agent-view-v3-5/description" class="govuk-link--no-visited-state">Create a new report</a></p>')

    delete req.session.data.verbalPassTeam
    delete req.session.data.silentPassTeam
    delete req.session.data.verbalPassPhone
    delete req.session.data.silentPassEmail
    delete req.session.data.sendToNIRS
    delete req.session.data.verbalPassingInstructions
    delete req.session.data.silentPassingInstructions

    res.redirect(`/current/report-manager-testing/reports/${report.id}`)
  })

  router.post('/current/report-manager-testing/reports/:reportId/sendtoNIRS', (req, res) => {
    if (req.body.action === 'verbal' || req.body.action === 'silent') {
      res.redirect(`/current/report-manager-testing/reports/${req.params.reportId}/sendtoNIRS/send`)
    } else if (req.body.action === 'close') {
      let report = req.session.data.testreports.find(report => report.id === req.params.reportId)

      report.action = 'View report'
      report.reportStatus = 'added'

      req.flash('success', '<p class="govuk-heading-m govuk-!-margin-bottom-4">Report sent to NIRS and closed</p><p class="govuk-body govuk-!-margin-bottom-0"><a href="/current/agent-view-v3-5/description" class="govuk-link--no-visited-state">Create a new report</a></p>')

      delete req.session.data.verbalPassTeam
      delete req.session.data.silentPassTeam
      delete req.session.data.verbalPassPhone
      delete req.session.data.silentPassEmail
      delete req.session.data.sendToNIRS
      delete req.session.data.verbalPassingInstructions
      delete req.session.data.silentPassingInstructions

      res.redirect(`/current/report-manager-testing/reports/${report.id}`)
    } else {
      res.redirect(`/current/report-manager-testing/reports/${req.params.reportId}/sendtoNIRS/send`)
    }
  })

}
