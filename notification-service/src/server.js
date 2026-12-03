const crypto = require('crypto');
const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const { Kafka } = require('kafkajs');
const cors = require('cors');

const app = express();
app.use(cors());

// Capture exact raw request bytes for cryptographic HMAC-SHA256 verification
app.use(
  express.json({
    verify: (req, res, buf) => {
      req.rawBody = buf;
    },
  })
);

const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

const PORT = process.env.PORT || 8085;
const WEBHOOK_SECRET = process.env.WEBHOOK_SECRET || 'finguard_webhook_secret_dev';

// Active SSE client connections pool
const sseClients = new Set();

function computeWebhookSignature(rawPayload, secret = WEBHOOK_SECRET) {
  const payloadBuffer = Buffer.isBuffer(rawPayload)
    ? rawPayload
    : Buffer.from(typeof rawPayload === 'string' ? rawPayload : JSON.stringify(rawPayload || {}), 'utf8');
  return 'sha256=' + crypto.createHmac('sha256', secret).update(payloadBuffer).digest('hex');
}

function verifyWebhookSignature(rawPayload, signatureHeader, secret = WEBHOOK_SECRET) {
  if (!signatureHeader || typeof signatureHeader !== 'string') {
    return false;
  }
  const normalizedHeader = signatureHeader.trim();
  if (!normalizedHeader.startsWith('sha256=')) {
    return false;
  }

  const expected = computeWebhookSignature(rawPayload, secret);
  const actualBuf = Buffer.from(normalizedHeader, 'utf8');
  const expectedBuf = Buffer.from(expected, 'utf8');

  if (actualBuf.length !== expectedBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(actualBuf, expectedBuf);
}

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'UP', service: 'notification-service', activeSseClients: sseClients.size });
});

// Server-Sent Events (SSE) endpoint for zero-dependency native browser streaming
app.get('/api/v1/alerts/stream', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders();

  sseClients.add(res);
  console.log(`[SSE] Browser client connected. Total clients: ${sseClients.size}`);

  // Send initial handshake
  res.write(`data: ${JSON.stringify({ type: 'handshake', message: 'Connected to FinGuard AI Real-Time Alert Stream' })}\n\n`);

  req.on('close', () => {
    sseClients.delete(res);
    console.log(`[SSE] Browser client disconnected. Total clients: ${sseClients.size}`);
  });
});

// Broadcast helper for both Socket.io and SSE clients
function broadcastAlert(payload) {
  // 1. Broadcast via Socket.io
  io.emit('fraud_alert_broadcast', payload);
  if (payload.userId) {
    io.to(payload.userId).emit('fraud_alert_personal', payload);
  }

  // 2. Broadcast via Native SSE
  const sseData = `data: ${JSON.stringify(payload)}\n\n`;
  for (const client of sseClients) {
    try {
      client.write(sseData);
    } catch (e) {
      sseClients.delete(client);
    }
  }
}

