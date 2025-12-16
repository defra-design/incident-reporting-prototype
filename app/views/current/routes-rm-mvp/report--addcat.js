module.exports = router => {

  // "Add category" button
  router.post('/current/report-manager-MVP/reports/:reportId/addcat', (req, res) => {
    let report = req.session.data.mvpreports.find(report => report.id === req.params.reportId)

    res.render('/current/report-manager-MVP/reports/addcat/index', {
      report
    })

  })

  // "Confirm category" button
  router.post('/current/report-manager-MVP/reports/:reportId/confirmaddcat', (req, res) => {
    let report = req.session.data.mvpreports.find(report => report.id === req.params.reportId)

    report.cat = req.session.data.addCat.newCat
    report.categoryReason = req.session.data.addCat.newCatReason

    report.action = "Send to NIRS"

    req.flash('success', '<p class="govuk-heading-m govuk-!-margin-bottom-4">Category added</p><p class="govuk-body govuk-!-margin-bottom-0"><a href="/current/report-manager-MVP/reports" class="govuk-link--no-visited-state">Back to list of reports</a></p>')

    delete req.session.data.addCat.newCat
    delete req.session.data.addCat.newCatReason

    res.redirect(`/current/report-manager-MVP/reports/${report.id}`)
  })

}
