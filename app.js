const DAY_IN_MS = 24 * 60 * 60 * 1000;

const parables = [
  {
    title: "The Sower",
    reference: "Matthew 13:3-9, 18-23",
    summary: "A farmer scatters seed on four kinds of ground. The harvest depends on whether the soil is hard, shallow, crowded, or ready.",
    explanation: "This parable shows that truth can be heard by many people but received very differently. What grows in us depends on our openness, depth, and willingness to clear out what chokes spiritual life.",
    application: "Guard your attention. Limit the noise, habits, and distractions that keep good things from taking root. Make space for Scripture, reflection, and disciplined follow-through so good seed can become lasting fruit.",
    imageTitle: "Seeds across four fields",
    imageDescription: "An abstract landscape shows four strips of ground with seed falling and only one section blooming fully.",
    scene: {
      key: "sower",
      sky: "#5dd0ff",
      ground: "#7a5230",
      accent: "#f7d154",
      detail: "#7ed957"
    }
  },
  {
    title: "The Good Samaritan",
    reference: "Luke 10:25-37",
    summary: "A wounded man is ignored by religious travelers, but a Samaritan stops, treats him, and pays for his care.",
    explanation: "Jesus shifts the question from 'Who qualifies as my neighbor?' to 'Will I act like a neighbor?' Mercy is measured by compassion in motion, not by labels, tribe, or convenience.",
    application: "Help the person in front of you, especially when there is no social reward. Interrupt your schedule for kindness. Compassion becomes credible when it costs time, attention, or resources.",
    imageTitle: "Mercy on the roadside",
    imageDescription: "Two figures stand on a desert road while one helps the other rise, with an inn glowing in the distance.",
    scene: {
      key: "samaritan",
      sky: "#ffb86b",
      ground: "#8e5f3c",
      accent: "#52b788",
      detail: "#ffe66d"
    }
  },
  {
    title: "The Prodigal Son",
    reference: "Luke 15:11-32",
    summary: "A son wastes his inheritance, returns in shame, and is welcomed home by a father who runs to embrace him.",
    explanation: "The story reveals God's generosity toward repentant people and exposes the resentment of those who think love must be earned. Grace restores identity before performance is repaired.",
    application: "Come back honestly when you have drifted. If someone returns changed and humble, do not make shame their permanent address. Practice restoration, not just rule enforcement.",
    imageTitle: "The return home",
    imageDescription: "A doorway filled with warm light frames an embracing reunion, while a distant path hints at the son's long journey back.",
    scene: {
      key: "prodigal",
      sky: "#ff9f9f",
      ground: "#8b6d5c",
      accent: "#ffd166",
      detail: "#f6bd60"
    }
  },
  {
    title: "The Lost Sheep",
    reference: "Luke 15:3-7",
    summary: "A shepherd leaves ninety-nine sheep in the open field to search for the one that is lost.",
    explanation: "Jesus emphasizes the value of the individual. Heaven rejoices over recovery, not because the many do not matter, but because the missing one still matters deeply.",
    application: "Notice who has quietly fallen away, become isolated, or slipped through the cracks. Reach out intentionally instead of assuming someone else will do it.",
    imageTitle: "One sheep carried home",
    imageDescription: "A shepherd carries a sheep across rolling hills while the rest of the flock waits under a glowing sky.",
    scene: {
      key: "sheep",
      sky: "#8ecae6",
      ground: "#5f8f4f",
      accent: "#ffffff",
      detail: "#ffd166"
    }
  },
  {
    title: "The Mustard Seed",
    reference: "Matthew 13:31-32",
    summary: "The kingdom of heaven is like a tiny mustard seed that grows into a large plant where birds can rest.",
    explanation: "God often begins with what seems insignificant. The point is not smallness for its own sake, but the surprising reach and shelter that emerge from humble beginnings.",
    application: "Do not despise small faithful starts. Keep planting disciplined habits, honest prayers, and simple acts of obedience. Growth can become shelter for many people later.",
    imageTitle: "A seed becoming shelter",
    imageDescription: "A single seed at the bottom rises into a tall branching plant filled with birds and light.",
    scene: {
      key: "mustard",
      sky: "#90e0ef",
      ground: "#6b4f3f",
      accent: "#ffd166",
      detail: "#52b788"
    }
  },
  {
    title: "The Pharisee and the Tax Collector",
    reference: "Luke 18:9-14",
    summary: "One man boasts about his virtue in prayer, while another humbly asks God for mercy.",
    explanation: "Jesus confronts performative spirituality. Self-congratulation can hide spiritual emptiness, while honest humility opens the door to grace.",
    application: "Measure your life with honesty, not comparison. In prayer, drop the image management. Bring what is true, not what sounds impressive.",
    imageTitle: "Two prayers, one posture",
    imageDescription: "One figure stands tall in self-display while another kneels in quiet humility beneath the same temple light.",
    scene: {
      key: "prayer",
      sky: "#cdb4db",
      ground: "#4b3f72",
      accent: "#ffd166",
      detail: "#80ed99"
    }
  },
  {
    title: "The Wise and Foolish Builders",
    reference: "Matthew 7:24-27",
    summary: "One builder sets a house on rock, another on sand. The storm reveals the difference.",
    explanation: "Jesus teaches that hearing truth is incomplete without obedience. Foundations are tested under pressure, not during calm weather.",
    application: "Build your life on practices that survive stress: integrity, prayer, truthfulness, and obedience. Stable structure matters more than impressive appearance.",
    imageTitle: "House on rock and sand",
    imageDescription: "Two houses stand under rain and wind, but only the one anchored to rock remains steady.",
    scene: {
      key: "builders",
      sky: "#4ea8de",
      ground: "#d4a373",
      accent: "#f1fa8c",
      detail: "#f28482"
    }
  },
  {
    title: "The Talents",
    reference: "Matthew 25:14-30",
    summary: "Servants are entrusted with money. Two invest it faithfully, while one buries it in fear.",
    explanation: "The parable is about stewardship, courage, and accountability. What is entrusted to us is meant to be used faithfully, not hidden out of fear or passivity.",
    application: "Use your skills, time, and opportunities responsibly. Fear can look humble while actually becoming avoidance. Faithfulness often means thoughtful action, not waiting for perfect certainty.",
    imageTitle: "Resources put to work",
    imageDescription: "Three bags of coins sit before rising trade lines, while one hidden bag stays buried in the earth.",
    scene: {
      key: "talents",
      sky: "#48cae4",
      ground: "#7f5539",
      accent: "#ffd166",
      detail: "#06d6a0"
    }
  },
  {
    title: "The Unforgiving Servant",
    reference: "Matthew 18:23-35",
    summary: "A servant forgiven a massive debt refuses to forgive a much smaller debt owed to him.",
    explanation: "Jesus exposes the contradiction of receiving mercy while withholding it from others. Grace is meant to transform how we treat people, not stop at personal relief.",
    application: "Do not minimize justice, but refuse to make bitterness your identity. Remember how much patience and mercy you have needed, and let that memory soften your posture toward others.",
    imageTitle: "Mercy received, mercy withheld",
    imageDescription: "A large broken chain falls away from one person while a smaller chain remains clenched in the hands of another.",
    scene: {
      key: "forgive",
      sky: "#bde0fe",
      ground: "#6d6875",
      accent: "#ffd166",
      detail: "#ff6b6b"
    }
  },
  {
    title: "The Ten Virgins",
    reference: "Matthew 25:1-13",
    summary: "Ten bridesmaids wait for the bridegroom. Five stay prepared with oil for their lamps, and five do not.",
    explanation: "The emphasis is readiness. Spiritual life cannot be borrowed at the last minute from someone else's preparation.",
    application: "Practice long-term readiness. Develop a life with private depth, not just public moments. Preparation rarely feels dramatic, but it matters when delay becomes real.",
    imageTitle: "Lamps in the night",
    imageDescription: "A night scene glows with five bright lamps while five dim vessels fade into the distance.",
    scene: {
      key: "lamps",
      sky: "#14213d",
      ground: "#3d405b",
      accent: "#ffd166",
      detail: "#f4acb7"
    }
  },
  {
    title: "The Hidden Treasure",
    reference: "Matthew 13:44",
    summary: "A man finds treasure hidden in a field and joyfully sells all he has to buy that field.",
    explanation: "The kingdom of God is worth radical reordering. Joy, not grim sacrifice, drives the man's decision because he recognizes true value.",
    application: "Let what matters most reset your priorities. If you have found something eternally valuable, align your money, time, and ambition around it.",
    imageTitle: "Treasure beneath the field",
    imageDescription: "A golden chest glows beneath dark soil while a figure stands above in astonished joy.",
    scene: {
      key: "treasure",
      sky: "#80ffdb",
      ground: "#5c3d2e",
      accent: "#ffd166",
      detail: "#ff8fab"
    }
  },
  {
    title: "The Pearl of Great Price",
    reference: "Matthew 13:45-46",
    summary: "A merchant searching for fine pearls finds one pearl of great value and sells everything to buy it.",
    explanation: "This parable speaks to people already searching. The kingdom is not one more item in a collection; it is the defining treasure that reframes every lesser pursuit.",
    application: "Keep seeking truth seriously, but do not stay in endless comparison mode. When what is truly valuable becomes clear, commit fully.",
    imageTitle: "A single pearl above all",
    imageDescription: "One luminous pearl rises above a tray of smaller jewels under a deep sea-toned sky.",
    scene: {
      key: "pearl",
      sky: "#8ec5fc",
      ground: "#6d597a",
      accent: "#fefae0",
      detail: "#ffd166"
    }
  },
  {
    title: "The Rich Fool",
    reference: "Luke 12:16-21",
    summary: "A wealthy man stores up bigger barns for himself, assuming he has secured the future, but his life ends that night.",
    explanation: "Jesus warns against confusing possessions with security. Wealth can enlarge illusion if it is not paired with humility, generosity, and awareness of life's fragility.",
    application: "Plan wisely, but do not anchor your identity in accumulation. Hold resources with gratitude and generosity. Make room for people and purpose, not just storage.",
    imageTitle: "Barns too full to save a soul",
    imageDescription: "Oversized barns rise behind a solitary figure, while the night sky quietly closes in above stacked grain.",
    scene: {
      key: "barns",
      sky: "#f4a261",
      ground: "#8d5524",
      accent: "#e9edc9",
      detail: "#ffd166"
    }
  },
  {
    title: "The Workers in the Vineyard",
    reference: "Matthew 20:1-16",
    summary: "Workers hired at different hours all receive the same wage, exposing jealousy in those who worked longer.",
    explanation: "The landowner's generosity disrupts strict human calculations of worth. Grace is not a payroll formula; it is the free goodness of God.",
    application: "Resist comparison when others are blessed. Celebrate generosity, even when it offends your sense of personal ranking. Gratitude disarms envy.",
    imageTitle: "Equal pay at sunset",
    imageDescription: "Workers stand in the same evening light while coins are placed into open hands at the vineyard gate.",
    scene: {
      key: "vineyard",
      sky: "#ffcad4",
      ground: "#6a994e",
      accent: "#ffd166",
      detail: "#9b5de5"
    }
  },
  {
    title: "The Friend at Midnight",
    reference: "Luke 11:5-8",
    summary: "A man persistently knocks at midnight for bread to help a guest, and eventually the door is opened.",
    explanation: "Jesus highlights bold persistence in prayer. The point is not that God is reluctant, but that persistent dependence reveals trust and expectancy.",
    application: "Keep praying about what matters instead of giving up too early. Faithful persistence is not denial of delay; it is refusal to become numb or cynical.",
    imageTitle: "Knocking in the dark",
    imageDescription: "A midnight-blue street shows a lit doorway, raised hand, and loaves of bread waiting on the other side.",
    scene: {
      key: "midnight",
      sky: "#1d3557",
      ground: "#3a506b",
      accent: "#ffd166",
      detail: "#90e0ef"
    }
  },
  {
    title: "The Barren Fig Tree",
    reference: "Luke 13:6-9",
    summary: "A fig tree has produced no fruit, but the gardener asks for more time to cultivate it before it is cut down.",
    explanation: "The parable holds together patience and accountability. Mercy gives time and care, but that mercy is meant to lead somewhere meaningful.",
    application: "Receive grace as an invitation to growth, not an excuse for stagnation. If a part of life has stayed barren, give it honest attention and intentional cultivation.",
    imageTitle: "One more season of care",
    imageDescription: "A fig tree stands in soft soil while a gardener kneels beside it with tools and renewed hope.",
    scene: {
      key: "fig",
      sky: "#a8dadc",
      ground: "#7f5539",
      accent: "#84a98c",
      detail: "#ffd166"
    }
  }
];

