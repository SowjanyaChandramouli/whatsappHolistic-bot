const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const express = require('express');

const app = express();
app.use(express.json());

// WhatsApp Client
const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: { headless: true, args: ['--no-sandbox'] }
});

client.on('qr', qr => {
    console.log('Scan this QR code:');
    qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
    console.log('✅ WhatsApp bot is ready!');
});

// API to send messages
app.post('/send', async (req, res) => {
    try {
        const { number, message } = req.body;
        const chatId = number.includes('@c.us') ? number : number + '@c.us';
        await client.sendMessage(chatId, message);
        res.status(200).send({ status: 'success' });
    } catch (err) {
        res.status(500).send({ status: 'error', message: err.message });
    }
});

client.initialize();

// Start Express server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🌐 Server running on port ${PORT}`);
});
