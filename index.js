const http = require('http');
http.createServer((req,res)=>{res.end('NLE Bot is Online')}).listen(10000);
const { makeWASocket, useMultiFileAuthState, DisconnectReason } = require('@whiskeysockets/baileys');
const qrcode = require('qrcode-terminal');

async function start() {
const { state, saveCreds } = await useMultiFileAuthState('auth');
const sock = makeWASocket({ auth: state, printQRInTerminal: true });
sock.ev.on('creds.update', saveCreds);
sock.ev.on('connection.update', (update) => {
const { connection, lastDisconnect, qr } = update;
if(qr) qrcode.generate(qr, {small:true});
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
if(!msg.message || msg.key.fromMe) return;
const text = msg.message.conversation || msg.message.extendedTextMessage?.text || '';
const from = msg.key.remoteJid;
if(text.toLowerCase() === '!ping') await sock.sendMessage(from, {text: 'NLE Choppa Bot is alive! 🔥'});
});
}
start();
