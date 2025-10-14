module.exports = router => {

  // "Add category" button
  router.post('/current/report-manager-v3/reports/:reportId/addcat', (req, res) => {
    let report = req.session.data.reports.find(report => report.id === req.params.reportId)

    res.render('/current/report-manager-v3/reports/addcat/index', {
      report
    })

  })

  // "Confirm category" button
  router.post('/current/report-manager-v3/reports/:reportId/confirmaddcat', (req, res) => {
    let report = req.session.data.reports.find(report => report.id === req.params.reportId)

    report.cat = req.session.data.addCat.newCat
    report.categoryReason = req.session.data.addCat.newCatReason

    report.action = "Send to NIRS"

    req.flash('success', 'Category added')

    delete req.session.data.addCat.newCat
    delete req.session.data.addCat.newCatReason

    res.redirect(`/current/report-manager-v3/reports/${report.id}`)
  })

}
