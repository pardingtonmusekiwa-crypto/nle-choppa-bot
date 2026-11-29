const http = require('http');
http.createServer((req,res)=>{res.end('NLE Bot is Online')}).listen(process.env.PORT || 3000);

const { default: makeWASocket, useMultiFileAuthState, DisconnectReason } = require('@whiskeysockets/baileys');

async function start() {
  const { state, saveCreds } = await useMultiFileAuthState('auth');
  const sock = makeWASocket({ auth: state, logger: { level: 'silent', child: () => ({ level: 'silent' }) }, printQRInTerminal: true });

  sock.ev.on('creds.update', saveCreds);

  sock.ev.on('connection.update', (update) => {
    const { connection, lastDisconnect } = update;
    if (connection === 'close') {
      const shouldReconnect = lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut;
      console.log('Connection closed, reconnecting:', shouldReconnect);
      if (shouldReconnect) start();
    } else if (connection === 'open') {
      console.log('NLE Bot Connected!');
    }
  });

  sock.ev.on('messages.upsert', async (m) => {
    const msg = m.messages[0];
    if (!msg.message || msg.key.fromMe) return;
    const text = msg.message.conversation || msg.message.extendedTextMessage?.text || '';
    const from = msg.key.remoteJid;
    if (text.toLowerCase() === 'hi' || text.toLowerCase() === 'hello') {
      await sock.sendMessage(from, { text: 'Yo! NLE Bot is online 🔥 What up?' });
    }
    if (text.toLowerCase() === 'ping') {
      await sock.sendMessage(from, { text: 'Pong! 🏓' });
    }
    if (text.toLowerCase() === 'menu') {
      await sock.sendMessage(from, { text: 'NLE BOT MENU\n1. hi - say hi\n2. ping - pong\n3. menu - this menu' });
    }
  });
}
start();
