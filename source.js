// --- 41 Expanded Roles Data ---
const allRoles = [
  // Wolf Team
  {
    id: "wolf",
    name: { th: "หมาป่า", en: "Werewolf" },
    icon: "🐺",
    team: "wolf",
    color: "text-red-500",
    desc: {
      th: "เลือกฆ่าชาวบ้าน 1 คนในตอนกลางคืน",
      en: "Eat one villager each night.",
    },
    img: "img/Roles/Werewolf.png",
  },
  {
    id: "alpha_wolf",
    name: { th: "จ่าฝูงหมาป่า", en: "Alpha Wolf" },
    icon: "🐺👑",
    team: "wolf",
    color: "text-red-600",
    desc: {
      th: "ในคืนหลังจากที่มีหมาป่าถูกกำจัด สามารถเลือกเปลี่ยนผู้เล่นฝ่ายชาวบ้านให้เป็นหมาป่าแทนการกำจัดปกติ (1 ครั้งต่อเกม)",
      en: "On a night after a Werewolf has been eliminated, you can choose to turn a Villager into a Werewolf instead of a normal elimination (Once per game)",
    },
    img: "img/Roles/AlphaWolf.png",
  },
  {
    id: "wolf_cub",
    name: { th: "ลูกหมาป่า", en: "Wolf Cub" },
    icon: "🐾",
    team: "wolf",
    color: "text-red-400",
    desc: {
      th: "ถ้าตาย หมาป่าจะฆ่าได้ 2 คนในคืนถัดไป",
      en: "If killed, werewolves kill twice next night.",
    },
    img: "img/Roles/WolfCub.png",
  },
  {
    id: "evil_witch",
    name: { th: "แม่มดมืด", en: "Evil Witch" },
    icon: "🔮🌑",
    team: "wolf",
    color: "text-red-500",
    desc: {
      th: "ช่วยหมาป่าหาตัว Seer โดยการสแกนบทบาท",
      en: "Searches for the Seer for the werewolves.",
    },
    img: "img/Roles/WitchEvil.png",
  },
  {
    id: "lone_wolf",
    name: { th: "หมาป่าโดดเดี่ยว", en: "Lone Wolf" },
    icon: "🐺🥀",
    team: "wolf",
    color: "text-red-700",
    desc: {
      th: "ชนะเมื่อหมาป่าทุกคนตายหมดและเหลือเขาคนเดียว",
      en: "Wins if other wolves die and he is last standing.",
    },
    img: "img/Roles/LoneWolf.png",
  },
  
  // Villager Team
  {
    id: "seer",
    name: { th: "ผู้พยากรณ์", en: "Seer" },
    icon: "🔮",
    team: "villager",
    color: "text-blue-400",
    desc: {
      th: "ตรวจสอบว่าเป็นหมาป่าหรือไม่ 1 คนต่อคืน",
      en: "Check one player for werewolf status each night.",
    },
    img: "img/Roles/Seer.png",
  },
  {
    id: "apprentice_seer",
    name: { th: "เด็กฝึกงานพยากรณ์", en: "Apprentice Seer" },
    icon: "📖",
    team: "villager",
    color: "text-sky-300",
    desc: {
      th: "ถ้า Seer ตาย จะกลายเป็น Seer แทน",
      en: "Becomes Seer if the original Seer dies.",
    },
    img: "img/Roles/ApprenticeSeer.png",
  },
  {
    id: "aura_seer",
    name: { th: "ผู้พยากรณ์ลึกลับ", en: "Aura Seer" },
    icon: "📖",
    team: "villager",
    color: "text-sky-300",
    desc: {
      th: "ในแต่ละคืนเลือกชี้ผู้เล่นหนึ่งคนเพื่อตรวจสอบว่าเป็นบทบาทใด",
      en: "Each night, point to one player to check their specific role.",
    },
    img: "img/Roles/AuraSeer.png",
  },
  {
    id: "mystic_seer",
    name: { th: "ผู้พยากรณ์", en: "Mystic Seer" },
    icon: "📖",
    team: "villager",
    color: "text-sky-300",
    desc: {
      th: "ในแต่ละคืน ตรวจสอบผู้เล่นหนึ่งคนว่าเป็นตัวละครพิเศษหรือไม่ (ไม่ใช่หมาป่าหรือชาวบ้านธรรมดา)",
      en: "Each night, check one player to see if they have a special role (not a normal Werewolf or Villager).",
    },
    img: "img/Roles/MysticSeer.png",
  },
  {
    id: "minereader",
    name: { th: "ผู้อ่านใจ", en: "Mine Reader" },
    icon: "📖",
    team: "villager",
    color: "text-sky-300",
    desc: {
      th: "ในแต่ละคืนสามารถชี้ไปที่ผู้เล่นสองคนเพื่อตรวจสอบว่าสองคนนั้นอยู่ฝ่ายเดียวกันหรือไม่",
      en: "Each night, point to two players to see if they are on the same team.",
    },
    img: "img/Roles/MineReader.png",
  },
  {
    id: "witch",
    name: { th: "แม่มด", en: "Witch" },
    icon: "🧙‍♀️",
    team: "villager",
    color: "text-purple-400",
    desc: {
      th: "มียาชุบชีวิตและยาพิษอย่างละ 1 ขวด",
      en: "Has one healing potion and one poison potion.",
    },
    img: "img/Roles/witchGood.png",
  },
  {
    id: "old_hag",
    name: { th: "แม่มดเถ้า", en: "Old Hag" },
    icon: "🧙‍♀️",
    team: "villager",
    color: "text-purple-400",
    desc: {
      th: "ในแต่ละคืน เลือกสาปแช่งผู้เล่นหนึ่งคนให้ออกจากหมู่บ้านไปชั่วคราวเป็นเวลาหนึ่งวัน",
      en: "Each night, choose one player to be temporarily banished from the village for one day.",
    },
    img: "img/Roles/OldHag.png",
  },
  {
    id: "hunter",
    name: { th: "นายพราน", en: "Hunter" },
    icon: "🏹",
    team: "villager",
    color: "text-orange-400",
    desc: {
      th: "ถ้าตาย สามารถยิงคนอื่นตายตามได้ 1 คน",
      en: "If killed, takes someone down with them.",
    },
    img: "img/Roles/Hunter.png",
  },
  {
    id: "huntress",
    name: { th: "พรานหญิง", en: "Huntress" },
    icon: "🏹",
    team: "villager",
    color: "text-orange-400",
    desc: {
      th: "สามารถกำจัดผู้เล่นได้หนึ่งคนในช่วงกลางคืน ใช้ได้ครั้งเดียวในเกม",
      en: "You can eliminate one player during the night. Can be used once per game.",
    },
    img: "img/Roles/Huntress.png",
  },
  {
    id: "cupid",
    name: { th: "กามเทพ", en: "Cupid" },
    icon: "💘",
    team: "villager",
    color: "text-pink-400",
    desc: {
      th: "เลือกคู่รัก 2 คนให้ผูกชะตาร่วมกัน",
      en: "Links two players as lovers.",
    },
    img: "img/Roles/Cupid.png",
  },
  {
    id: "bodyguard",
    name: { th: "บอดี้การ์ด", en: "Bodyguard" },
    icon: "🛡️",
    team: "villager",
    color: "text-blue-500",
    desc: {
      th: "ป้องกันคนเดิมซ้ำสองคืนไม่ได้",
      en: "Protects a player, but not the same one twice.",
    },
    img: "img/Roles/Bodyguard.png",
  },
  {
    id: "bomber",
    name: { th: "โบมเบอร์", en: "The Bomber" },
    icon: "💣",
    team: "villager",
    color: "text-blue-500",
    desc: {
      th: "หากคุณถูกกำจัด ผู้เล่นที่อยู่ติดกับคุณทั้งซ้ายและขวาจะถูกกำจัดไปด้วย",
      en: "If you are eliminated, the players directly to your left and right will also be eliminated.",
    },
    img: "img/Roles/Bodyguard.png",
  },
  {
    id: "mayor",
    name: { th: "นายก", en: "Mayor" },
    icon: "🗳️",
    team: "villager",
    color: "text-yellow-400",
    desc: { th: "เสียงโหวตมีค่าเป็น 2 คะแนน", en: "Their vote counts as two." },
    img: "img/Roles/Mayor.png",
  },
  {
    id: "prince",
    name: { th: "เจ้าชาย", en: "Prince" },
    icon: "👑",
    team: "villager",
    color: "text-cyan-400",
    desc: {
      th: "ถ้าถูกโหวตออก จะไม่ตายในครั้งแรก",
      en: "Cannot be lynched by voting.",
    },
    img: "img/Roles/Prince.png",
  },
  {
    id: "lycan",
    name: { th: "ไลแคน", en: "Lycan" },
    icon: "🌓",
    team: "villager",
    color: "text-slate-400",
    desc: {
      th: "ชาวบ้านที่ Seer จะเห็นเป็นหมาป่า",
      en: "Villager, but Seer sees them as a werewolf.",
    },
    img: "img/Roles/Lycan.png",
  },
  {
    id: "mason",
    name: { th: "สมาคมลับ", en: "Mason" },
    icon: "🧱",
    team: "villager",
    color: "text-amber-600",
    desc: {
      th: "จะรู้ว่าใครเป็น Mason เหมือนกันตั้งแต่เริ่ม",
      en: "Masons know each other at the start.",
    },
    img: "img/Roles/Mason.png",
  },
  {
    id: "Revealer",
    name: { th: "ผู้เปิดโปง", en: "The Revealer" },
    icon: "👴",
    team: "villager",
    color: "text-gray-400",
    desc: {
      th: "ในแต่ละคืนสามารถเลือกชี้ผู้เล่นหนึ่งคน หากผู้เล่นนั้นเป็นมนุษย์หมาป่า ผู้เล่นนั้นจะถูกกำจัดทันที แต่ถ้าไม่ใช่ คุณจะถูกกำจัดแทน",
      en: "Each night, you can point to one player. If they are a Werewolf, they are eliminated immediately. If not, you are eliminated instead.",
    },
    img: "img/Roles/Revealer.png",
  },
  {
    id: "toughguy",
    name: { th: "คนอึด", en: "Tough Guy" },
    icon: "💪",
    team: "villager",
    color: "text-stone-400",
    desc: {
      th: "ถ้าโดนหมาป่ากัด จะไปตายในคืนถัดไป",
      en: "Dies one night later after being attacked.",
    },
    img: "img/Roles/criminal.png",
  },
  {
    id: "pacifist",
    name: { th: "ผู้รักสันติ", en: "Pacifist" },
    icon: "💪",
    team: "villager",
    color: "text-stone-400",
    desc: {
      th: "คุณต้องโหวตให้ผู้เล่นรอดเสมอ",
      en: "You must always vote for players to survive.",
    },
    img: "img/Roles/Pacifist.png",
  },
  {
    id: "priest",
    name: { th: "นักบวช", en: "Priest" },
    icon: "⛪",
    team: "villager",
    color: "text-blue-100",
    desc: {
      th: "สาดน้ำมนต์ใส่หมาป่าจะตาย ถ้าใส่คนบวชจะตายเอง",
      en: "Holy water kills wolf, or Priest if human.",
    },
    img: "img/Roles/Priest.png",
  },
  {
    id: "drunk",
    name: { th: "คนเมา", en: "Drunk" },
    icon: "🍺",
    team: "villager",
    color: "text-yellow-600",
    desc: {
      th: "คืนที่ 3 ถึงจะได้รู้บทบาทจริงของตัวเอง",
      en: "Only learns their true role on night 3.",
    },
    img: "img/Roles/Drunk.png",
  },
  {
    id: "troublemaker",
    name: { th: "จอมป่วน", en: "Troublemaker" },
    icon: "💥",
    team: "villager",
    color: "text-red-300",
    desc: {
      th: "สลับการ์ดผู้เล่น 2 คนในตอนกลางคืน",
      en: "Swaps two players roles at night.",
    },
    img: "img/Roles/Troublemaker.png",
  },
  {
    id: "ghost",
    name: { th: "วิญญาณ", en: "Ghost" },
    icon: "👻",
    team: "villager",
    color: "text-blue-200",
    desc: {
      th: "ตายคืนแรก แต่ส่งใบ้ได้วันละ 1 ตัวอักษร",
      en: "Dies first night, sends 1-letter clues.",
    },
    img: "img/Roles/Ghost.png",
  },
  {
    id: "village_idiot",
    name: { th: "คนโง่", en: "Village Idiot" },
    icon: "🤡",
    team: "villager",
    color: "text-lime-400",
    desc: {
      th: "โหวตไม่ได้ แต่จะไม่โดนแขวนคอ",
      en: "Cannot vote, but cannot be lynched.",
    },
    img: "img/Roles/Idiot.png",
  },
  {
    id: "pi",
    name: { th: "นักสืบ", en: "P.I." },
    icon: "🕵️",
    team: "villager",
    color: "text-amber-800",
    desc: {
      th: "ในตอนกลางคืน ให้เลือกชี้ไปที่ผู้เล่นหนึ่งคนเพื่อตรวจดูว่า ผู้เล่นนั้นและผู้เล่นทางซ้ายและขวาของผู้เล่นนั้น มีมนุษย์หมาป่าปะปนอยู่หรือไม่ ทำได้หนึ่งครั้งต่อเกม",
      en: "Once per game during the night, point to one player to check if that player, or the players to their left or right, are Werewolves.",
    },
    img: "img/Roles/PI.png",
  },
  {
    id: "spellcaster",
    name: { th: "นักอาคม", en: "Spellcaster" },
    icon: "🪄",
    team: "villager",
    color: "text-pink-600",
    desc: {
      th: "ใบ้ผู้เล่น 1 คน ห้ามพูดในวันถัดไป",
      en: "Silences one player for the next day.",
    },
    img: "img/Roles/Spellcaster.png",
  },
  {
    id: "cursed",
    name: { th: "ผู้ถูกสาป", en: "Cursed" },
    icon: "🖤",
    team: "villager",
    color: "text-gray-500",
    desc: {
      th: "ถ้าโดนหมาป่ากัด จะกลายเป็นหมาป่า",
      en: "Becomes wolf if attacked by them.",
    },
    img: "img/Roles/Cursed.png",
  },
  {
    id: "diseased",
    name: { th: "ผู้เป็นโรค", en: "Diseased" },
    icon: "🩺",
    team: "villager",
    color: "text-gray-500",
    desc: {
      th: "หากคุณถูกมนุษย์หมาป่ากำจัด มนุษย์หมาป่าจะไม่ได้เลือกกำจัดผู้เล่นในคืนถัดไป",
      en: "If you are eliminated by Werewolves, the Werewolves do not get to eliminate anyone the following night.",
    },
    img: "img/Roles/Diseased.png",
  },
  {
    id: "villager_base",
    name: { th: "ชาวบ้านธรรมดา", en: "Villager" },
    icon: "👤",
    team: "villager",
    color: "text-slate-300",
    desc: {
      th: "ชาวบ้านที่ไม่มีพลังพิเศษ",
      en: "A simple villager without powers.",
    },
    img: "img/Roles/Villager.png",
  },

  // Neutral / Third Party
  {
    id: "tanner",
    name: { th: "คนฟอกหนัง", en: "Tanner" },
    icon: "👞",
    team: "neutral",
    color: "text-orange-600",
    desc: {
      th: "อยากตาย ถ้าถูกแขวนคอจะชนะเดี่ยว",
      en: "Wants to be lynched to win alone.",
    },
    img: "img/Roles/Tanner.png",
  },
  {
    id: "vampire",
    name: { th: "แวมไพร์", en: "Vampire" },
    icon: "🧛",
    team: "neutral",
    color: "text-purple-600",
    desc: {
      th: "ฆ่าใครก็ได้ต่อคืน ถ้าฆ่าหมาป่าหมาป่าจะไม่ตาย",
      en: "Kills independently from the wolves.",
    },
    img: "img/Roles/Vampire.png",
  },
  {
    id: "minion",
    name: { th: "สมุน", en: "Minion" },
    icon: "👤",
    team: "neutral",
    color: "text-zinc-500",
    desc: {
      th: "คุณจะรู้ว่าใครเป็นมนุษย์หมาป่าบ้าง แต่ไม่ได้ตื่นในเวลากลางคืน",
      en: "You know who the Werewolves are, but you do not wake up during the night.",
    },
    img: "img/Roles/Minion.png",
  },
  {
    id: "cult_leader",
    name: { th: "เจ้าลัทธิ", en: "Cult Leader" },
    icon: "🕯️",
    team: "neutral",
    color: "text-indigo-600",
    desc: {
      th: "ดึงคนเข้าลัทธิทุกคืน ถ้าทุกคนในเกมอยู่ลัทธิจะชนะ",
      en: "Recruits members to win.",
    },
    img: "img/Roles/CultLeader.png",
  },
  {
    id: "hoodlum",
    name: { th: "อันธพาล", en: "Hoodlum" },
    icon: "🤜",
    team: "neutral",
    color: "text-red-900",
    desc: {
      th: "เลือกเป้าหมาย 2 คน ถ้าทั้งคู่ตายจะชนะ",
      en: "Wins if 2 chosen targets die.",
    },
    img: "img/Roles/Hoodlum.png",
  },
  {
    id: "doppelganger",
    name: { th: "ดอปเปลแกงเกอร์", en: "Doppelganger" },
    icon: "👥",
    team: "neutral",
    color: "text-teal-400",
    desc: {
      th: "ก๊อปปี้บทบาทคนแรกที่ตาย",
      en: "Copies the first player to die.",
    },
    img: "img/Roles/Dopperganger.png",
  },
];

