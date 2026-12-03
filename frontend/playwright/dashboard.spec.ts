import { test, expect, Page } from '@playwright/test';
import path from 'path';

async function authenticateIntoConsole(page: Page) {
  await page.goto('/');

  // Wait for splash screen to finish and click Sign In on landing page
  const signInBtn = page.locator('button:has-text("Sign In / Login")');
  await expect(signInBtn).toBeVisible({ timeout: 10_000 });
  await signInBtn.click();

  await page.fill('input[type="email"]', 'analyst@finguard.com');
  await page.fill('input[type="password"]', 'Password123');

  // Solve dynamic arithmetic CAPTCHA challenge
  const captchaPrompt = await page.locator('text=/\\d+\\s*\\+\\s*\\d+\\s*=/').innerText();
  const match = captchaPrompt.match(/(\d+)\s*\+\s*(\d+)/);
  expect(match).not.toBeNull();
  const answer = Number(match![1]) + Number(match![2]);
  await page.fill('input[placeholder="?"]', String(answer));

  await page.click('button:has-text("Enter Console")');

  // Wait for authenticated console shell to render, then dismiss startup summary modal
  await expect(page.locator('text=JWT session signature valid')).toBeVisible({ timeout: 15_000 });
  const dismissBtn = page.locator('button:has-text("Dismiss")');
  await expect(dismissBtn).toBeVisible({ timeout: 5000 });
  await dismissBtn.click();
  await expect(dismissBtn).toBeHidden({ timeout: 5000 });
}

test.describe('FinGuard AI End-to-End Platform Verification', () => {
  test('authenticates with CAPTCHA challenge and loads main dashboard', async ({ page }) => {
    await authenticateIntoConsole(page);
    await expect(page.locator('h1', { hasText: 'dashboard' })).toBeVisible();
  });

  test('ingests real creditcard_sample.csv batch and renders SHAP feature attribution', async ({ page }) => {
    await authenticateIntoConsole(page);

    // Navigate to AI Fraud Analysis (FraudSection)
    await page.click('button:has-text("AI Fraud Analysis")');
    await expect(page.locator('text=Upload CSV Data Batch')).toBeVisible({ timeout: 10_000 });
    await expect(page.locator('a[href="/creditcard_sample.csv"]')).toBeVisible();

    // Upload real benchmark CSV file
    const sampleCsvPath = path.resolve(process.cwd(), 'public', 'creditcard_sample.csv');
    await page.setInputFiles('input[type="file"][accept=".csv"]', sampleCsvPath);

    // Wait for batch scoring badge & imported transactions
    await expect(
      page.locator('text=/XGBOOST \\+ ISOLATION FOREST API|CLIENT HEURISTIC FALLBACK/')
    ).toBeVisible({ timeout: 15_000 });

    // Click first transaction in Active Stream Queue to inspect SHAP Feature Attribution
    const firstQueueTx = page.locator('button:has(p:has-text("IP:"))').first();
    await firstQueueTx.click();

    await expect(page.locator('text=Deep Risk Analytics Console')).toBeVisible();
    await expect(page.locator('text=Explainable AI (SHAP Weights)')).toBeVisible({ timeout: 5_000 });
    await expect(page.locator('text=Autoencoder Risk')).toBeVisible();
  });

  test('dispatches live alerts to Notification Drawer and opens Partner Bank Webhooks Hub', async ({ page }) => {
    await authenticateIntoConsole(page);

    // Open Notification Drawer from header bell button
    await page.click('button[title="Real-Time WebSocket & Bank Webhook Ingress Alerts"]');
    await expect(page.locator('text=/LIVE SSE \\/ WS ACTIVE|REAL-TIME DISPATCH READY/')).toBeVisible();

    // Trigger inline quick test webhook alert
    await page.click('button:has-text("+ Test Webhook")');
    await expect(page.locator('text=Suspicious wire transfer flagged: $38,400.00').first()).toBeVisible();

    // Open Partner Bank Webhooks & Ingress Hub Modal
    await page.click('text=Manage Bank Webhooks');
    await expect(page.locator('text=Partner Bank Webhooks & Ingress Hub')).toBeVisible();
    await expect(page.locator('text=X-FinGuard-Signature')).toBeVisible();

    // Simulate SWIFT Global Wire webhook ingress
    await page.click('button:has-text("SWIFT Global Wire")');
    await expect(page.locator('text=Partner Bank Webhooks & Ingress Hub')).toBeHidden();
    await expect(page.locator('text=Suspicious wire transfer flagged: $120,000.00').first()).toBeVisible();
  });
});
