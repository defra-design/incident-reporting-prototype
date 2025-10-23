module.exports = router => {

  // "Add details" button
  router.post('/current/report-manager-v3/reports/:reportId/addinfo', (req, res) => {
    let report = req.session.data.reports.find(report => report.id === req.params.reportId)

    res.render('/current/report-manager-v3/reports/addinfo/index', {
      report
    })

  })

  // "Confirm and add details" button
  router.post('/current/report-manager-v3/reports/:reportId/confirmaddinfo', (req, res) => {
    let report = req.session.data.reports.find(report => report.id === req.params.reportId)

    report.action = ""
    report.reportStatus = "sentForCat"

    req.flash('success', '<p class="govuk-heading-m govuk-!-margin-bottom-4">Report sent for categorisation</p><p class="govuk-body govuk-!-margin-bottom-0"><a href="/current/report-manager-v3/reports" class="govuk-link--no-visited-state">Back to list of reports</a></p>')

    delete req.session.data.addinfoNGR

    res.redirect(`/current/report-manager-v3/reports/${report.id}`)
  })

}