let lang = "th";
let players = [];
let isNight = true;
let dayCount = 1;
let selectedId = null;

const teamLabel = {
  wolf: { th: "ทีมหมาป่า", en: "Wolf Team" },
  villager: { th: "ทีมชาวบ้าน", en: "Villager Team" },
  neutral: { th: "ทีมเป็นกลาง", en: "Neutral" },
};

const i18n = {
  th: {
    s1_title: "1. รายชื่อผู้เล่น",
    s2_title: "2. เลือกบทบาท",
    s3_title: "แจ้งบทบาทแก่ผู้เล่น",
    nav_game: "เกม",
    nav_wiki: "คัมภีร์",
    btn_confirm: "ยืนยัน",
    btn_back: "กลับ",
    btn_generate: "สุ่มบทบาท",
    btn_start: "เริ่มเกม",
    btn_end: "จบเกม",
    game_over: "เกมจบ",
    btn_new: "เกมใหม่",
    btn_close: "ปิด",
    act_kill: "ฆ่า",
    act_save: "ช่วย",
    act_check: "ตรวจ",
    act_curse: "สาป",
    act_kickoff: "ไล่ออก",
    act_protect: "ป้องกัน",
    act_match: "จับคู่",
    act_copy: "ก๊อปปี้",
    night: "กลางคืน",
    day: "กลางวัน",
    wolf_win: "ทีมหมาป่าชนะ!",
    villager_win: "ทีมชาวบ้านชนะ!",
    neutral_win: "ผู้เล่นเป็นกลางชนะ!",
    stats_alive: "ผู้รอดชีวิต",
    stats_dead: "ผู้เสียชีวิต",
    placeholder_players: "ใส่ชื่อผู้เล่น บรรทัดละ 1 คน...",
    placeholder_role_search: "ค้นหาชื่อบทบาท...",
    placeholder_wiki_search: "ค้นหาความสามารถ...",
    min_players: "ต้องมีผู้เล่นอย่างน้อย 3 คน",
    too_many_roles: "บทบาทมากกว่าจำนวนคน!",
  },
  en: {
    s1_title: "1. Player List",
    s2_title: "2. Roles",
    s3_title: "Reveal Roles",
    nav_game: "GAME",
    nav_wiki: "WIKI",
    btn_confirm: "Confirm",
    btn_back: "Back",
    btn_generate: "Generate",
    btn_start: "Start Game",
    btn_end: "End Game",
    game_over: "Game Over",
    btn_new: "New Game",
    btn_close: "Close",
    act_kill: "Kill",
    act_save: "Save",
    act_check: "Check",
    act_curse: "Curse",
    act_kickoff: "Kickoff",
    act_protect: "Protect",
    act_match: "Match",
    act_copy: "Copy",
    night: "Night",
    day: "Day",
    wolf_win: "WEREWOLF WINS!",
    villager_win: "VILLAGERS WIN!",
    neutral_win: "NEUTRAL WINS!",
    stats_alive: "Survivors",
    stats_dead: "Graveyard",
    placeholder_players: "Enter player names, one per line...",
    placeholder_role_search: "Search roles...",
    placeholder_wiki_search: "Search abilities...",
    min_players: "Minimum 3 players required",
    too_many_roles: "Too many roles selected!",
  },
};

