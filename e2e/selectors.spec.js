// The selectors are real radio groups: one Tab stop, arrow keys to change.
import { test, expect } from '@playwright/test'

const BASE = 'http://localhost:4173/aeria-dashboard/#'

test('the map period changes with the arrow keys', async ({ page }) => {
  await page.goto(BASE + '/carte')
  await page.getByRole('radio', { name: 'Observé' }).focus()
  await page.keyboard.press('ArrowRight')
  await expect(page.getByRole('radio', { name: 'Prévu demain' })).toBeFocused()
  await expect(page.getByRole('radio', { name: 'Prévu demain' })).toBeChecked()
  await page.keyboard.press('Tab')
  await expect(page.getByRole('radio', { name: 'Stations (Normandie)' })).toBeFocused()
})
