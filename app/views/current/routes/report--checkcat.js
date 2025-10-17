const _ = require('lodash')

module.exports = router => {

  // "Confirm category" button on show
    router.get('/current/report-manager-v3/reports/:reportId/confirmcat', (req, res) => {
    let report = req.session.data.reports.find(report => report.id === req.params.reportId)

    report.action = 'Send to NIRS'

    req.flash('success', 'Category confirmed')

    res.redirect(`/current/report-manager-v3/reports/${report.id}`)

  })

  // "Change category" button on show
  router.get('/current/report-manager-v3/reports/:reportId/edit-category', (req, res) => {
    let report = req.session.data.reports.find(report => report.id === req.params.reportId)

    res.render('/current/report-manager-v3/reports/edit-category/index', {
      report
    })
  })

  // "Change category" button on edit-category
  router.post('/current/report-manager-v3/reports/:reportId/edit-category', (req, res) => {

    res.redirect(`/current/report-manager-v3/reports/${req.params.reportId}/edit-category/check`)
  })

  // "Change category" button on edit-category/check
  router.get('/current/report-manager-v3/reports/:reportId/edit-category/check', (req, res) => {
    let report = req.session.data.reports.find(report => report.id === req.params.reportId)

    res.render('/current/report-manager-v3/reports/edit-category/check', {
      report
    })
  })
  router.post('/current/report-manager-v3/reports/:reportId/edit-category/check', (req, res) => {
    let report = req.session.data.reports.find(report => report.id === req.params.reportId)

    report.cat = req.session.data.editCat.newCat
    report.categoryReason = req.session.data.editCat.newCatReason

    delete req.session.data.editCat

    report.action = 'Send to NIRS'

    req.flash('success', 'Category changed')

    res.redirect(`/current/report-manager-v3/reports/${req.params.reportId}`)

  })


}