function t(key) {
  return i18n[lang] && i18n[lang][key] ? i18n[lang][key] : key;
}

function setLanguage(l) {
  lang = l;
  // translate elements with data-t
  document.querySelectorAll("[data-t]").forEach((el) => {
    const key = el.getAttribute("data-t");
    el.innerText = t(key) || el.innerText;
  });

  // translate placeholders
  document.getElementById("player-input").placeholder = t(
    "placeholder_players",
  );
  document.getElementById("role-search").placeholder = t(
    "placeholder_role_search",
  );
  document.getElementById("wiki-search").placeholder = t(
    "placeholder_wiki_search",
  );

  // translate buttons style
  document.getElementById("btn-th").className =
    `px-3 py-1 rounded-md text-[10px] font-bold ${l === "th" ? "bg-red-600 text-white shadow-md" : "text-gray-400"}`;
  document.getElementById("btn-en").className =
    `px-3 py-1 rounded-md text-[10px] font-bold ${l === "en" ? "bg-red-600 text-white shadow-md" : "text-gray-400"}`;

  // update dynamic displays
  if (players.length > 0) renderRoleSettings();
  renderWiki();
  // update day/night label
  document.getElementById("day-label").innerText =
    `${t(isNight ? "night" : "day")} ${dayCount}`;
  // update modal small action labels (in case they existed as plain text)
  document
    .querySelectorAll('[data-t^="act_"]')
    .forEach((el) => (el.innerText = t(el.getAttribute("data-t"))));
}

