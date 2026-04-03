import { chromium } from "playwright"

async function capture() {
  const browser = await chromium.launch()
  const page = await browser.newPage({
    viewport: { width: 1920, height: 1080 }
  })
  await page.goto("http://localhost:4175")
  // Wait a second for animations to settle
  await page.waitForTimeout(2000)
  
  await page.screenshot({ path: "screenshot.jpg", type: "jpeg", quality: 80, fullPage: true })
  await browser.close()
}

capture().catch(console.error)
