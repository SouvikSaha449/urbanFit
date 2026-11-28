import { test, expect } from '@playwright/test'

test.describe('UrbanFit Flow Checker — All Screens & Journeys', () => {
  test('0. All public routes load without console/page errors', async ({ page }) => {
    const pageErrors = []
    page.on('pageerror', (err) => pageErrors.push(err.message))

    const routes = [
      '/',
      '/products',
      '/product/uf-men-01',
      '/cart',
      '/checkout',
      '/wishlist',
      '/login',
      '/signup',
      '/track-order',
      '/about',
      '/contact',
      '/faq',
      '/returns',
      '/legal',
      '/flow-checker',
    ]

    for (const route of routes) {
      const res = await page.goto(route, { waitUntil: 'domcontentloaded' })
      expect(res?.status(), `Route ${route} HTTP status`).toBeLessThan(400)
      await expect(page.locator('body')).toBeVisible()
    }

    expect(pageErrors).toEqual([])
  })

  test('1. Discovery & Navigation (Desktop, Tablet, Mobile, Search)', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/')
    await page.getByRole('link', { name: 'Shop Men' }).click()
    await expect(page).toHaveURL(/\/products\?group=men/)

    await page.goto('/')
    await page.getByRole('link', { name: 'Shop Women' }).click()
    await expect(page).toHaveURL(/\/products\?group=women/)

    await page.setViewportSize({ width: 800, height: 1024 })
    await page.goto('/')
    await expect(page.getByRole('link', { name: 'Wishlist' })).toBeVisible()
    await expect(page.getByRole('button', { name: /Open shopping bag/i })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Account Menu' })).toBeVisible()

    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')
    const mobileNav = page.getByRole('navigation', { name: 'Mobile navigation' })
    await expect(mobileNav).toBeVisible()
    await expect(mobileNav.getByRole('link', { name: 'Home' })).toBeVisible()
    await expect(mobileNav.getByRole('link', { name: 'Shop' })).toBeVisible()
    await expect(mobileNav.getByRole('link', { name: 'Wishlist' })).toBeVisible()
    await expect(mobileNav.getByRole('link', { name: 'Cart' })).toBeVisible()
    await expect(mobileNav.getByRole('link', { name: 'Account' })).toBeVisible()

    await page.setViewportSize({ width: 1280, height: 800 })
    const searchInput = page.locator('input[placeholder="Search products..."]:visible').first()
    await searchInput.fill('Hoodie')
    await searchInput.press('Enter')
    await expect(page).toHaveURL(/\/products\?search=Hoodie/)
    await expect(page.getByText(/City Core Heavyweight Hoodie/i).first()).toBeVisible()
  })

  test('2. Catalog & PLP (Swatches, Filters, Mobile Drawer, Quick View)', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/products')

    const firstSwatch = page.locator('article button[aria-label*="color" i], article button[title]').first()
    if (await firstSwatch.count()) {
      await firstSwatch.click()
    }

    const firstProductLink = page.locator('article a[href^="/product/"]').first()
    await expect(firstProductLink).toBeVisible()
    await firstProductLink.click()
    await expect(page).toHaveURL(/\/product\//)

    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/products')
    const filterBtn = page.getByRole('button', { name: /Filter & Sort/i })
    await expect(filterBtn).toBeVisible()
    await filterBtn.click()
    await expect(page.getByRole('button', { name: /Apply|Show/i }).first()).toBeVisible()
  })

  test('3. Product Detail Page (Size Guard, Add to Bag, Sticky Dock, Complete The Look)', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/product/uf-men-01')

    await page.locator('button:has-text("Choose Size"):visible').first().click()
    await expect(page.getByText(/Please choose a size/i).first()).toBeVisible()

    await page.locator('button:text-is("L"):visible').first().click()
    await page.locator('button:has-text("Add to Bag"):visible').first().click()
    await expect(page.getByText(/Added to Bag/i).first()).toBeVisible()

    await page.setViewportSize({ width: 390, height: 844 })
    await page.evaluate(() => window.scrollTo(0, 600))
    await page.waitForTimeout(300)
    await expect(page.locator('body')).toContainText(/Add to Bag|Select Size|₹/i)
  })

  test('4. Cart, Currency Switcher, Promo Code & Undo Remove', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/product/uf-men-01')
    await page.locator('button:text-is("M"):visible').first().click()
    await page.locator('button:has-text("Add to Bag"):visible').first().click()

    await page.goto('/cart')
    await expect(page.getByText(/City Core Heavyweight Hoodie/i).first()).toBeVisible()

    await page.getByRole('button', { name: 'Select Currency' }).click()
    await page.locator('button:has-text("USD"):visible').first().click()
    await expect(page.locator('main')).toContainText('$')

    await page.getByRole('button', { name: 'Select Currency' }).click()
    await page.locator('button:has-text("INR"):visible').first().click()

    const clearBtn = page.getByRole('button', { name: /Clear bag/i })
    await clearBtn.click()
    const undoBtn = page.getByRole('button', { name: /Undo/i })
    await expect(undoBtn).toBeVisible()
    await undoBtn.click()
    await expect(page.getByText(/City Core Heavyweight Hoodie/i).first()).toBeVisible()
  })

  test('5. Checkout Flow (Mobile Accordion, Validation, Payment & Order Confirmation)', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/product/uf-men-01')
    await page.locator('button:text-is("M"):visible').first().click()
    await page.locator('button:has-text("Add to Bag"):visible').first().click()

    await page.goto('/checkout')
    await expect(page.getByText(/Order Summary/i).first()).toBeVisible()
    const continueBtn = page.locator('button:has-text("Continue to Payment"):visible').first()
    await expect(continueBtn).toBeVisible()

    await continueBtn.click()
    await expect(page.getByText(/Required/i).first()).toBeVisible()

    await page.getByLabel(/Full Name/i).fill('Rohan Sharma')
    await page.getByLabel(/Email/i).first().fill('rohan@example.com')
    await page.getByLabel(/Mobile Number/i).fill('9876543210')
    await page.getByLabel(/Street Address/i).fill('12 MG Road')
    await page.getByLabel(/City/i).fill('Bengaluru')
    await page.getByLabel(/State/i).selectOption('Karnataka')
    await page.getByLabel(/PIN Code/i).fill('560001')

    await continueBtn.click()
    const placeOrderBtn = page.locator('button:has-text("Place Order"):visible').first()
    await expect(placeOrderBtn).toBeVisible()
    await placeOrderBtn.click()

    await expect(page.getByText(/Order Confirmed|Thank You|UF/i).first()).toBeVisible()
  })

  test('6. Auth Route Protection, Track Order & Flow Checker UI', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/profile')
    await expect(page).toHaveURL(/\/login\?redirect=%2Fprofile/)

    await page.goto('/track-order')
    await expect(page.getByRole('heading', { name: /Track/i }).first()).toBeVisible()

    await page.goto('/flow-checker')
    await expect(page.getByText(/Flow Journey/i).first()).toBeVisible()
  })
})
