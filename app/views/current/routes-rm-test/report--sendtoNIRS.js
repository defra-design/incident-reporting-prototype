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
  
  // Confirm passing
  router.post('/current/report-manager-testing/reports/:reportId/sendtoNIRS/send', (req, res) => {
    let report = req.session.data.testreports.find(report => report.id === req.params.reportId)
    let passType = req.session.data.passType
    let passTo = req.session.data.verbalPass
    let passInstructions = req.session.data.verbalPassingInstructions
    let discretionarySilentPass = req.session.data.discretionarySilentPass
    let successMessage = ''

    report.action = 'View report'
    report.reportStatus = passType === 'Silent pass' ? 'added' : 'passingqueue'
    if (report.reportStatus === 'passingqueue') {
      report.passingQueueTimestamp = new Date().toISOString()
    }
    report.passTo = passTo
    report.passInstructions = passInstructions
    report.discretionarySilentPass = discretionarySilentPass

    if (passType === 'Verbal pass') {
      successMessage = '<p class="govuk-heading-m govuk-!-margin-bottom-4">Report sent to passing queue</p><p class="govuk-body govuk-!-margin-bottom-0"><a href="/current/agent-view-v3-5/description" class="govuk-link--no-visited-state">Create a new report</a></p>'
    } else if (passType === 'Silent pass') {
      successMessage = '<p class="govuk-heading-m govuk-!-margin-bottom-4">Report sent to to NIRS</p><p class="govuk-body govuk-!-margin-bottom-0"><a href="/current/agent-view-v3-5/description" class="govuk-link--no-visited-state">Create a new report</a></p>'
    }

    req.flash('success', successMessage)

    delete req.session.data.verbalPass
    delete req.session.data.silentPass
    delete req.session.data.sendToNIRS
    delete req.session.data.verbalPassingInstructions
    delete req.session.data.silentPassingInstructions
    delete req.session.data.passType
    delete req.session.data.discretionarySilentPass

    res.redirect(`/current/report-manager-testing/reports/${report.id}`)
  })

  // Send to NIRS and close
  router.post('/current/report-manager-testing/reports/:reportId/sendtoNIRS', (req, res) => {
    if (req.session.data.passType === 'Close in NIRS') {
      let report = req.session.data.testreports.find(report => report.id === req.params.reportId)
      let successMessage = '<p class="govuk-heading-m govuk-!-margin-bottom-4">Report sent to to NIRS and closed</p><p class="govuk-body govuk-!-margin-bottom-0"><a href="/current/agent-view-v3-5/description" class="govuk-link--no-visited-state">Create a new report</a></p>'

      report.action = 'View report'
      report.reportStatus = 'passingqueue'
      report.passingQueueTimestamp = new Date().toISOString()

      req.flash('success', successMessage)

      delete req.session.data.verbalPass
      delete req.session.data.silentPass
      delete req.session.data.sendToNIRS
      delete req.session.data.verbalPassingInstructions
      delete req.session.data.silentPassingInstructions
      delete req.session.data.passType
      delete req.session.data.discretionarySilentPass
      return res.redirect(`/current/report-manager-testing/reports/${report.id}`)
    }

    res.redirect(`/current/report-manager-testing/reports/${req.params.reportId}/sendtoNIRS/send`)
  })

}
