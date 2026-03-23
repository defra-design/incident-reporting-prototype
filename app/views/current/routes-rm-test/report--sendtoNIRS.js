module.exports = router => {

  // Passing "Continue" button
  router.get('/current/report-manager-testing/reports/:reportId/sendtoNIRS', (req, res) => {
    let report = req.session.data.testreports.find(report => report.id === req.params.reportId)

    res.render('/current/report-manager-testing/reports/sendtoNIRS/index', {
      report
    })
  })
  router.post('/current/report-manager-testing/reports/:reportId', (req, res) => {
    res.redirect(`/current/report-manager-testing/reports/${req.params.reportId}/sendtoNIRS`)
  })

  // Send confirmation page
  router.get('/current/report-manager-testing/reports/:reportId/sendtoNIRS/send', (req, res) => {
    let report = req.session.data.testreports.find(report => report.id === req.params.reportId)

    res.render('/current/report-manager-testing/reports/sendtoNIRS/send', {
      report
    })
  })

  // Confirm send for verbal passing
  router.post('/current/report-manager-testing/reports/:reportId/sendtoNIRS/send', (req, res) => {
    let report = req.session.data.testreports.find(report => report.id === req.params.reportId)

    report.action = 'View report'
    report.reportStatus = 'added'

    req.flash('success', '<p class="govuk-heading-m govuk-!-margin-bottom-4">Report sent for verbal passing</p><p class="govuk-body govuk-!-margin-bottom-0"><a href="/current/agent-view-v3-5/description" class="govuk-link--no-visited-state">Create a new report</a></p>')

    delete req.session.data.verbalPassTeam
    delete req.session.data.silentPassTeam
    delete req.session.data.verbalPassPhone
    delete req.session.data.silentPassEmail
    delete req.session.data.sendToNIRS
    delete req.session.data.verbalPassingInstructions

    res.redirect(`/current/report-manager-testing/reports/${report.id}`)
  })

  // "Send for verbal passing" button
  router.post('/current/report-manager-testing/reports/:reportId/sendtoNIRS', (req, res) => {
    res.redirect(`/current/report-manager-testing/reports/${req.params.reportId}/sendtoNIRS/send`)
  })




  // "Send to NIRS" button confirm
  // router.post('/current/report-manager-testing/reports/:reportId/sendtoNIRS', (req, res) => {
  //   let report = req.session.data.testreports.find(report => report.id === req.params.reportId)

  //   report.action = 'View report'
  //   report.reportStatus = 'added'

  //   req.flash('success', '<p class="govuk-heading-m govuk-!-margin-bottom-4">Report sent to NIRS</p><p class="govuk-body govuk-!-margin-bottom-0"><a href="/current/agent-view-v3-5/description" class="govuk-link--no-visited-state">Create a new report</a></p>')

  //   delete req.session.data.verbalPassTeam
  //   delete req.session.data.silentPassTeam
  //   delete req.session.data.verbalPassPhone
  //   delete req.session.data.silentPassEmail
  //   delete req.session.data.sendToNIRS

  //   res.redirect(`/current/report-manager-testing/reports/${report.id}`)
  // })



  // "Send to NIRS and close" button 
  // router.get('/current/report-manager-testing/reports/:reportId/sendtoNIRS/close', (req, res) => {
  //   let report = req.session.data.testreports.find(report => report.id === req.params.reportId)

  //   res.render('/current/report-manager-testing/reports/sendtoNIRS/close', {
  //     report
  //   })

  // })
  // router.post('/current/report-manager-testing/reports/:reportId/sendtoNIRS/close', (req, res) => {
  //   let report = req.session.data.testreports.find(report => report.id === req.params.reportId)

  //   report.action = 'View report'
  //   report.reportStatus = 'added'

  //   req.flash('success', '<p class="govuk-heading-m govuk-!-margin-bottom-4">Report sent to NIRS and closed</p><p class="govuk-body govuk-!-margin-bottom-0"><a href="/current/agent-view-v3-5/description" class="govuk-link--no-visited-state">Create a new report</a></p>')

  //   res.redirect(`/current/report-manager-testing/reports/${report.id}`)
  // })

}