function switchTab(tab) {
  document
    .getElementById("tab-game-content")
    .classList.toggle("hidden", tab !== "game");
  document
    .getElementById("tab-wiki-content")
    .classList.toggle("hidden", tab !== "wiki");
  document
    .getElementById("nav-game")
    .classList.toggle("active", tab === "game");
  document
    .getElementById("nav-wiki")
    .classList.toggle("active", tab === "wiki");
}

function filterRoles() {
  const query = document.getElementById("role-search").value.toLowerCase();
  renderRoleSettings(query);
}

function renderRoleSettings(query = "") {
  const container = document.getElementById("role-settings");
  const savedQtys = {};

  allRoles.forEach((r) => {
    const el = document.getElementById(`qty-${r.id}`);
    if (el) savedQtys[r.id] = el.value;
  });

  container.innerHTML = "";
  allRoles
    .filter((r) => r.name[lang].toLowerCase().includes(query))
    .forEach((r) => {
      const val = savedQtys[r.id] || (r.id === "wolf" ? 1 : 0);
      container.innerHTML += `
                    <div class="flex items-center justify-between p-3 rounded-xl bg-black/20 border border-white/5 hover:bg-black/30 transition">
                        <div class="flex items-center gap-3 overflow-hidden">
                            <span class="w-20 h-32 text-xl">${r.img ? `<img src="${r.img}" class="w-full h-full object-cover rounded-lg">` : r.icon}</span>
                            <span class="text-xs font-bold truncate">${r.name[lang]}</span>
                        </div>
                        <div class="flex items-center bg-black/40 rounded-lg p-1">
                            <button onclick="changeQty('${r.id}', -1)" class="w-8 h-8 text-red-500 font-bold hover:bg-white/5 rounded-md">-</button>
                            <input type="number" id="qty-${r.id}" value="${val}" readonly class="w-8 bg-transparent text-center font-bold text-sm outline-none">
                            <button onclick="changeQty('${r.id}', 1)" class="w-8 h-8 text-emerald-500 font-bold hover:bg-white/5 rounded-md">+</button>
                        </div>
                    </div>
                `;
    });
  updateTotal();
}

