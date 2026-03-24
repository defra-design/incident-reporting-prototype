const _ = require('lodash')

module.exports = router => {

  // "Confirm category" button on show
    router.get('/current/report-manager-MVP/reports/:reportId/confirmcat', (req, res) => {
    let report = req.session.data.mvpreports.find(report => report.id === req.params.reportId)

    report.action = 'Send to NIRS'

    req.flash('success', '<p class="govuk-heading-m govuk-!-margin-bottom-4">Category confirmed</p><p class="govuk-body govuk-!-margin-bottom-0"><a href="/current/report-manager-MVP/reports" class="govuk-link--no-visited-state">Back to list of reports</a></p>')

    res.redirect(`/current/report-manager-MVP/reports/${report.id}`)

  })

  // "Change category" button on show
  router.get('/current/report-manager-MVP/reports/:reportId/edit-category', (req, res) => {
    let report = req.session.data.mvpreports.find(report => report.id === req.params.reportId)

    res.render('/current/report-manager-MVP/reports/edit-category/index', {
      report
    })
  })

  // "Change category" button on edit-category
  router.post('/current/report-manager-MVP/reports/:reportId/edit-category', (req, res) => {

    res.redirect(`/current/report-manager-MVP/reports/${req.params.reportId}/edit-category/check`)
  })

  // "Change category" button on edit-category/check
  router.get('/current/report-manager-MVP/reports/:reportId/edit-category/check', (req, res) => {
    let report = req.session.data.mvpreports.find(report => report.id === req.params.reportId)

    res.render('/current/report-manager-MVP/reports/edit-category/check', {
      report
    })
  })
  router.post('/current/report-manager-MVP/reports/:reportId/edit-category/check', (req, res) => {
    let report = req.session.data.mvpreports.find(report => report.id === req.params.reportId)

    report.cat = req.session.data.editCat.newCat
    report.categoryReason = req.session.data.editCat.newCatReason

    delete req.session.data.editCat

    report.action = 'Send to NIRS'

    req.flash('success', '<p class="govuk-heading-m govuk-!-margin-bottom-4">Category changed</p><p class="govuk-body govuk-!-margin-bottom-0"><a href="/current/report-manager-MVP/reports" class="govuk-link--no-visited-state">Back to list of reports</a></p>')

    res.redirect(`/current/report-manager-MVP/reports/${req.params.reportId}`)

  })


}
