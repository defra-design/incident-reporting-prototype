module.exports = router => {

  // "Add category" button
  router.post('/reports/:reportId/addcat', (req, res) => {
    let report = req.session.data.reports.find(report => report.id === req.params.reportId)

    res.render('reports/addcat/index', {
      report
    })

  })

  // "Confirm category" button
  router.post('/reports/:reportId/confirmaddcat', (req, res) => {
    let report = req.session.data.reports.find(report => report.id === req.params.reportId)

    report.cat = req.session.data.addCat.newCat

    report.action = "Send to NIRS"
    
    req.flash('success', 'Category added')

    delete req.session.data.addCat.newCat
    delete req.session.data.addCat.newCatReason

    res.redirect(`/reports/${report.id}`)
  })

}