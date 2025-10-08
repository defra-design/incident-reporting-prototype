const _ = require('lodash')

module.exports = router => {

  // "Confirm category" button on show
    router.get('/reports/:reportId/confirmcat', (req, res) => {
    let report = req.session.data.reports.find(report => report.id === req.params.reportId)

    report.action = 'Send to NIRS'

    req.flash('success', 'Category confirmed')

    res.redirect(`/reports/${report.id}`)

  })

  // "Change category" button on show
  router.get('/reports/:reportId/edit-category', (req, res) => {
    let report = req.session.data.reports.find(report => report.id === req.params.reportId)

    res.render('reports/edit-category/index', {
      report
    })
  })

  // "Change category" button on edit-category
  router.post('/reports/:reportId/edit-category', (req, res) => {

    res.redirect(`/reports/${req.params.reportId}/edit-category/check`)
  })

  // "Change category" button on edit-category
  router.get('/reports/:reportId/edit-category/check', (req, res) => {
    let report = req.session.data.reports.find(report => report.id === req.params.reportId)

    res.render('reports/edit-category/check', {
      report
    })
  })
  router.post('/reports/:reportId/edit-category/check', (req, res) => {
    let report = req.session.data.reports.find(report => report.id === req.params.reportId)

    report.cat = req.session.data.editCat.newCat

    delete req.session.data.editCat

    report.action = 'Send to NIRS'

    req.flash('success', 'Category changed')

    res.redirect(`/reports/${req.params.reportId}`)

  })


}
