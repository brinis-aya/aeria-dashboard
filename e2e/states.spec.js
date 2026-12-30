// Failed and empty data, with the JSON files replaced so that the daily refresh cannot break the tests.
import { test, expect } from '@playwright/test'

const BASE = 'http://localhost:4173/aeria-dashboard/#'
const station = { station_code: 'X1', station_name: 'Station muette', town: 'Rouen', influence: 'Fond', area_type: 'Urbaine', is_reference: true, latitude: 49.4, longitude: 1.1 }

const mock = (page, name, json) => page.route(`**/data/${name}.json`, (r) => r.fulfill({ json }))

test('a failed download can be retried without reloading the page', async ({ page }) => {
  await page.route('**/data/fleet.json', (r) => r.abort())
  await page.goto(BASE + '/parc')
  await expect(page.getByRole('alert')).toContainText('Données indisponibles')
  await page.unroute('**/data/fleet.json')
  await page.getByRole('button', { name: 'Réessayer' }).click()
  await expect(page.locator('main h1')).toHaveText('Parc de capteurs Aeria')
})

test('a station without data says so, on its page and in the map list', async ({ page }) => {
  await mock(page, 'stations', [station])
  await mock(page, 'daily', [])
  await mock(page, 'forecast', { forecasts: [] })
  await page.goto(BASE + '/station/X1')
  await expect(page.getByText('Aucune mesure récente pour cette station')).toBeVisible()
  await expect(page.getByRole('radiogroup')).toHaveCount(0)
  await page.goto(BASE + '/carte')
  await expect(page.locator('.station-list li')).toContainText(['Station muette'])
  await expect(page.locator('.station-list li')).toContainText(['Pas de donnée'])
})

test('no forecast is not shown as "no alert"', async ({ page }) => {
  await mock(page, 'forecast', { forecasts: [] })
  await page.goto(BASE + '/prevision')
  await expect(page.locator('main h1')).toBeVisible()
  await expect(page.getByText("La prévision n'est pas disponible")).toBeVisible()
  await expect(page.getByText('station(s) en alerte')).toHaveCount(0)
  await page.goto(BASE + '/')
  await expect(page.getByText('Pas de prévision disponible.')).toBeVisible()
})
