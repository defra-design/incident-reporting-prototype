const _ = require('lodash')

module.exports = router => {

  // create passing note
  function formatPassingNoteHeading(createdAt) {
    const noteDate = new Date(createdAt)
    const now = new Date()

    const isToday = noteDate.getDate() === now.getDate() &&
      noteDate.getMonth() === now.getMonth() &&
      noteDate.getFullYear() === now.getFullYear()

    const time = noteDate.toLocaleTimeString('en-GB', {
      hour: '2-digit',
      minute: '2-digit'
    })

    if (isToday) {
      return `Today at ${time}`
    }

    const date = noteDate.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    })

    return `${date} at ${time}`
  }

  // Get all reports marked with a reportStatus of 'passingqueue'
  router.get('/current/report-manager-testing/passing', (req, res) => {
    let allReports = req.session.data.testreports
    let reports = allReports
      .filter(report => report.reportStatus === 'passingqueue')
      .map(report => {
        let passingNotes = Array.isArray(report.passingNotes) ? report.passingNotes : []

        return {
          ...report,
          formattedPassingNotes: passingNotes.map(note => ({
            text: note.text,
            heading: formatPassingNoteHeading(note.createdAt)
          }))
        }
      })

    let filteredReportCount = reports.length

    res.render('/current/report-manager-testing/passing/index', {
      reports,
      filteredReportCount
    })
  })

  // Save passing note for a report
  router.post('/current/report-manager-testing/passing/:reportId/note', (req, res) => {
    let report = req.session.data.testreports.find(item => item.id === req.params.reportId)
    let passingNote = _.trim(req.body.passingNote)

    if (report && passingNote) {
      if (!Array.isArray(report.passingNotes)) {
        report.passingNotes = []
      }

      report.passingNotes.unshift({
        text: passingNote,
        createdAt: new Date().toISOString()
      })
    }

    res.redirect('/current/report-manager-testing/passing')
  })

}