const elements = {
  displayDate: document.getElementById("display-date"),
  dateContext: document.getElementById("date-context"),
  cycleStatus: document.getElementById("cycle-status"),
  parableTitle: document.getElementById("parable-title"),
  parableReference: document.getElementById("parable-reference"),
  parableText: document.getElementById("parable-text"),
  parableExplanation: document.getElementById("parable-explanation"),
  parableApplication: document.getElementById("parable-application"),
  illustrationTitle: document.getElementById("illustration-title"),
  illustrationDescription: document.getElementById("illustration-description"),
  illustrationFrame: document.getElementById("illustration-frame"),
  todayBtn: document.getElementById("today-btn"),
  prevDayBtn: document.getElementById("prev-day-btn"),
  nextDayBtn: document.getElementById("next-day-btn"),
  contentCards: Array.from(document.querySelectorAll(".content-card"))
};

const today = startOfDay(new Date());
let offsetDays = 0;

function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function addDays(date, days) {
  return new Date(date.getTime() + days * DAY_IN_MS);
}

function getDayNumber(date) {
  return Math.floor(startOfDay(date).getTime() / DAY_IN_MS);
}

function hashSeed(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function buildCycleOrder(cycle) {
  const order = Array.from({ length: parables.length }, (_, index) => index);
  const random = hashSeed((cycle + 1) * 2654435761);

  for (let index = order.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [order[index], order[swapIndex]] = [order[swapIndex], order[index]];
  }

  return order;
}

function getParableForDate(date) {
  const dayNumber = getDayNumber(date);
  const cycle = Math.floor(dayNumber / parables.length);
  const position = ((dayNumber % parables.length) + parables.length) % parables.length;
  const order = buildCycleOrder(cycle);
  const parableIndex = order[position];

  return {
    parable: parables[parableIndex],
    cycle,
    position
  };
}

function formatDate(date) {
  return new Intl.DateTimeFormat("en-CA", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  }).format(date);
}

