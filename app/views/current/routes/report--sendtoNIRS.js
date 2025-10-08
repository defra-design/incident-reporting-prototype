module.exports = router => {

  // "Send to NIRS" button
  router.get('/reports/:reportId/sendtoNIRS', (req, res) => {
    let report = req.session.data.reports.find(report => report.id === req.params.reportId)

    res.render('reports/sendtoNIRS/index', {
      report
    })
  })
  router.post('/reports/:reportId', (req, res) => {
    res.redirect(`/reports/${req.params.reportId}/sendtoNIRS`)
  })

  // "Send to NIRS" button confirm 
  router.post('/reports/:reportId/sendtoNIRS', (req, res) => {
    let report = req.session.data.reports.find(report => report.id === req.params.reportId)

    report.action = 'View report'
    report.reportStatus = 'added'

    req.flash('success', 'Report sent to NIRS')

    delete req.session.data.passingNotes
    delete req.session.data.passPerson
    delete req.session.data.passPersonPhone

    res.redirect(`/reports/${report.id}`)
  })

  // "Send to NIRS and close" button 
  router.get('/reports/:reportId/sendtoNIRS/close', (req, res) => {
    let report = req.session.data.reports.find(report => report.id === req.params.reportId)

    res.render('reports/sendtoNIRS/close', {
      report
    })

  })
  router.post('/reports/:reportId/sendtoNIRS/close', (req, res) => {
    let report = req.session.data.reports.find(report => report.id === req.params.reportId)

    report.action = 'View report'
    report.reportStatus = 'added'

    req.flash('success', 'Report sent to NIRS and closed')

    res.redirect(`/reports/${report.id}`)
  })

}