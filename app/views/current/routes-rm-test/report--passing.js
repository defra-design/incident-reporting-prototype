const _ = require('lodash')

module.exports = router => {

  // Get all reports (index)
  router.get('/current/report-manager-testing/reports', (req, res) => {
    let reports = req.session.data.testreports

    // show all the reports that are in the passing queue with reportStatus of passingqueue
    let passingQueue = reports.filter(report => report.reportStatus === 'passingqueue')

    res.render('/current/report-manager-testing/passing/index', {
      reports: passingQueue,
      filteredReportCount: passingQueue.length
    })  

  })

}