function changeQty(id, d) {
  const el = document.getElementById(`qty-${id}`);
  el.value = Math.max(0, parseInt(el.value) + d);
  updateTotal();
}

function updateTotal() {
  let total = 0;
  allRoles.forEach((r) => {
    const input = document.getElementById(`qty-${r.id}`);
    if (input) total += parseInt(input.value) || 0;
  });
  const disp = document.getElementById("role-count-display");
  disp.innerText = total;
  disp.className = `text-xl font-bold ${total === players.length ? "text-emerald-500" : "text-red-500"}`;
}

function goToStep(step) {
  if (step === 2) {
    const names = document
      .getElementById("player-input")
      .value.split("\n")
      .map((n) => n.trim())
      .filter((n) => n);
    if (names.length < 3) return alert(t("min_players"));
    players = names.map((n, i) => ({
      id: i,
      name: n,
      role: null,
      isAlive: true,
      effects: [],
    }));
    document
      .querySelectorAll(".player-total-count")
      .forEach((el) => (el.innerText = players.length));
    renderRoleSettings();
  }
  if (step === 4) renderGameBoard();
  if (step === 5) renderSummary();

  document
    .querySelectorAll(".step-content")
    .forEach((el) => el.classList.remove("active"));
  document.getElementById(`step-${step}`).classList.add("active");
  window.scrollTo(0, 0);
}

