// NLE CHOPPA BOT - Demo Version
// Fan-inspired browser demo. Not connected to WhatsApp.

const PREFIX = ".";

const menu = `
🔥 NLE CHOPPA - VERSION 2.0 🔥

MAIN MENU:
.menu .ping .alive .about .pair

GROUP PROTECT:
.kick .warn .antilink .antispam .welcome

DOWNLOAD:
.download .tiktok .youtube .facebook

FUN:
.joke .quote .fact .riddle

Type .menu to see all commands.
`;

function reply(command) {
  if (command === ".menu") return menu;
  if (command === ".ping") return "PONG! 🏓 NLE CHOPPA is responding.";
  if (command === ".alive") return "🔥 NLE CHOPPA IS ALIVE! Demo: ONLINE.";
  if (command === ".about") return "NLE CHOPPA is a fan-inspired WhatsApp bot project.";
  if (command === ".pair") return "🔗 PAIRING CENTRE\nThis demo cannot create a real pairing code. Never share your WhatsApp pairing code or QR code with anyone.";
  if (command === ".joke") return "Why did the computer go to the doctor? It had a virus! 😂";
  if (command === ".quote") return "Stay focused, keep learning and let your actions speak.";
  if (command === ".antilink") return "Anti-link recognised. Demo only - no group was changed.";
  if (command === ".kick") return "Kick recognised. Demo only - no member was removed.";
  if (command === ".warn") return "Warn recognised. Demo only - no warning was recorded.";
  return "❌ UNKNOWN COMMAND. Type .menu to see all commands.";
}

// Test it
console.log(reply(".menu"));
console.log(reply(".ping"));