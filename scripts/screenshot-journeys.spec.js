const { test } = require('@playwright/test')
const fs = require('fs')
const path = require('path')

const OUTPUT_DIR = path.join(__dirname, '..', 'screenshots')

const JOURNEYS = [
  {
    name: 'smell',
    startPath: '/current/index-smell-regulated',
    verminType: false,
    hasDescription: 'smell',
    hasPattern: false,
    hasSmellStrength: true,
  },
  {
    name: 'noise',
    startPath: '/current/index-noise',
    verminType: false,
    hasDescription: 'textarea',
    hasPattern: true,
    hasSmellStrength: false,
  },
  {
    name: 'vermin',
    startPath: '/current/index-vermin',
    verminType: true,
    hasDescription: false,
    hasPattern: false,
    hasSmellStrength: false,
  },
  {
    name: 'dust',
    startPath: '/current/index-dust',
    verminType: false,
    hasDescription: 'textarea',
    hasPattern: true,
    hasSmellStrength: false,
  },
  {
    name: 'mud',
    startPath: '/current/index-mud',
    verminType: false,
    hasDescription: 'textarea',
    hasPattern: true,
    hasSmellStrength: false,
  },
  {
    name: 'litter',
    startPath: '/current/index-litter',
    verminType: false,
    hasDescription: 'textarea',
    hasPattern: true,
    hasSmellStrength: false,
  },
]

async function snap(page, journeyDir, step, label) {
  const filename = `${String(step).padStart(2, '0')}-${label}.png`
  await page.screenshot({
    path: path.join(journeyDir, filename),
    fullPage: true,
  })
}

async function continueButton(page) {
  await page.getByRole('button', { name: 'Continue' }).click()
}

async function completeSourceQuestions(page, journeyDir, step) {
  await page.waitForLoadState('networkidle')
  await snap(page, journeyDir, step.ref, 'source-activity')
  step.ref++
  await page.getByLabel(/A waste site/i).check()
  await continueButton(page)

  await page.waitForLoadState('networkidle')
  await snap(page, journeyDir, step.ref, 'source-details')
  step.ref++
  await page.getByLabel('Yes', { exact: true }).check()
  await page.locator('#source-name').fill('Test Waste Site')
  await page.locator('#source-town').fill('Worcester')
  await continueButton(page)
}

async function completeLocationAtHome(page, journeyDir, step) {
  await page.waitForLoadState('networkidle')
  await snap(page, journeyDir, step.ref, 'home')
  step.ref++
  await page.getByLabel('At your home').check()
  await continueButton(page)

  await page.waitForLoadState('networkidle')
  await snap(page, journeyDir, step.ref, 'address-search')
  step.ref++
  await page.locator('#searchString').fill('1')
  await page.locator('#search-postcode').fill('WR1 1DP')
  await page.getByRole('button', { name: 'Find address' }).click()

  await page.waitForLoadState('networkidle')
  await snap(page, journeyDir, step.ref, 'address-result')
  step.ref++
  await page.getByLabel(/Washington Street/i).first().check()
  await continueButton(page)

  await page.waitForLoadState('networkidle')
  await snap(page, journeyDir, step.ref, 'address-confirm')
  step.ref++
  await page.getByRole('button', { name: 'Use this address' }).click()
}

async function completeDescription(page, journeyDir, step, journey) {
  if (journey.hasDescription === 'smell') {
    await page.waitForLoadState('networkidle')
    await snap(page, journeyDir, step.ref, 'smell-description')
    step.ref++
    await page.getByLabel('Sewage').check()
    await continueButton(page)
  } else if (journey.hasDescription === 'textarea') {
    await page.waitForLoadState('networkidle')
    await snap(page, journeyDir, step.ref, 'description')
    step.ref++
    await page.locator('#problem-description').fill('Loud banging noise from industrial machinery.')
    await continueButton(page)
  }
}

async function completeRecurringAndWhen(page, journeyDir, step, journey) {
  await page.waitForLoadState('networkidle')
  await snap(page, journeyDir, step.ref, 'recurring')
  step.ref++
  await page.getByLabel('No, this is the first time').check()
  await continueButton(page)

  await page.waitForLoadState('networkidle')
  await snap(page, journeyDir, step.ref, 'when')
  step.ref++

  if (journey.hasSmellStrength) {
    await page.getByLabel('Earlier today').check()
    await continueButton(page)

    await page.waitForLoadState('networkidle')
    await snap(page, journeyDir, step.ref, 'time')
    step.ref++
    await page.locator('#recent-time').fill('10:00am')
    await continueButton(page)
  } else {
    await page.getByLabel('Now', { exact: true }).check()
    await continueButton(page)
  }
}

