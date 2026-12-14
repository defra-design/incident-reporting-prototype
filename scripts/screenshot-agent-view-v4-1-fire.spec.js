const { test } = require('@playwright/test')
const fs = require('fs')
const path = require('path')

const BASE = '/current/agent-view-v4-1'
const OUTPUT_ROOT = path.join(__dirname, '..', 'screenshots', 'agent-view-v4-1')

// Both fire variants in the prototype
const JOURNEYS = [
  {
    folder: 'fire-service',
    typeLabel: 'Fire (fire service)',
    questionsDir: 'questions-fireservice',
    questions: ['firetype', 'ongoing', 'size', 'regulated', 'substance', 'appliances', 'water', 'foam', 'major', 'attendance', 'anythingelse']
  },
  {
    folder: 'fire-citizen',
    typeLabel: 'Fire (citizen report)',
    questionsDir: 'questions-fire-citizen',
    questions: ['firetype', 'ongoing', 'size', 'substance', 'appliances', 'water', 'foam', 'major', 'anythingelse']
  }
]

const tab = (page, name) => page.locator(`button[formaction$="${name}"].tabpretendlink`).first()

for (const journey of JOURNEYS) {
  test(`agent-view-v4-1 ${journey.folder} journey`, async ({ page }) => {
    const outputDir = path.join(OUTPUT_ROOT, journey.folder)
    let step = 1
    async function snap(label) {
      await page.waitForLoadState('networkidle')
      const filename = `${String(step).padStart(2, '0')}-${label}.png`
      step++
      await page.screenshot({ path: path.join(outputDir, filename), fullPage: true })
      console.log('saved', journey.folder, filename)
    }

    fs.rmSync(outputDir, { recursive: true, force: true })
    fs.mkdirSync(outputDir, { recursive: true })

    // Clear any session data
    await page.goto('/')
    await page.evaluate(() => localStorage.clear())

    // 1. Incident type
    await page.goto(`${BASE}/incidentType`)
    await snap('incident-type')
    await page.getByRole('link', { name: 'Show all incident types' }).click()
    await snap('incident-type-show-all')
    await page.getByLabel(journey.typeLabel, { exact: true }).check()
    await tab(page, 'description').click()

    // 2. Description: question list (unanswered)
    await snap('description-questions-unanswered')

    // 3. Questions – every question listed on the description page
    for (const name of journey.questions) {
      await page.goto(`${BASE}/${journey.questionsDir}/${name}`)
      await snap(`question-${name}`)

      // Radios: show any conditional reveal, then choose an answer
      const radios = page.locator('input[type="radio"]')
      if (await radios.count()) {
        const conditionals = page.locator('input[type="radio"][aria-controls], input[type="radio"][data-aria-controls]')
        const nCond = await conditionals.count()
        let keepConditional = false
        for (let c = 0; c < nCond; c++) {
          const radio = conditionals.nth(c)
          await radio.check()
          const value = await radio.getAttribute('value')
          await snap(`question-${name}-${value.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`)
          const panelId = (await radio.getAttribute('aria-controls')) || (await radio.getAttribute('data-aria-controls'))
          const inputs = page.locator(`#${panelId} input[type="text"], #${panelId} textarea`)
          for (let k = 0; k < await inputs.count(); k++) {
            await inputs.nth(k).fill('Example details')
          }
          keepConditional = value !== 'Something else'
          break
        }
        if (!keepConditional) await radios.first().check()
      } else {
        const text = page.locator('textarea, input[type="text"]').first()
        if (await text.count()) await text.fill('The fire has been burning for several hours.')
      }

      // Save the answer (Next question posts to the following page, which we then replace with a direct goto)
      const next = page.locator('button.govuk-button', { hasText: 'Next question' })
      const button = (await next.count()) ? next.first() : page.locator('button.govuk-button', { hasText: 'View all questions' }).first()
      await button.click()
      await page.waitForLoadState('networkidle')
    }

    // 4. Question list after answering
    await page.goto(`${BASE}/description`)
    await snap('description-questions-answered')

    // 5. Reporter
    await tab(page, 'reporter').click()
    await snap('reporter')
    await page.locator('#create-reporter-first-name').fill('Alex')
    await page.locator('#create-reporter-last-name').fill('Smith')
    await page.locator('#create-reporter-email').fill('alex.smith@example.com')
    await page.locator('#create-reporter-phone').fill('07700900123')
    await snap('reporter-completed')

    // 6. Location
    await tab(page, 'location').click()
    await snap('location')
    await page.locator('input[name="create-location-choice"][value="gridref"]').check()
    await snap('location-gridref-selected')
    await page.locator('input[name="create-location-choice"][value="address"]').check()
    await page.locator('#create-location-building').fill('12')
    await page.locator('#create-location-postcode').fill('SK1 1AA')
    await snap('location-address-selected')
    await page.getByRole('button', { name: 'Find address' }).click()
    await snap('location-lookup-choice')
    await page.getByRole('radio').first().check()
    await page.getByRole('button', { name: 'Use this address' }).click()
    await snap('location-lookup-address')

    await page.goto(`${BASE}/location-ngr-selected`)
    await snap('location-ngr-selected')
    await page.goto(`${BASE}/location-lookup-noresults`)
    await snap('location-lookup-noresults')

    // 7. Date
    await page.goto(`${BASE}/date`)
    await snap('date')
    await page.getByLabel('Earlier today').check()
    await snap('date-earlier-today')
    await page.getByLabel('Yesterday', { exact: true }).check()
    await snap('date-yesterday')
    await page.getByLabel('Before yesterday').check()
    await snap('date-before-yesterday')
    await page.getByLabel('Now', { exact: true }).check()
    await page.getByRole('button', { name: 'Check report' }).click()

    // 8. Check report and submit
    await snap('check-report')
    await page.getByRole('button', { name: 'Send report' }).or(page.getByRole('link', { name: 'Send report' })).click()
    await snap('report-submitted')

    // 9. Cancel report
    await page.goto(`${BASE}/cancelreport`)
    await snap('cancel-report')
  })
}