function getDateContextLabel(daysOffset) {
  if (daysOffset === 0) {
    return "Today";
  }

  const absoluteDays = Math.abs(daysOffset);
  const direction = daysOffset > 0 ? "ahead" : "behind";

  return `${absoluteDays} day${absoluteDays === 1 ? "" : "s"} ${direction}`;
}

function getBiblePassageUrl(reference) {
  return `https://www.biblegateway.com/passage/?search=${encodeURIComponent(reference)}&version=NIV`;
}

function animateCards() {
  elements.contentCards.forEach((card, index) => {
    card.classList.remove("is-animating");
    void card.offsetWidth;
    card.style.animationDelay = `${index * 70}ms`;
    card.classList.add("is-animating");
  });
}

function render({ animate = false } = {}) {
  const displayedDate = addDays(today, offsetDays);
  const { parable, cycle, position } = getParableForDate(displayedDate);

  elements.displayDate.textContent = formatDate(displayedDate);
  elements.dateContext.textContent = getDateContextLabel(offsetDays);
  elements.cycleStatus.textContent = `Cycle ${cycle + 1}, parable ${position + 1} of ${parables.length}. A parable will not repeat until the full set has been used.`;
  elements.parableTitle.textContent = parable.title;
  elements.parableReference.textContent = parable.reference;
  elements.parableReference.href = getBiblePassageUrl(parable.reference);
  elements.parableText.textContent = parable.summary;
  elements.parableExplanation.textContent = parable.explanation;
  elements.parableApplication.textContent = parable.application;
  elements.illustrationTitle.textContent = parable.imageTitle;
  elements.illustrationDescription.textContent = parable.imageDescription;
  elements.illustrationFrame.innerHTML = createIllustration(parable);

  if (animate) {
    animateCards();
  }
}

