// FF Name Style API — free stylish name generator for Free Fire & gaming
// Deploy on Cloudflare Workers (free). No API key needed.
//
// Endpoints:
// GET / -> API info
// GET /api/name?name=SAEID -> all styles for a name
// GET /api/name?name=SAEID&style=gothic
// GET /api/styles -> list of style names
// GET /api/random?name=SAEID -> one random style
// GET /api/bio -> random Free Fire bio code

const MAPS = {
gothic: "𝔄𝔅ℭ𝔇𝔈𝔉𝔊ℌℑ𝔍𝔎𝔏𝔐𝔑𝔒𝔓𝔔ℜ𝔖𝔗𝔘𝔙𝔚𝔛𝔜ℨ𝔞𝔟𝔠𝔡𝔢𝔣𝔤𝔥𝔦𝔧𝔨𝔩𝔪𝔫𝔬𝔭𝔮𝔯𝔰𝔱𝔲𝔳𝔴𝔵𝔶𝔷",
bold: "𝐀𝐁𝐂𝐃𝐄𝐅𝐆𝐇𝐈𝐉𝐊𝐋𝐌𝐍𝐎𝐏𝐐𝐑𝐒𝐓𝐔𝐕𝐖𝐗𝐘𝐙𝐚𝐛𝐜𝐝𝐞𝐟𝐠𝐡𝐢𝐣𝐤𝐥𝐦𝐧𝐨𝐩𝐪𝐫𝐬𝐭𝐮𝐯𝐰𝐱𝐲𝐳",
script: "𝒜ℬ𝒞𝒟ℰℱ𝒢ℋℐ𝒥𝒦ℒℳ𝒩𝒪𝒫𝒬ℛ𝒮𝒯𝒰𝒱𝒲𝒳𝒴𝒵𝒶𝒷𝒸𝒹ℯ𝒻ℊ𝒽𝒾𝒿𝓀𝓁𝓂𝓃ℴ𝓅𝓆𝓇𝓈𝓉𝓊𝓋𝓌𝓍𝓎𝓏",
double: "𝔸𝔹ℂ𝔻𝔼𝔽𝔾ℍ𝕀𝕁𝕂𝕃𝕄ℕ𝕆ℙℚℝ𝕊𝕋𝕌𝕍𝕎𝕏𝕐ℤ𝕒𝕓𝕔𝕕𝕖𝕗𝕘𝕙𝕚𝕛𝕜𝕝𝕞𝕟𝕠𝕡𝕢𝕣𝕤𝕥𝕦𝕧𝕨𝕩𝕪𝕫",
mono: "𝙰𝙱𝙲𝙳𝙴𝙵𝙶𝙷𝙸𝙹𝙺𝙻𝙼𝙽𝙾𝙿𝚀𝚁𝚂𝚃𝚄𝚅𝚆𝚇𝚈𝚉𝚊𝚋𝚌𝚍𝚎𝚏𝚐𝚑𝚒𝚓𝚔𝚕𝚖𝚗𝚘𝚙𝚚𝚛𝚜𝚝𝚞𝚟𝚠𝚡𝚢𝚣",
sans: "𝖠𝖡𝖢𝖣𝖤𝖥𝖦𝖧𝖨𝖩𝖪𝖫𝖬𝖭𝖮𝖯𝖰𝖱𝖲𝖳𝖴𝖵𝖶𝖷𝖸𝖹𝖺𝖻𝖼𝖽𝖾𝖿𝗀𝗁𝗂𝗃𝗄𝗅𝗆𝗇𝗈𝗉𝗊𝗋𝗌𝗍𝗎𝗏𝗐𝗑𝗒𝗓",
smallcaps: "ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀsᴛᴜᴠᴡxʏᴢᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀsᴛᴜᴠᴡxʏᴢ",
circled: "ⒶⒷⒸⒹⒺⒻⒼⒽⒾⒿⓀⓁⓂⓃⓄⓅⓆⓇⓈⓉⓊⓋⓌⓍⓎⓏⓐⓑⓒⓓⓔⓕⓖⓗⓘⓙⓚⓛⓜⓝⓞⓟⓠⓡⓢⓣⓤⓥⓦⓧⓨⓩ",
fullwidth: "ＡＢＣＤＥＦＧＨＩＪＫＬＭＮＯＰＱＲＳＴＵＶＷＸＹＺａｂｃｄｅｆｇｈｉｊｋｌｍｎｏｐｑｒｓｔｕｖｗｘｙｚ",
upside: "∀ᙠƆᗡƎℲ⅁HIᒋʞ˥WNOԀΌᴚS⊥∩ΛMXʎZɐqɔpǝɟƃɥᴉɾʞlɯuodbɹsʇnʌʍxʎz",
};
const ALPHA = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

function convert(name, map) {
const chars = [...map];
return [...name].map((c) => {
const i = ALPHA.indexOf(c);
return i >= 0? chars[i]: c;
}).join("");
}