async function completeSmellStrength(page, journeyDir, step) {
  await page.waitForLoadState('networkidle')
  await snap(page, journeyDir, step.ref, 'smell-strength')
  step.ref++
  await page.getByLabel('Distinct').check()
  await continueButton(page)

  await page.waitForLoadState('networkidle')
  await snap(page, journeyDir, step.ref, 'inside')
  step.ref++
  await page.getByLabel('No, you can only smell it outside').check()
  await continueButton(page)

  await page.waitForLoadState('networkidle')
  await snap(page, journeyDir, step.ref, 'clothing')
  step.ref++
  await page.getByLabel('No', { exact: true }).check()
  await continueButton(page)
}

async function completePattern(page, journeyDir, step) {
  await page.waitForLoadState('networkidle')
  await snap(page, journeyDir, step.ref, 'pattern')
  step.ref++
  await page.getByLabel('No', { exact: true }).check()
  await continueButton(page)
}

async function completeEffectQuestions(page, journeyDir, step) {
  await page.waitForLoadState('networkidle')
  await snap(page, journeyDir, step.ref, 'effect-on-daily-life')
  step.ref++
  await page.getByLabel('None of these').check()
  await continueButton(page)

  await page.waitForLoadState('networkidle')
  await snap(page, journeyDir, step.ref, 'effect-on-health')
  step.ref++
  await page.getByLabel('None of these').check()
  await continueButton(page)
}

async function completeEndOfJourney(page, journeyDir, step) {
  await page.waitForLoadState('networkidle')
  await snap(page, journeyDir, step.ref, 'media')
  step.ref++
  await page.getByLabel('No', { exact: true }).check()
  await continueButton(page)

  await page.waitForLoadState('networkidle')
  await snap(page, journeyDir, step.ref, 'contact-details')
  step.ref++
  await page.locator('#email').fill('test@example.com')
  await continueButton(page)

  await page.waitForLoadState('networkidle')
  await snap(page, journeyDir, step.ref, 'other-information')
  step.ref++
  await continueButton(page)

  await page.waitForLoadState('networkidle')
  await snap(page, journeyDir, step.ref, 'success')
}

test.describe('Regulated sites v2 journeys', () => {
  test.beforeAll(() => {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true })
  })

  test('index page', async ({ page }) => {
    const journeyDir = path.join(OUTPUT_DIR, 'index')
    fs.mkdirSync(journeyDir, { recursive: true })
    await page.goto('/current/index-regulated-v2')
    await page.waitForLoadState('networkidle')
    await snap(page, journeyDir, 1, 'index-regulated-v2')
  })

  for (const journey of JOURNEYS) {
    test(`${journey.name} journey`, async ({ page }) => {
      const journeyDir = path.join(OUTPUT_DIR, journey.name)
      fs.mkdirSync(journeyDir, { recursive: true })
      const step = { ref: 1 }

      await page.goto(journey.startPath)
      await page.waitForLoadState('networkidle')
      await snap(page, journeyDir, step.ref, 'start')
      step.ref++

      if (journey.verminType) {
        await page.getByRole('button', { name: 'Start now' }).click()
        await page.waitForLoadState('networkidle')
        await snap(page, journeyDir, step.ref, 'vermin-type')
        step.ref++
        await page.getByLabel('Rats').check()
        await continueButton(page)
      } else {
        await page.getByRole('button', { name: 'Start now' }).click()
      }

      await completeSourceQuestions(page, journeyDir, step)
      await completeLocationAtHome(page, journeyDir, step)
      await completeDescription(page, journeyDir, step, journey)
      await completeRecurringAndWhen(page, journeyDir, step, journey)

      if (journey.hasSmellStrength) {
        await completeSmellStrength(page, journeyDir, step)
      }

      if (journey.hasPattern) {
        await completePattern(page, journeyDir, step)
      }

      await completeEffectQuestions(page, journeyDir, step)
      await completeEndOfJourney(page, journeyDir, step)
    })
  }
})
