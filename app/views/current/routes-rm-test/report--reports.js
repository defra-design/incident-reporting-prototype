const _ = require('lodash')
const Pagination = require('../../../helpers/pagination')

module.exports = router => {

  // Get all reports (index)
  router.get('/current/report-manager-testing/reports', (req, res) => {
    let reports = req.session.data.testreports

    // Search for NIRS ref
    let NIRSref = _.get(req.session.data.search, 'NIRSref')
    if(NIRSref) {
      reports = reports.filter(report => {
        return report.NIRSref && report.NIRSref.indexOf(NIRSref) > -1
      })
    }
    // Search for ICS agent (not shown in UI)
    let ICSagent = _.get(req.session.data.search, 'ICSagent')
    if(ICSagent) {
      reports = reports.filter(report => {
        return report.ICSagent && report.ICSagent.indexOf(ICSagent) > -1
      })
    }

    // Filter
    let selectedReportStatusFilters = _.get(req.session.data.filters, 'reportStatus') 
    let selectedIncidentTypeFilters = _.get(req.session.data.filters, 'incidentType') 
    let selectedAreaFilters = _.get(req.session.data.filters, 'area') 
    let selectedCategoryFilters = _.get(req.session.data.filters, 'categories')
    
    // create filtersSelected variable 
    let filtersSelected = false
    if(selectedReportStatusFilters || selectedIncidentTypeFilters || selectedAreaFilters || selectedCategoryFilters) {
      filtersSelected = true
    }

    // makes "All categories" default on first page load/no filter use
    let noCatSelected = false;
    if(selectedCategoryFilters == undefined) {
      noCatSelected = true
    }

    // makes "Queued" default on first page load/no filter use
    if(selectedReportStatusFilters == undefined) {
      selectedReportStatusFilters = "queued"
    }

    // creates "addedToNIRSSelected" variable so UI knows if it should show the NIRS ref search bar
    let addedToNIRSSelected = false;
    if(selectedReportStatusFilters == "added") {
      addedToNIRSSelected = true
    }

    reports = reports.filter(report => {
      let matchesReportStatus = true
      let matchesIncidentType = true
      let matchesArea = true
      let matchesCategory = true

      if(_.get(selectedReportStatusFilters, 'length')) {
        matchesReportStatus = selectedReportStatusFilters.includes(report.reportStatus);
      }

      if(_.get(selectedCategoryFilters, 'length')) {
        matchesCategory = selectedCategoryFilters.includes(report.cat)
        || selectedCategoryFilters.includes("All")
      }

      if(_.get(selectedIncidentTypeFilters, 'length')) {
        matchesIncidentType = selectedIncidentTypeFilters.includes(report.incidentType)
        || selectedIncidentTypeFilters.includes("All")
      }

      if(_.get(selectedAreaFilters, 'length')) {
        matchesArea = selectedAreaFilters.includes(report.area)
        || selectedAreaFilters.includes("All")
      }

      return matchesReportStatus && matchesIncidentType && matchesArea && matchesCategory
    })
    
    // Pagination
    let pageSize = 100
    let pagination = new Pagination(reports, req.query.page, pageSize)
    reports = pagination.getData()

    let filteredReportCount = reports.length
    console.log(reports.length)


    // Sort reports by queueTime
    reports = reports.sort((a, b) => b.queueTime-a.queueTime)

    res.render('/current/report-manager-testing/reports/index', {
      reports,
      pagination,
      filteredReportCount,
      noCatSelected,
      addedToNIRSSelected,
      filtersSelected
    })
  })

  
  // - - - - - - - - - - - - - - - - - - - -


  // Clear search
  router.get('/current/report-manager-testing/reports/clear-search-NIRSref', (req, res) => {
    _.set(req, 'session.data.search.NIRSref', '')
    res.redirect('/current/report-manager-testing/reports')
  })
  // router.get('/current/report-manager-testing/reports/clear-search-ICSagent', (req, res) => {
  //   _.set(req, 'session.data.search.ICSagent', '')
  //   res.redirect('/current/report-manager-testing/reports')
  // })

  // Clear filters
  router.get('/reportstesting/clear-filters', (req, res) => {
    _.set(req, 'session.data.filters.reportStatus', null)
    _.set(req, 'session.data.filters.incidentType', null)
    _.set(req, 'session.data.filters.area', null)
    _.set(req, 'session.data.filters.categories', null)
    res.redirect('/current/report-manager-testing/reports')
  })

  // Show individual report
  router.get('/current/report-manager-testing/reports/:reportId', (req, res) => {
    let report = req.session.data.testreports.find(report => report.id === req.params.reportId)
    let fromPassingQueue = req.query.from === 'passing'

    res.render('/current/report-manager-testing/reports/show', {
      report,
      fromPassingQueue
    })
  })

}