function createIllustration(parable) {
  const { sky, ground, accent, detail, key } = parable.scene;

  const extraScene = {
    sower: `
      <path d="M88 206c24-40 42-48 62-50" stroke="${accent}" stroke-width="8" stroke-linecap="round"/>
      <circle cx="182" cy="170" r="5" fill="${accent}"/>
      <circle cx="204" cy="158" r="5" fill="${accent}"/>
      <circle cx="224" cy="180" r="5" fill="${accent}"/>
      <rect x="260" y="120" width="70" height="92" rx="24" fill="${detail}" opacity="0.8"/>
    `,
    samaritan: `
      <path d="M62 212c70-34 126-34 226 0" fill="none" stroke="${accent}" stroke-width="16" stroke-linecap="round"/>
      <circle cx="166" cy="148" r="18" fill="${detail}"/>
      <circle cx="214" cy="164" r="18" fill="${accent}"/>
      <path d="M160 166l-28 38M220 182l32 22" stroke="#fffaf0" stroke-width="8" stroke-linecap="round"/>
      <rect x="286" y="118" width="48" height="82" rx="10" fill="#fff6d6" opacity="0.75"/>
    `,
    prodigal: `
      <rect x="282" y="76" width="58" height="132" rx="18" fill="${accent}" opacity="0.92"/>
      <rect x="298" y="104" width="26" height="104" rx="8" fill="#fff0d4"/>
      <circle cx="166" cy="154" r="20" fill="${detail}"/>
      <circle cx="206" cy="154" r="20" fill="${accent}"/>
      <path d="M146 186c16 14 24 18 40 18s24-4 40-18" stroke="#fff8ef" stroke-width="10" stroke-linecap="round"/>
    `,
    sheep: `
      <circle cx="124" cy="170" r="24" fill="#fffaf5"/>
      <circle cx="154" cy="172" r="18" fill="#fffaf5"/>
      <circle cx="146" cy="152" r="9" fill="${detail}"/>
      <path d="M212 196c14-38 34-60 58-66" stroke="${accent}" stroke-width="10" stroke-linecap="round"/>
      <circle cx="268" cy="128" r="13" fill="${accent}"/>
    `,
    mustard: `
      <path d="M194 238V116" stroke="${detail}" stroke-width="12" stroke-linecap="round"/>
      <path d="M194 144c-46-18-74-38-92-64M194 152c42-24 72-28 106-14M194 178c-42 20-62 36-76 58M194 184c40 8 68 24 94 54" stroke="${detail}" stroke-width="8" stroke-linecap="round"/>
      <circle cx="150" cy="78" r="10" fill="${accent}"/>
      <circle cx="294" cy="126" r="10" fill="${accent}"/>
      <circle cx="112" cy="242" r="10" fill="${accent}"/>
    `,
    prayer: `
      <path d="M136 214V126M250 214V146" stroke="${accent}" stroke-width="12" stroke-linecap="round"/>
      <circle cx="136" cy="102" r="20" fill="${accent}"/>
      <circle cx="250" cy="126" r="16" fill="${detail}"/>
      <path d="M230 204c10-20 18-28 34-42" stroke="#fff8ef" stroke-width="8" stroke-linecap="round"/>
    `,
    builders: `
      <rect x="92" y="114" width="82" height="84" rx="12" fill="${accent}"/>
      <polygon points="84,126 132,88 182,126" fill="#fff4b8"/>
      <rect x="232" y="128" width="82" height="70" rx="12" fill="${detail}"/>
      <polygon points="224,142 272,104 322,142" fill="#ffd6a5"/>
      <path d="M54 104c18 0 18 18 36 18s18-18 36-18 18 18 36 18" fill="none" stroke="#d9ed92" stroke-width="8"/>
    `,
    talents: `
      <circle cx="116" cy="174" r="26" fill="${accent}"/>
      <circle cx="194" cy="154" r="26" fill="${accent}"/>
      <circle cx="278" cy="188" r="26" fill="${ground}"/>
      <path d="M74 216h240" stroke="${detail}" stroke-width="10" stroke-linecap="round"/>
      <path d="M104 130l16-26 18 14 24-34 30 18 22-28" fill="none" stroke="${detail}" stroke-width="8" stroke-linecap="round"/>
    `,
    forgive: `
      <circle cx="138" cy="146" r="22" fill="${accent}"/>
      <circle cx="248" cy="166" r="22" fill="${detail}"/>
      <path d="M92 204c18-16 32-22 46-22M206 218c14-18 28-26 44-28" stroke="#fff8ef" stroke-width="8" stroke-linecap="round"/>
      <path d="M110 118l-22 28 16 20M274 138l26 22-14 24" fill="none" stroke="#ff6b6b" stroke-width="8" stroke-linecap="round"/>
    `,
    lamps: `
      <rect x="92" y="154" width="20" height="60" rx="10" fill="${accent}"/>
      <rect x="134" y="144" width="20" height="70" rx="10" fill="${accent}"/>
      <rect x="176" y="136" width="20" height="78" rx="10" fill="${accent}"/>
      <rect x="218" y="150" width="20" height="64" rx="10" fill="${detail}" opacity="0.45"/>
      <rect x="260" y="158" width="20" height="56" rx="10" fill="${detail}" opacity="0.28"/>
      <circle cx="102" cy="144" r="14" fill="#ffe066"/>
      <circle cx="144" cy="132" r="14" fill="#ffe066"/>
      <circle cx="186" cy="124" r="14" fill="#ffe066"/>
    `,
    treasure: `
      <rect x="152" y="156" width="96" height="58" rx="16" fill="${accent}"/>
      <path d="M152 174h96" stroke="#a87000" stroke-width="8"/>
      <circle cx="200" cy="184" r="12" fill="#fff8ef"/>
      <path d="M96 214c50-38 92-58 152-72" stroke="${detail}" stroke-width="8" stroke-linecap="round"/>
    `,
    pearl: `
      <circle cx="200" cy="152" r="42" fill="${accent}" opacity="0.94"/>
      <circle cx="182" cy="136" r="10" fill="#ffffff" opacity="0.75"/>
      <circle cx="118" cy="204" r="14" fill="${detail}" opacity="0.5"/>
      <circle cx="278" cy="210" r="18" fill="${detail}" opacity="0.4"/>
    `,
    barns: `
      <rect x="86" y="120" width="86" height="88" rx="12" fill="${detail}" opacity="0.86"/>
      <rect x="220" y="96" width="110" height="112" rx="12" fill="${accent}" opacity="0.92"/>
      <path d="M74 132l54-36 56 36M206 108l70-42 70 42" stroke="#fff5d1" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="156" cy="86" r="16" fill="#fff1b8"/>
    `,
    vineyard: `
      <path d="M92 220c0-88 12-114 12-114M150 220c0-88 12-114 12-114M208 220c0-88 12-114 12-114M266 220c0-88 12-114 12-114" stroke="${ground}" stroke-width="8" stroke-linecap="round"/>
      <circle cx="112" cy="112" r="24" fill="${detail}"/>
      <circle cx="170" cy="102" r="24" fill="${detail}"/>
      <circle cx="228" cy="104" r="24" fill="${detail}"/>
      <circle cx="286" cy="114" r="24" fill="${detail}"/>
      <circle cx="156" cy="204" r="12" fill="${accent}"/>
      <circle cx="242" cy="204" r="12" fill="${accent}"/>
    `,
    midnight: `
      <rect x="250" y="88" width="82" height="124" rx="16" fill="${accent}" opacity="0.94"/>
      <rect x="278" y="116" width="26" height="96" rx="8" fill="#fff6d6"/>
      <circle cx="122" cy="154" r="18" fill="${detail}"/>
      <path d="M122 172v42M106 206h32" stroke="#fff8ef" stroke-width="8" stroke-linecap="round"/>
      <ellipse cx="302" cy="170" rx="14" ry="8" fill="#d9ed92"/>
      <ellipse cx="302" cy="188" rx="14" ry="8" fill="#d9ed92"/>
    `,
    fig: `
      <path d="M196 226V118" stroke="${ground}" stroke-width="14" stroke-linecap="round"/>
      <circle cx="160" cy="124" r="34" fill="${detail}"/>
      <circle cx="220" cy="108" r="34" fill="${detail}"/>
      <circle cx="238" cy="156" r="34" fill="${detail}"/>
      <circle cx="144" cy="166" r="34" fill="${detail}"/>
      <circle cx="118" cy="222" r="16" fill="${accent}"/>
      <path d="M102 230l34-28" stroke="#fff8ef" stroke-width="8" stroke-linecap="round"/>
    `
  }[key];

  return `
    <svg viewBox="0 0 400 280" role="img" aria-label="${parable.title}">
      <defs>
        <linearGradient id="sky-gradient" x1="0%" x2="100%" y1="0%" y2="100%">
          <stop offset="0%" stop-color="${sky}" />
          <stop offset="100%" stop-color="${accent}" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="400" height="280" rx="28" fill="url(#sky-gradient)" />
      <circle cx="316" cy="76" r="34" fill="#fff6bf" opacity="0.75" />
      <path d="M0 220c54-28 92-36 146-28s88 34 138 24 86-42 116-40v104H0z" fill="${ground}" />
      <path d="M0 236c52-18 92-18 144 0s90 18 132 8 84-22 124-10v46H0z" fill="${detail}" opacity="0.34" />
      ${extraScene}
    </svg>
  `;
}

elements.prevDayBtn.addEventListener("click", () => {
  offsetDays -= 1;
  render({ animate: true });
});

elements.todayBtn.addEventListener("click", () => {
  offsetDays = 0;
  render({ animate: true });
});

elements.nextDayBtn.addEventListener("click", () => {
  offsetDays += 1;
  render({ animate: true });
});

render();

if ("serviceWorker" in navigator && window.location.protocol !== "file:") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch((error) => {
      console.error("Service worker registration failed:", error);
    });
  });
}
