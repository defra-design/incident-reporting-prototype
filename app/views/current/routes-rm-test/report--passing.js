const _ = require('lodash')

module.exports = router => {

  // get elapsed minutes since report was added to passing queue
  function getPassingQueueMinutes(report) {
    if (!report.passingQueueTimestamp) {
      return report.queueTime || '0'
    }

    const now = Date.now()
    const queuedAt = new Date(report.passingQueueTimestamp).getTime()
    const elapsedMinutes = Math.floor((now - queuedAt) / 60000)

    return String(Math.max(0, elapsedMinutes))
  }

  function formatPassingQueueTimestamp(timestamp) {
    if (!timestamp) {
      return 'Timestamp not recorded'
    }

    return new Date(timestamp).toLocaleTimeString('en-GB', {
      hour: '2-digit',
      minute: '2-digit'
    })
  }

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
      return `${time}`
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
          passingQueueTimestampFormatted: formatPassingQueueTimestamp(report.passingQueueTimestamp),
          passingQueueTime: getPassingQueueMinutes(report),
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

      report.passingNotes.push({
        text: passingNote,
        createdAt: new Date().toISOString()
      })
    }

    res.redirect('/current/report-manager-testing/passing')
  })

}