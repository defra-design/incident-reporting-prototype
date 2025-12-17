module.exports = router => {

  // "Confirm category" button on show
    router.get('/current/report-manager-MVP/reports/:reportId/completeInNIRS', (req, res) => {
    let report = req.session.data.mvpreports.find(report => report.id === req.params.reportId)

    report.action = 'View report'
    report.reportStatus = 'added'

    req.flash('success', '<p class="govuk-heading-m govuk-!-margin-bottom-4">Report marked as completed in NIRS</p><p class="govuk-body govuk-!-margin-bottom-0"><a href="/current/report-manager-MVP/reports" class="govuk-link--no-visited-state">Back to list of reports</a></p>')

    res.redirect(`/current/report-manager-MVP/reports/${report.id}`)

  })

}