function generateRoles() {
  let pool = [];
  allRoles.forEach((r) => {
    const q = parseInt(document.getElementById(`qty-${r.id}`).value) || 0;
    for (let i = 0; i < q; i++) pool.push(r.id);
  });

  if (pool.length > players.length) {
    return alert(t("too_many_roles"));
  }

  while (pool.length < players.length) {
    pool.push("villager_base");
  }

  pool = pool.sort(() => Math.random() - 0.5);
  players.forEach((p, i) => (p.role = pool[i]));
  renderRevealList();
  goToStep(3);
}

function renderRevealList() {
  const list = document.getElementById("reveal-list");
  list.innerHTML = "";
  players.forEach((p) => {
    const r = allRoles.find((x) => x.id === p.role);
    list.innerHTML += `
                <div class="p-3 bg-black/20 rounded-xl border-l-4 border-red-500 flex justify-between items-center animate-in slide-in-from-right duration-300" style="animation-delay: ${p.id * 50}ms">
                    <span class="font-bold text-sm">${p.name}</span>
                    <span class="${r.color} font-bold text-sm">${r.icon} ${r.name[lang]}</span>
                </div>`;
  });
}

function toggleTime() {
  isNight = !isNight;
  if (!isNight) dayCount++;
  document.body.className = isNight
    ? "theme-night min-h-screen pb-10"
    : "theme-day min-h-screen pb-10";
  document.getElementById("time-btn").innerText = isNight ? "🌙" : "☀️";
  document.getElementById("day-label").innerText =
    `${t(isNight ? "night" : "day")} ${dayCount}`;
  renderGameBoard();
}

