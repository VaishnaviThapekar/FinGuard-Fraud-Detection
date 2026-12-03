const { describe, it, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { server, computeWebhookSignature, WEBHOOK_SECRET } = require('../src/server');

describe('Notification Service HMAC Webhook Security', () => {
  let baseUrl;

  before(async () => {
    await new Promise((resolve) => {
      server.listen(0, '127.0.0.1', () => {
        const address = server.address();
        baseUrl = `http://127.0.0.1:${address.port}`;
        resolve();
      });
    });
  });

  after(async () => {
    await new Promise((resolve) => server.close(resolve));
  });

  it('returns UP from /health', async () => {
    const res = await fetch(`${baseUrl}/health`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.status, 'UP');
  });

  it('rejects /api/v1/webhook/dispatch without X-FinGuard-Signature', async () => {
    const res = await fetch(`${baseUrl}/api/v1/webhook/dispatch`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sourceBank: 'JPMorgan Chase (US)', amount: '$10,000.00' })
    });
    assert.equal(res.status, 401);
    const body = await res.json();
    assert.equal(body.status, 'UNAUTHORIZED');
  });

  it('rejects /api/v1/webhook/dispatch with tampered signature', async () => {
    const res = await fetch(`${baseUrl}/api/v1/webhook/dispatch`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-FinGuard-Signature': 'sha256=0000000000000000000000000000000000000000000000000000000000000000'
      },
      body: JSON.stringify({ sourceBank: 'Revolut Bank (EU)', amount: '$5,000.00' })
    });
    assert.equal(res.status, 401);
  });

  it('accepts valid HMAC-SHA256 signed webhook payload', async () => {
    const payloadString = JSON.stringify({
      sourceBank: 'SWIFT Global Wire',
      amount: '$120,000.00',
      riskLevel: 'CRITICAL'
    });
    const sig = computeWebhookSignature(payloadString, WEBHOOK_SECRET);

    const res = await fetch(`${baseUrl}/api/v1/webhook/dispatch`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-FinGuard-Signature': sig
      },
      body: payloadString
    });

    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.status, 'DISPATCHED');
    assert.equal(body.hmacVerified, true);
  });
});
