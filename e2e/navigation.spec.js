// Keyboard and screen-reader navigation: what axe-core cannot see.
import { test, expect } from '@playwright/test'

const BASE = 'http://localhost:4173/aeria-dashboard/#'

test('the skip link moves the focus to the content and stays on the page', async ({ page }) => {
  await page.goto(BASE + '/prevision')
  await expect(page.locator('main h1')).toBeVisible()
  await page.keyboard.press('Tab')
  await expect(page.getByText('Aller au contenu')).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('main')).toBeFocused()
  await expect(page).toHaveURL(/#\/prevision$/)
})

test('each page has its own title and receives the focus', async ({ page }) => {
  await page.goto(BASE + '/')
  await expect(page).toHaveTitle(/^Accueil · Aeria/)
  await expect(page.locator('main')).not.toBeFocused()   // first load: start at the top of the page
  await page.getByRole('link', { name: 'Prévision', exact: true }).click()
  await expect(page).toHaveTitle(/^Prévision · Aeria/)
  await expect(page.locator('main')).toBeFocused()
  await page.goto(BASE + '/station/FR05090')
  await expect(page).toHaveTitle(/^Le Havre ville-haute · Aeria/)
})