function renderGameBoard() {
  const board = document.getElementById("game-board");
  board.innerHTML = "";
  players.forEach((p) => {
    const r = allRoles.find((x) => x.id === p.role);
    const card = document.createElement("div");
    card.className = `player-card p-4 cursor-pointer text-center relative ${p.isAlive ? "" : "dead"}`;
    card.onclick = () => openModal(p.id);

    let fx = p.effects
      .map((e) => {
        const icons = {
          killed: "🩸",
          saved: "🧪",
          checked: "👁️",
          cursed: "🔥",
          kickoff: "🦵",
          protect: "🛡️",
          match: "💑",
          copy: "📋",

        };
        return `<span class="text-xs drop-shadow-md">${icons[e]}</span>`;
      })
      .join("");

    card.innerHTML = `
                    <div class="absolute top-1 left-2 flex gap-0.5">${fx}</div>
                    <div class="text-3xl mb-2">${p.isAlive ? r.icon : "💀"}</div>
                    <h4 class="font-bold text-xs truncate">${p.name}</h4>
                    <p class="${r.color} text-[8px] font-black uppercase mt-1 opacity-80">${r.name[lang]}</p>
                `;
    board.appendChild(card);
  });
}

function openModal(id) {
  selectedId = id;
  const p = players[id];
  const r = allRoles.find((x) => x.id === p.role);
  document.getElementById("modal-player-name").innerText = p.name;
  document.getElementById("modal-role-badge").innerText = r.name[lang];
  document.getElementById("modal-role-badge").className =
    `inline-block px-3 py-1 rounded-full text-xs font-bold uppercase mt-1 ${r.color} bg-black/20`;

  const btn = document.getElementById("dead-btn");
  btn.innerText = p.isAlive
    ? lang === "th"
      ? "กำจัดผู้เล่น"
      : "Eliminate Player"
    : lang === "th"
      ? "ชุบชีวิต"
      : "Revive Player";
  btn.className = p.isAlive
    ? "w-full py-4 bg-red-600 text-white rounded-xl font-bold text-sm mb-4 uppercase tracking-widest shadow-lg"
    : "w-full py-4 bg-emerald-600 text-white rounded-xl font-bold text-sm mb-4 uppercase tracking-widest shadow-lg";

  const imgBox = document.getElementById("modal-img-container");
  if (r.img) {
    imgBox.classList.remove("hidden");
    document.getElementById("modal-role-img").src = r.img;
  } else {
    imgBox.classList.add("hidden");
  }
  document.getElementById("action-modal").style.display = "flex";
}

