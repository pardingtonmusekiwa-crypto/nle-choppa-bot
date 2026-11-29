
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>NLE CHOPPA BOT</title>

<style>
* { box-sizing: border-box; }

body {
  margin: 0;
  padding: 14px;
  background: #0b1018;
  color: white;
  font-family: Arial, sans-serif;
}

.container {
  max-width: 760px;
  margin: auto;
  padding: 18px;
  background: #171f2d;
  border: 1px solid #354255;
  border-radius: 16px;
}

header {
  text-align: center;
  padding: 12px 5px;
}

header h1 {
  color: #42e6b0;
  letter-spacing: 2px;
  font-size: 28px;
}

header p { color: #aab7c8; }

.status {
  color: #42e6b0;
  font-weight: bold;
}

#chat {
  height: 390px;
  overflow-y: auto;
  background: #0c121c;
  border: 1px solid #354255;
  border-radius: 12px;
  padding: 12px;
}

.msg {
  padding: 11px;
  margin: 9px 0;
  border-radius: 10px;
  line-height: 1.5;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.bot { background: #213b3a; }
.user {
  background: #34334d;
  text-align: right;
}

.controls {
  display: flex;
  gap: 8px;
  margin-top: 12px;
}

input {
  min-width: 0;
  flex: 1;
  padding: 13px;
  border: 0;
  border-radius: 8px;
  font-size: 16px;
}

button {
  padding: 12px 16px;
  border: 0;
  border-radius: 8px;
  background: #42e6b0;
  color: #10151c;
  font-weight: bold;
  cursor: pointer;
}

.quick {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 12px;
}

.quick button {
  background: #29394b;
  color: white;
}

.note {
  color: #aab7c8;
  text-align: center;
  font-size: 12px;
  margin-top: 16px;
}
</style>
</head>

<body>
<div class="container">

<header>
  <h1>🤖 NLE CHOPPA</h1>
  <p>WHATSAPP BOT COMMAND CENTRE</p>
  <div class="status">● DEMO ONLINE</div>
</header>

<div id="chat">
  <div class="msg bot">🔥 WELCOME TO NLE CHOPPA!

Your command centre is ready.

Type .menu to see all commands.
Type .pair for connection information.
Type .ping to test the bot.

PREFIX: .</div>
</div>

<div class="controls">
  <input id="command" placeholder="Enter a command..." autocomplete="off">
  <button onclick="sendCommand()">SEND</button>
</div>

<div class="quick">
  <button onclick="quick('.menu')">MENU</button>
  <button onclick="quick('.pair')">PAIR</button>
  <button onclick="quick('.ping')">PING</button>
  <button onclick="quick('.download')">DOWNLOAD</button>
  <button onclick="quick('.about')">ABOUT</button>
</div>

<p class="note">
Fan-inspired browser demonstration. Not an official artist bot
and not connected to WhatsApp.
</p>

</div>

<script>

const menus = {

"MAIN MENU": [
".menu",
".allmenu",
".commands",
".pair",
".ping",
".alive",
".about",
".botinfo",
".version",
".status",
".owner",
".support",
".hello"
],

"GROUP MANAGEMENT": [
".kick",
".add",
".promote",
".demote",
".warn",
".warnings",
".resetwarn",
".unwarn",
".antilink",
".antispam",
".antiflood",
".antibot",
".antitag",
".antibadword",
".welcome",
".goodbye",
".setwelcome",
".setgoodbye",
".pin",
".unpin",
".tagall",
".hidetag",
".tagadmin",
".tagadmins",
".tagmembers",
".admins",
".members",
".groupinfo",
".link",
".grouplink",
".unlink",
".revoke",
".close",
".open",
".kickall",
".gstatus",
".gvideo",
".gsticker",
".setgname",
".setgdesc",
".setgpp",
".mute",
".unmute",
".delete",
".poll",
".vote",
".rules",
".setrules",
".disappear",
".closetime",
".opentime",
".totalmembers",
".groupadmins",
".groupmembers",
".online",
".inactive",
".silentmembers",
".lastseen",
".afk",
".top",
".leave"
],

"DOWNLOAD MENU": [
".download",
".fb",
".facebook",
".youtube",
".ytmp3",
".ytmp4",
".tiktok",
".instagram",
".twitter",
".pinterest",
".reddit",
".soundcloud",
".spotify",
".movie",
".app",
".apk",
".playstore",
".image",
".wallpaper",
".sticker",
".gif",
".video",
".audio",
".song",
".document"
],

"MODERATION MENU": [
".report",
".ban",
".unban",
".clearwarns",
".modlogs",
".filter",
".unfilter",
".blacklist",
".whitelist"
],

"AI MENU": [
".ai",
".ask",
".translate",
".define",
".summarize",
".math",
".weather"
],

"FUN MENU": [
".joke",
".quote",
".fact",
".truth",
".dare",
".compliment",
".riddle"
],

"FRAUD AND PROTECTION": [
".otpguard",
".scamshield",
".scamcheck",
".blocklist",
".points",
".reportwa",
".flaguser",
".safestatus"
],

"OWNER MENU": [
".setprefix",
".setbotname",
".restart",
".ownerinfo"
]

};

const allCommands = Object.values(menus)
.flat();

const disabledCommands = [
".kickall",
".ban",
".spam",
".spin",
".tornado"
];

const responses = {

".ping":
"PONG! 🏓\nNLE CHOPPA is responding.",

".alive":
"🔥 NLE CHOPPA IS ALIVE!\nDemo status: ONLINE.",

".about":
"NLE CHOPPA is a fan-inspired WhatsApp bot project.",

".botinfo":
"BOT: NLE CHOPPA\nVERSION: 2.0\nPREFIX: .\nMODE: BROWSER DEMO.",

".version":
"NLE CHOPPA VERSION 2.0",

".status":
"BOT STATUS: ONLINE ✅\nWHATSAPP: NOT CONNECTED.",

".hello":
"Hello! Welcome to NLE CHOPPA BOT! 🔥",

".owner":
"Owner details have not been configured.",

".ownerinfo":
"No owner details have been configured.",

".support":
"Support information has not been configured.",

".pair":
"🔗 PAIRING CENTRE\n\nA real pairing process needs a supported WhatsApp connection service and a secure server.\n\nThis browser demo cannot create a genuine pairing code.\nNever share your WhatsApp pairing code or QR code with anyone.",

".download":
"📥 DOWNLOAD CENTRE\n\nChoose a command:\n.fb URL\n.youtube URL\n.tiktok URL\n.instagram URL\n.movie\n.app\n.apk\n.image\n.video\n.audio\n\nDownloads require a legitimate supported source. This demo does not download files.",

".fb":
"FACEBOOK DOWNLOAD\nUsage: .fb followed by a Facebook link.\n\nThis demo can recognise the command but cannot download the video. Only use content you have permission to download.",

".facebook":
"FACEBOOK command recognised. A supported media service is required for real downloads.",

".youtube":
"YOUTUBE DOWNLOAD\nUsage: .youtube followed by a YouTube link.\n\nThis demo does not download videos. Respect the creator's rights and YouTube's download options.",

".ytmp3":
"YouTube audio command recognised. No audio is downloaded in this demo.",

".ytmp4":
"YouTube video command recognised. No video is downloaded in this demo.",

".tiktok":
"TIKTOK command recognised. A supported service and permission to use the content are required.",

".instagram":
"INSTAGRAM command recognised. This demo does not download Instagram media.",

".twitter":
"TWITTER command recognised. No media is downloaded.",

".pinterest":
"PINTEREST command recognised. Use permitted downloads only.",

".reddit":
"REDDIT command recognised. No media is downloaded.",

".soundcloud":
"SOUNDCLOUD command recognised. Use the platform's authorised listening and download options.",

".spotify":
"SPOTIFY command recognised. Use Spotify's official listening and offline features.",

".movie":
"MOVIE CENTRE\nSearch for films through legitimate streaming services or authorised digital stores. This demo does not provide movie files.",

".app":
"APP CENTRE\nUse official app stores and developer websites to find applications.",

".apk":
"APK CENTRE\nOnly install apps from developers and sources you trust. This demo does not provide APK files.",

".playstore":
"Google Play Store command recognised. No app is downloaded.",

".image":
"IMAGE command recognised. No image is downloaded.",

".wallpaper":
"WALLPAPER command recognised. No wallpaper is downloaded.",

".sticker":
"STICKER command recognised. No sticker is downloaded.",

".gif":
"GIF command recognised. No GIF is downloaded.",

".video":
"VIDEO command recognised. A supported media service is required.",

".audio":
"AUDIO command recognised. No audio is downloaded.",

".song":
"SONG command recognised. Use authorised music services.",

".document":
"DOCUMENT command recognised. No document is downloaded.",

".online":
"ONLINE MEMBERS\nWhatsApp does not provide ordinary bots with a reliable live online-member list. This demo cannot identify who is online.",

".inactive":
"INACTIVE MEMBERS\nA real bot can track participation from messages it is allowed to receive. No activity records are stored in this demo.",

".silentmembers":
"SILENT MEMBERS\nThis feature would identify members who have not sent messages since the bot began tracking. No real member data is available here.",

".lastseen":
"LAST SEEN\nPrivate last-seen information cannot be retrieved by this demo or by bypassing WhatsApp privacy settings.",

".members":
"MEMBERS command recognised. A real group connection is required to display the member list.",

".totalmembers":
"TOTAL MEMBERS command recognised. No real group is connected.",

".groupmembers":
"Group member information is unavailable in this demo.",

".groupadmins":
"Group admin information is unavailable in this demo.",

".admins":
"Admin list is unavailable without a real group connection.",

".groupinfo":
"Group information is unavailable without a real group connection.",

".otpguard":
"🔐 OTP GUARD\nNever share your WhatsApp verification code or OTP with anyone.",

".scamshield":
"🛡️ SCAM SHIELD\nBe careful with suspicious links, fake prizes and requests for money.",

".scamcheck":
"SCAM CHECK\nCheck unexpected messages carefully before opening links or sending money.",

".blocklist":
"No blocklist is connected.",

".points":
"No member points are stored.",

".reportwa":
"Use WhatsApp's official in-app report option for genuine reports.",

".flaguser":
"Flagging is demo-only. Do not falsely report or target people.",

".safestatus":
"🛡️ SAFETY STATUS: DEMO ACTIVE.",

".joke":
"Why did the computer go to the doctor? It had a virus! 😂",

".quote":
"Stay focused, keep learning and let your actions speak.",

".fact":
"FACT: The first computer mouse was made of wood.",

".truth":
"TRUTH: Trust is built through honesty and consistency.",

".dare":
"DARE: Learn one new thing today!",

".compliment":
"Keep learning and building. Your ideas can go a long way!",

".riddle":
"What has keys but cannot open locks?\nAnswer: A piano!",

".ai":
"AI feature recognised. A real AI service has not been connected.",

".ask":
"Ask feature recognised. An AI service is required for real answers.",

".translate":
"Translation feature recognised. A translation service is required.",

".define":
"Dictionary feature recognised. A dictionary service is required.",

".summarize":
"Summary feature recognised. A text-processing service is required.",

".math":
"Math feature recognised. A calculation service is not connected.",

".weather":
"Weather feature recognised. A weather service is not connected.",

".report":
"Report command recognised. Use official WhatsApp reporting for genuine reports.",

".unban":
"Unban command recognised. No account or member was changed.",

".clearwarns":
"Warning-clear command recognised. No real warning records exist.",

".modlogs":
"No moderation logs are stored.",

".filter":
"Filter command recognised. Demo only.",

".unfilter":
"Unfilter command recognised. Demo only.",

".blacklist":
"Blacklist command recognised. Demo only.",

".whitelist":
"Whitelist command recognised. Demo only.",

".rules":
"No group rules have been configured.",

".setrules":
"Rules-setting command recognised. Demo only.",

".welcome":
"Welcome feature recognised. Demo only.",

".goodbye":
"Goodbye feature recognised. Demo only.",

".antilink":
"Anti-link command recognised. Real group monitoring is not connected.",

".antispam":
"Anti-spam command recognised. Demo only.",

".antiflood":
"Anti-flood command recognised. Demo only.",

".antibot":
"Anti-bot command recognised. Demo only.",

".antitag":
"Anti-tag command recognised. Demo only.",

".antibadword":
"Bad-word protection recognised. Demo only.",

".close":
"Close-group command recognised. No group settings were changed.",

".open":
"Open-group command recognised. No group settings were changed.",

".kick":
"Kick command recognised. No member was removed. A real group connection and admin permissions are required.",

".add":
"Add command recognised. No member was added.",

".promote":
"Promote command recognised. No admin role was changed.",

".demote":
"Demote command recognised. No admin role was changed.",

".warn":
"Warning command recognised. No real warning was recorded.",

".warnings":
"No warning records are stored.",

".resetwarn":
"Warning reset recognised. No real warning records were changed.",

".unwarn":
"Unwarn command recognised. Demo only.",

".kickall":
"Mass-removal is disabled. No group members were removed.",

".gstatus":
"GROUP STATUS command recognised. Posting to WhatsApp Status is not available in this demo.",

".gvideo":
"Group video command recognised. No group media was changed.",

".gsticker":
"Group sticker command recognised. No group media was changed.",

".pin":
"Pin command recognised. No message was pinned.",

".unpin":
"Unpin command recognised. No message was unpinned.",

".link":
"No real group invitation link is available.",

".grouplink":
"No real group invitation link is available.",

".unlink":
"Unlink command recognised. No real group link was changed.",

".revoke":
"Revoke command recognised. No invitation link was changed.",

".setgname":
"Group-name command recognised. Demo only.",

".setgdesc":
"Group-description command recognised. Demo only.",

".setgpp":
"Group-picture command recognised. Demo only.",

".setwelcome":
"Welcome-message setting recognised. Demo only.",

".setgoodbye":
"Goodbye-message setting recognised. Demo only.",

".mute":
"Mute command recognised. No member was muted.",

".unmute":
"Unmute command recognised. No member was changed.",

".delete":
"Delete command recognised. No WhatsApp message was deleted.",

".poll":
"Poll command recognised. Demo only.",

".vote":
"Vote command recognised. Demo only.",

".tagall":
"Tag-all command recognised. No members were tagged.",

".hidetag":
"Hide-tag command recognised. Demo only.",

".tagadmin":
"Admin-tag command recognised. Demo only.",

".tagadmins":
"Admin-tag command recognised. Demo only.",

".tagmembers":
"Member-tag command recognised. Demo only.",

".disappear":
"Disappearing-message setting recognised. Demo only.",

".closetime":
"Closing-time command recognised. Demo only.",

".opentime":
"Opening-time command recognised. Demo only.",

".afk":
"AFK command recognised. Demo only.",

".top":
"No activity rankings are stored.",

".leave":
"Leave command recognised. The browser demo remains open.",

".setprefix":
"Prefix setting recognised. The demo prefix remains a full stop.",

".setbotname":
"Bot-name setting recognised. The demo name remains NLE CHOPPA.",

".restart":
"Restart command recognised. Refresh the browser page to restart the demo."

};

function addMessage(message, type) {
  const chat = document.getElementById("chat");
  const item = document.createElement("div");

  item.className = "msg " + type;
  item.textContent = message;

  chat.appendChild(item);
  chat.scrollTop = chat.scrollHeight;
}

function showMenu() {
  let output = "🔥 NLE CHOPPA — VERSION 2.0 🔥\n";

  for (const [name, commands] of Object.entries(menus)) {
    output += "\n\n╭━━〔 " + name + " 〕━━⬣\n";

    commands.forEach(command => {
      output += "┃ ✦ " + command + "\n";
    });

    output += "╰━━━━━━━━━━━━⬣";
  }

  output += "\n\nPREFIX: .\nExample: .ping";
  return output;
}

function respond(fullText) {

  const parts = fullText.trim().split(/\s+/);
  const command = parts[0].toLowerCase();
  const argument = parts.slice(1).join(" ");

  if (command === ".menu" ||
      command === ".allmenu") {
    return showMenu();
  }

  if (command === ".commands") {
    return "AVAILABLE COMMANDS:\n\n" +
      allCommands.join("  ");
  }

  if (command === ".help") {
    return "HELP CENTRE\n\n.menu — Show all menus\n.pair — Pairing information\n.ping — Test the bot\n.download — Download menu\n.about — Bot information";
  }

  if (disabledCommands.includes(command)) {
    return "🔒 THIS ACTION IS DISABLED IN THE DEMO.\nNo members were removed or accounts affected.";
  }

  if (command === ".kick" && argument) {
    return "KICK REQUEST RECEIVED FOR: " + argument +
      "\nNo member was removed. Real WhatsApp group permissions and a connection are required.";
  }

  if (command === ".warn" && argument) {
    return "WARNING REQUEST RECEIVED FOR: " + argument +
      "\nThis is a demonstration. No real warning was issued.";
  }

  if (command === ".fb" ||
      command === ".facebook" ||
      command === ".youtube" ||
      command === ".tiktok" ||
      command === ".instagram") {

    if (!argument) {
      return "Please provide a link after the command.\nExample: " +
        command + " https://example.com";
    }

    return "LINK RECEIVED:\n" + argument +
      "\n\nThis demo does not download media. Use authorised download options and content you have permission to use.";
  }

  if (responses[command]) {
    return responses[command];
  }

  if (allCommands.includes(command)) {
    return command +
      " recognised.\nThis feature is in demo mode and is not connected to WhatsApp.";
  }

  return "❌ UNKNOWN COMMAND.\nType .menu to see all available commands.";
}

function sendCommand() {
  const input = document.getElementById("command");
  const fullText = input.value.trim();

  if (!fullText) return;

  addMessage(fullText, "user");
  addMessage(respond(fullText), "bot");

  input.value = "";
  input.focus();
}

function quick(command) {
  document.getElementById("command").value = command;
  sendCommand();
}

document.getElementById("command")
.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    sendCommand();
  }
});

</script>
</body>
</html>
