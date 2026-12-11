const { test } = require('@playwright/test')
const fs = require('fs')
const path = require('path')

const BASE = '/current/agent-view-v4-1'
const OUTPUT_DIR = path.join(__dirname, '..', 'screenshots', 'agent-view-v4-1', 'water-pollution')

let step = 1
async function snap(page, label) {
  await page.waitForLoadState('networkidle')
  const filename = `${String(step).padStart(2, '0')}-${label}.png`
  step++
  await page.screenshot({ path: path.join(OUTPUT_DIR, filename), fullPage: true })
  console.log('saved', filename)
}

const tab = (page, name) => page.locator(`button[formaction$="${name}"].tabpretendlink`).first()

async function question(page, label, answer) {
  await snap(page, label)
  await answer()
  await page.locator('button[formaction]:not([formaction^="../"]):not([formaction="cancelreport"]):not([formaction="checkreport"])', { hasText: 'Next question' }).click()
}

test('agent-view-v4-1 water pollution journey', async ({ page }) => {
  fs.rmSync(OUTPUT_DIR, { recursive: true, force: true })
  fs.mkdirSync(OUTPUT_DIR, { recursive: true })

  // Clear any session data
  await page.goto('/')
  await page.evaluate(() => localStorage.clear())

  // 1. Incident type
  await page.goto(`${BASE}/incidentType`)
  await snap(page, 'incident-type')
  await page.getByRole('link', { name: 'Show all incident types' }).click()
  await snap(page, 'incident-type-show-all')
  await page.goto(`${BASE}/incidentType`)
  await page.getByLabel('Water pollution, including sewage').check()
  await tab(page, 'description').click()

  // 2. Description: question list (unanswered)
  await snap(page, 'description-questions-unanswered')

  // 3. Each question
  await page.getByRole('link', { name: 'Answer' }).first().click()

  await question(page, 'question-watertype', async () => {
    await page.getByLabel('Something else').check()
    await snap(page, 'question-watertype-something-else')
    await page.getByLabel('A river').check()
  })
  await question(page, 'question-appearance', async () => {
    await page.getByLabel('Something else').check()
    await snap(page, 'question-appearance-something-else')
    await page.getByLabel('A foam or scum').check()
  })
  await question(page, 'question-smell', async () => {
    await page.getByLabel('Yes', { exact: true }).check()
    await snap(page, 'question-smell-yes')
    await page.getByLabel('Describe the smell').fill('Strong sewage smell')
  })
  await question(page, 'question-origin', async () => {
    await page.getByLabel('Yes', { exact: true }).check()
    await snap(page, 'question-origin-yes')
    await page.getByLabel('Give details about where the pollution is coming from').fill('A pipe on the north bank')
  })
  await question(page, 'question-width', async () => {
    await page.getByLabel('More than 500 sq m').check()
  })
  await question(page, 'question-animals', async () => {
    await page.getByLabel('Yes', { exact: true }).check()
    await snap(page, 'question-animals-yes')
    await page.getByLabel(/Give details of what you've seen/).fill('Several dead fish')
  })
  // anythingelse
  await snap(page, 'question-anythingelse')
  await page.locator('textarea, input[type="text"]').first().fill('Pollution has been getting worse over the afternoon.')
  await page.locator('button[formaction="../description"]').first().click()

  // Remaining unanswered questions from the list (size, substance) - answer via their Answer links
  await snap(page, 'description-questions-partly-answered')
  await page.goto(`${BASE}/questions-waterpoll/size`)
  await snap(page, 'question-size')
  await page.getByLabel('10 to 100 metres').check()
  await page.locator('button[formaction="substance"]').click()
  await snap(page, 'question-substance')
  await page.getByLabel('Something else').check()
  await snap(page, 'question-substance-something-else')
  await page.getByLabel('Sewage').check()
  await page.locator('button[formaction="../description"]').first().click()
  await snap(page, 'description-questions-all-answered')

  // 4. Reporter
  await tab(page, 'reporter').click()
  await snap(page, 'reporter')
  await page.locator('#create-reporter-first-name').fill('Alex')
  await page.locator('#create-reporter-last-name').fill('Smith')
  await page.locator('#create-reporter-email').fill('alex.smith@example.com')
  await page.locator('#create-reporter-phone').fill('07700900123')
  await snap(page, 'reporter-completed')

  // 5. Location
  await tab(page, 'location').click()
  await snap(page, 'location')
  await page.locator('input[name="create-location-choice"][value="gridref"]').check()
  await snap(page, 'location-gridref-selected')
  await page.locator('input[name="create-location-choice"][value="address"]').check()
  await page.locator('#create-location-building').fill('12')
  await page.locator('#create-location-postcode').fill('SK1 1AA')
  await snap(page, 'location-address-selected')
  await page.getByRole('button', { name: 'Find address' }).click()
  await snap(page, 'location-lookup-choice')
  await page.getByRole('radio').first().check()
  await page.getByRole('button', { name: 'Use this address' }).click()
  await snap(page, 'location-lookup-address')

  // Location variants reachable from the lookup
  await page.goto(`${BASE}/location-ngr-selected`)
  await snap(page, 'location-ngr-selected')
  await page.goto(`${BASE}/location-lookup-noresults`)
  await snap(page, 'location-lookup-noresults')

  // 6. Date
  await page.goto(`${BASE}/date`)
  await snap(page, 'date')
  await page.getByLabel('Earlier today').check()
  await snap(page, 'date-earlier-today')
  await page.getByLabel('Yesterday', { exact: true }).check()
  await snap(page, 'date-yesterday')
  await page.getByLabel('Before yesterday').check()
  await snap(page, 'date-before-yesterday')
  await page.getByLabel('Now', { exact: true }).check()
  await page.getByRole('button', { name: 'Check report' }).click()

  // 7. Check report and submit
  await snap(page, 'check-report')
  await page.getByRole('button', { name: 'Send report' }).or(page.getByRole('link', { name: 'Send report' })).click()
  await snap(page, 'report-submitted')

  // 8. Cancel report
  await page.goto(`${BASE}/cancelreport`)
  await snap(page, 'cancel-report')
})
