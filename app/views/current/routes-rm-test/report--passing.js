const _ = require('lodash')

module.exports = router => {

  // Get all reports marked with a reportStatus of 'passingqueue'
  router.get('/current/report-manager-testing/passing', (req, res) => {
    let allReports = req.session.data.testreports
    let reports = allReports.filter(report => report.reportStatus === 'passingqueue')
    let filteredReportCount = reports.length

    res.render('/current/report-manager-testing/passing/index', {
      reports,
      filteredReportCount
    })
  })

}