const FRAMES = [
(n) => `꧁༺${n}༻꧂`,
(n) => `★彡${n}彡★`,
(n) => `『${n}』`,
(n) => `⚡${n}⚡`,
(n) => `☠${n}☠`,
(n) => `乂${n}乂`,
(n) => `亗${n}亗`,
(n) => `✿${n}✿`,
(n) => `♛${n}♛`,
(n) => `×͜×${n}×͜×`,
(n) => `✧${n}✧`,
(n) => `◥${n}◤`,
];

const BIOS = [
"[FF0000]I AM [00FF00]LEGEND",
"[00FFFF]HEADSHOT [FF00FF]MACHINE",
"[FFFF00]NO LOVE [FF0000]ONLY BOOYAH",
"[FFA500]SILENT [FFFFFF]KILLER",
"[00FF7F]BORN TO [FF1493]WIN",
"[1E90FF]KING OF [FFD700]BERMUDA",
"[FF4500]DON'T TEST [FFFFFF]MY AIM",
"[ADFF2F]PRO PLAYER [FF00FF]BD",
];

function allStyles(name) {
const out = {};
for (const [style, map] of Object.entries(MAPS)) out[style] = convert(name, map);
FRAMES.forEach((f, i) => (out["frame" + (i + 1)] = f(name)));
out.gothicFrame = FRAMES[0](convert(name, MAPS.gothic));
out.boldFrame = FRAMES[1](convert(name, MAPS.bold));
return out;
}


// UID -> nickname check via Garena Shop2Game (same method top-up sites use).
// NOTE: Garena may block datacenter IPs with a captcha. If that happens,
// paste a fresh Shop2Game cookie below (from your browser) and redeploy.
const SHOP2GAME_COOKIE = ""; // <-- paste cookie here if check stops working

async function checkUid(uid) {
  const res = await fetch("https://shop2game.com/api/auth/player_id_login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "User-Agent": "Mozilla/5.0 (Linux; Android 15) AppleWebKit/537.36 Chrome/130 Mobile Safari/537.36",
      "Origin": "https://shop2game.com",
      "Referer": "https://shop2game.com/app/100067/idlogin",
      ...(SHOP2GAME_COOKIE ? { "Cookie": SHOP2GAME_COOKIE } : {}),
    },
    body: JSON.stringify({ app_id: 100067, login_id: uid }),
  });
  const data = await res.json().catch(() => null);
  if (!data) return { uid, error: "no response from Garena" };
  if (data.url) return { uid, error: "captcha blocked by Garena - cookie needed", captcha: true };
  if (data.nickname) return { uid, nickname: data.nickname, region: data.region || null, valid: true };
  return { uid, valid: false, error: data.msg || "UID not found" };
}

function json(data, status = 200) {
return new Response(JSON.stringify(data, null, 2), {
status,
headers: {
"Content-Type": "application/json; charset=utf-8",
"Access-Control-Allow-Origin": "*",
},
});
}

export default {
async fetch(request) {
const url = new URL(request.url);
const path = url.pathname;
const name = (url.searchParams.get("name") || "").trim().slice(0, 30);

if (path === "/" || path === "") {
return json({
api: "FF Name Style API",
version: "1.0.0",
endpoints: {
"/api/name?name=SAEID": "all styles for a name",
"/api/name?name=SAEID&style=gothic": "one style",
"/api/styles": "list of styles",
"/api/random?name=SAEID": "one random style",
"/api/bio": "random Free Fire bio code",
          "/api/check?uid=2519760429": "Free Fire UID -> nickname check",
},
website: "https://freefirebio.pages.dev",
});
}
if (path === "/api/styles") {
return json({ styles: Object.keys(allStyles("A"))});
}
if (path === "/api/bio") {
return json({ bio: BIOS[Math.floor(Math.random() * BIOS.length)]});
}
if (path === "/api/check") {
      const uid = (url.searchParams.get("uid") || "").trim();
      if (!/^\d{5,15}$/.test(uid)) return json({ error: "valid uid required, e.g. /api/check?uid=2519760429" }, 400);
      return json(await checkUid(uid));
    }
    if (path === "/api/name" || path === "/api/random") {
if (!name) return json({ error: "name parameter is required, e.g. /api/name?name=SAEID"}, 400);
const styles = allStyles(name);
if (path === "/api/random") {
const keys = Object.keys(styles);
const key = keys[Math.floor(Math.random() * keys.length)];
return json({ name, style: key, result: styles[key]});
}
const style = url.searchParams.get("style");
if (style) {
if (!styles[style]) return json({ error: "unknown style", styles: Object.keys(styles)}, 404);
return json({ name, style, result: styles[style]});
}
return json({ name, count: Object.keys(styles).length, styles});
}
return json({ error: "not found"}, 404);
},
};
