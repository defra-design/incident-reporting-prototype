module.exports = router => {

  // "Confirm copied to NIRS" button
  router.post('/current/report-manager-testing/reports/:reportId/manualadd', (req, res) => {
    let report = req.session.data.testreports.find(report => report.id === req.params.reportId)

    res.render('/current/report-manager-testing/reports/manualadd/index', {
      report
    })

  })

  // "Confirm NIRS reference" button
  router.post('/current/report-manager-testing/reports/:reportId/confirmmanualadd', (req, res) => {
    let report = req.session.data.testreports.find(report => report.id === req.params.reportId)

    report.action = 'View report'
    report.reportStatus = 'added'

    req.flash('success', '<p class="govuk-heading-m govuk-!-margin-bottom-4">Report confirmed added to NIRS</p><p class="govuk-body govuk-!-margin-bottom-0"><a href="/current/report-manager-testing/reports" class="govuk-link--no-visited-state">Back to list of reports</a></p>')

    delete req.session.data.manAddNIRSref

    res.redirect(`/current/report-manager-testing/reports/${report.id}`)
  })

}