function closeModal() {
  document.getElementById("action-modal").style.display = "none";
}

function applyEffect(e) {
  const p = players[selectedId];
  const i = p.effects.indexOf(e);
  if (i > -1) p.effects.splice(i, 1);
  else p.effects.push(e);
  renderGameBoard();
  closeModal();
}

function toggleDead() {
  players[selectedId].isAlive = !players[selectedId].isAlive;
  renderGameBoard();
  closeModal();
}

function renderSummary() {
  const winnerText = document.getElementById("winner-text");
  const statsContainer = document.getElementById("final-stats");

  const alive = players.filter((p) => p.isAlive);
  const wolvesAlive = alive.filter(
    (p) => allRoles.find((r) => r.id === p.role).team === "wolf",
  ).length;
  const villagersAlive = alive.filter(
    (p) => allRoles.find((r) => r.id === p.role).team === "villager",
  ).length;

  let resultText = "";
  if (wolvesAlive === 0) resultText = t("villager_win");
  else if (wolvesAlive >= villagersAlive) resultText = t("wolf_win");
  else resultText = t("game_over");

  winnerText.innerText = resultText;
  statsContainer.innerHTML = `
                <h3 class="font-bold text-emerald-500 uppercase tracking-widest text-sm mb-2">${t("stats_alive")}</h3>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
                    ${players
                      .filter((p) => p.isAlive)
                      .map((p) => {
                        const r = allRoles.find((x) => x.id === p.role);
                        return `<div class="p-3 rounded-lg bg-white/5 flex justify-between"><span>${p.name}</span><span class="${r.color} font-bold">${r.icon} ${r.name[lang]}</span></div>`;
                      })
                      .join("")}
                </div>
                <h3 class="font-bold text-red-500 uppercase tracking-widest text-sm mb-2">${t("stats_dead")}</h3>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 opacity-60">
                    ${players
                      .filter((p) => !p.isAlive)
                      .map((p) => {
                        const r = allRoles.find((x) => x.id === p.role);
                        return `<div class="p-3 rounded-lg bg-black/20 flex justify-between"><span>${p.name}</span><span class="${r.color} font-bold">${r.icon} ${r.name[lang]}</span></div>`;
                      })
                      .join("")}
                </div>
            `;
}

function filterWiki() {
  renderWiki(document.getElementById("wiki-search").value.toLowerCase());
}

function renderWiki(query = "") {
  const container = document.getElementById("wiki-list");
  container.innerHTML = "";
  allRoles
    .filter(
      (r) =>
        r.name[lang].toLowerCase().includes(query) ||
        r.desc[lang].toLowerCase().includes(query),
    )
    .forEach((r) => {
      container.innerHTML += `
                    <div class="glass-panel p-4 flex gap-4 items-center border border-white/5 bg-black/10 hover:border-red-500/30 transition group">
                        <div class="w-20 h-32 rounded-xl bg-slate-800 flex-shrink-0 flex items-center justify-center text-2xl group-hover:scale-110 transition">
                            ${r.img ? `<img src="${r.img}" class="w-full h-full object-cover rounded-lg">` : r.icon}
                        </div>
                        <div class="overflow-hidden">
                            <div class="flex items-center gap-2 mb-1">
                                <h4 class="font-bold text-sm ${r.color}">${r.name[lang]}</h4>
                                <span class="role-badge bg-black/40 text-gray-400 text-[8px] border border-white/5">${teamLabel[r.team][lang]}</span>
                            </div>
                            <p class="text-[10px] opacity-70 leading-relaxed">${r.desc[lang]}</p>
                        </div>
                    </div>
                `;
    });
}

// Initialize
window.onload = () => {
  setLanguage("th");
  renderWiki();
};