// Custom Bank Webhook Ingress Endpoint (JPMorgan, Revolut, Stripe, Plaid, Swift)
// Enforces X-FinGuard-Signature HMAC-SHA256 verification against the raw request payload
app.post('/api/v1/webhook/dispatch', (req, res) => {
  const signature = req.headers['x-finguard-signature'];
  const rawPayload = req.rawBody || JSON.stringify(req.body || {});

  if (!verifyWebhookSignature(rawPayload, signature, WEBHOOK_SECRET)) {
    console.warn('[Webhook Ingress] Rejected request due to missing or invalid X-FinGuard-Signature');
    return res.status(401).json({
      status: 'UNAUTHORIZED',
      error: 'Missing or invalid X-FinGuard-Signature HMAC-SHA256 digest'
    });
  }

  const { provider, transactionId, amount, riskLevel, reason, sourceBank } = req.body || {};
  const alertPayload = {
    id: `notif_${Date.now()}`,
    provider: provider || 'Bank Webhook Gateway',
    sourceBank: sourceBank || 'JPMorgan Chase (US)',
    transactionId: transactionId || `tx_${Math.random().toString(36).substring(2, 9).toUpperCase()}`,
    amount: amount || '$24,500.00',
    riskLevel: riskLevel || 'CRITICAL',
    reason: reason || 'Multi-Hop Layering Anomaly flagged by partner webhook',
    timestamp: new Date().toLocaleTimeString(),
    type: (riskLevel === 'CRITICAL' || riskLevel === 'HIGH') ? 'critical' : 'warning',
    hmacVerified: true,
    message: `[${sourceBank || provider || 'BANK'}] ${reason || 'Suspicious transfer detected'}: ${amount || '$24,500.00'}`
  };

  broadcastAlert(alertPayload);
  console.log(`[Webhook Ingress] HMAC-verified alert dispatched from ${provider || 'Partner Bank'}:`, alertPayload.transactionId);

  return res.status(200).json({
    status: 'DISPATCHED',
    hmacVerified: true,
    alertId: alertPayload.id,
    broadcastClients: sseClients.size
  });
});

io.on('connection', (socket) => {
  console.log(`Client connected: ${socket.id}`);

  socket.on('subscribe_alerts', (userId) => {
    socket.join(userId);
    console.log(`User ${userId} subscribed to targeted alert channel`);
  });

  socket.on('disconnect', () => {
    console.log(`Client disconnected: ${socket.id}`);
  });
});

// Configure Kafka client
const kafka = new Kafka({
  clientId: 'notification-service',
  brokers: [process.env.KAFKA_BROKERS || 'localhost:9092']
});

const consumer = kafka.consumer({ groupId: 'notification-group' });

async function initKafka() {
  try {
    await consumer.connect();
    await consumer.subscribe({ topic: 'fraud-alerts', fromBeginning: false });
    console.log('Notification Service successfully subscribed to Kafka: fraud-alerts');

    await consumer.run({
      eachMessage: async ({ topic, partition, message }) => {
        try {
          const rawValue = message.value ? message.value.toString() : '{}';
          const payload = JSON.parse(rawValue);
          console.log(`Processing fraud alert event:`, payload);

          // Broadcast to connected WebSocket (Socket.io) and SSE clients
          broadcastAlert({
            id: `notif_${Date.now()}`,
            provider: 'Apache Kafka Engine',
            sourceBank: payload.sender ? `Account ${payload.sender}` : 'Core Banking Gateway',
            transactionId: payload.transactionId || `tx_${Math.random().toString(36).substring(2, 9).toUpperCase()}`,
            amount: payload.amount ? `$${payload.amount}` : '$15,000.00',
            riskLevel: payload.riskLevel || 'CRITICAL',
            reason: payload.reason || 'Kafka stream fraud anomaly triggered',
            timestamp: new Date().toLocaleTimeString(),
            type: (payload.riskLevel === 'CRITICAL' || payload.riskLevel === 'HIGH') ? 'critical' : 'warning',
            message: `[KAFKA ALERT] ${payload.riskLevel || 'HIGH'} Risk flagged for Tx ${payload.transactionId || 'N/A'}`
          });

          // 3. Mock External Alerts (SMS & Email)
          console.log(`[SMS DISPATCH] Alert sent to user phone for transaction ${payload.transactionId || 'N/A'}`);
          console.log(`[EMAIL DISPATCH] Security alert email sent for risk level ${payload.riskLevel || 'N/A'}`);
        } catch (parseError) {
          console.error('[Notification Service] Failed to process message from topic:', topic, parseError.message);
        }
      },
    });
  } catch (error) {
    console.error('Kafka Consumer Initialization Error:', error.message);
  }
}

if (require.main === module) {
  server.listen(PORT, () => {
    console.log(`Notification Service running on port ${PORT}`);
    initKafka();
  });
}

module.exports = {
  app,
  server,
  computeWebhookSignature,
  verifyWebhookSignature,
  WEBHOOK_SECRET
};
