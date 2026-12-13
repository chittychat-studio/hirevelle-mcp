export const BUZZ = ["passionate","results-driven","results driven","result oriented","results oriented","motivated individual",
  "hard-working","hardworking","hard worker","team player","detail-oriented","detail oriented","keen eye for detail",
  "self-starter","self starter","go-getter","guru","ninja","rockstar","thought leader","visionary","seasoned",
  "synergy","out-of-the-box","out of the box","proven track record","strategic thinker","highly skilled",
  "extensive experience","dedicated professional","excellent communication skills","people person","add value",
  "high-performing","spearheaded","spearheading"];
export const AI = ["unlock","elevate","leverage my","leverage our","leveraging my","leveraging our","delve","tapestry",
  "seamless","seamlessly","cutting-edge","cutting edge","empower","empowering","transformative","fast-paced",
  "ever-evolving","ever-changing","game-changer","game changer","holistic approach","realm","embark","in today's",
  "thrilled to","excited to share","it's not just","navigate the complexities","navigating the complexities",
  "unparalleled","testament to","meticulous","meticulously","utilize","utilise","utilized","utilised","utilizing","utilising"];
export const ROLES = ["business analyst","project manager","programme manager","program manager","scrum master","product owner",
  "product manager","delivery manager","delivery lead","agile coach","solution architect","solutions architect",
  "servicenow","developer","engineer","consultant","architect","analyst","pmo","tester","qa","devops","administrator",
  "data analyst","release manager","service manager","change manager","itsm","technical lead","tech lead",
  "manager","director","head of","lead","officer","specialist","coordinator","executive","assistant","associate",
  "advisor","adviser","representative","technician","nurse","midwife","doctor","physician","pharmacist","therapist",
  "teacher","lecturer","tutor","accountant","bookkeeper","auditor","designer","writer","copywriter","editor","marketer",
  "recruiter","trainer","scientist","researcher","founder","owner","freelancer","chef","electrician","planner","buyer",
  "customer service agent","support agent","estate agent","travel agent","letting agent","coach","student","graduate","intern","apprentice","solicitor","lawyer","paralegal","paramedic","carer",
  "receptionist","cashier","supervisor","operator","surveyor","economist","journalist","photographer","clerk",
  "secretary","salesperson","account manager","customer success","mechanic","pilot","driver","care worker",
  "po","ba","sdet","test lead","qa lead","staff nurse","ward sister","charge nurse",
  "operative","team leader","shift leader","chief","cfo","ceo","coo","cto","cio","cmo","chro","pupil","school leaver",
  "care assistant","healthcare assistant","support worker","head chef","chef de partie","sous chef","plumber","carpenter",
  "joiner","bricklayer","welder","labourer","cleaner","porter","barista","waiter","waitress","bartender","courier",
  "picker","packer","forklift driver","hgv driver","delivery driver","customer support","customer service",
  "store manager","area manager","sales assistant","shop assistant","volunteer"];
export const DOMAIN = ["servicenow","itsm","itil","aws","azure","gcp","salesforce","jira","sap","agile","scrum","safe","gas safe","kanban",
  "sql","power bi","tableau","python","cloud","erp","crm","api","migration","prince2","pmp","data","fintech",
  "nhs","banking","insurance","telecom","retail","public sector","healthcare","saas","b2b",
  "ai","genai","generative ai","llm","llms","prompt engineering","machine learning","copilot","chatgpt","claude",
  "openai","azure openai","now assist","rag","ai agents","agentic","mcp","langchain","langgraph","power automate",
  "excel","google sheets","hubspot","figma","canva","photoshop","quickbooks","xero","google ads","seo",
  "social media","copywriting","ehr","epr","hl7","clinical","pharmacy","finance","accounting","tax","payroll",
  "legal","compliance","education","curriculum","safeguarding","marketing","sales","b2c","ecommerce","e-commerce",
  "logistics","supply chain","procurement","operations","manufacturing","construction","hospitality","nonprofit",
  "charity","government","energy","automotive","media","edtech","healthtech","recruitment","customer service",
  "lean","six sigma","project management","budgeting","forecasting","negotiation","shopify","mailchimp",
  "nursing","icu","acute care","acute medicine","emergency medicine","critical care","intensive care","paediatrics","pediatrics","midwifery","oncology","cardiology","mental health","primary care","general practice","physiotherapy","radiography","clinical safety","payments","lending","kyc","aml","open banking","selenium",
  "postman","jenkins","cypress","playwright","jmeter","testng","test automation","api testing","istqb",
  "zendesk","freshdesk","jaws","nvda","wcag","accessibility","ifrs","ipo","m&a","bpo","eicr","haccp","bs 7671",
  "18th edition","nvq","cscs","cqc","electronic mar","illustrator","indesign","premiere","after effects","uber eats",
  "uber","deliveroo","wms","forklift","hgv","cpc","food hygiene","food safety","dementia care","care plans","gcse",
  "a level","dofe","volunteering","rota","retail","hindi","english","spanish","french","arabic","tamil","telugu",
  "bengali","urdu","punjabi","gujarati","marathi","mandarin","portuguese","german","polish"];
const NOT_YEAR = "(?!(?:19|20)\\d\\d\\b)";
export const OUTCOME = new RegExp([
  "(?:^|[^\\d])" + NOT_YEAR + "\\d[\\d,.]{0,30}\\s*(%|percent|per cent|x\\b|k\\b|m\\b|bn\\b|million|billion|thousand)",
  "[£$€₹]\\s?\\d",
  "\\bfrom\\b[^.;]{0,30}\\d[^.;]{0,30}\\bto\\b[^.;]{0,25}\\d",
  "\\bfrom\\b[^.;]{0,30}\\bto\\b[^.;]{0,15}\\b(an? )?(hour|minute|day|week|month|night)s?\\b",
  "\\bfrom\\b[^.;]{0,40}\\bto\\b\\s+(good|outstanding|excellent)\\b",
  "\\b(rated|rating of|graded)\\s+(good|outstanding|excellent)\\b",
  "\\b\\d(\\.\\d)?\\s*(star|stars|-star)\\b", "\\b\\d(\\.\\d)?\\s*(rating|/\\s*5)\\b",
  "\\binstead of\\b",
  "\\b(zero|no|without( an| a| any)?)\\s+((\\S+\\s+){0,3})(outage|outages|downtime|defects?|incidents?|data loss|escalations?|complaints?|errors?|accidents?|callbacks?|points|injuries|breaches)\\b",
  "\\b(on|ahead of) (time|schedule)\\b", "\\b(under|within|on) budget\\b",
  "\\b(weeks?|days?|months?) (early|ahead)\\b", "\\bahead of (plan|deadline)\\b",
  "\\b(beat|beating|exceeded|exceeding|above|against) (a |the |my |our )?target",
  "\\bby (half|a third|a quarter|two thirds|" + NOT_YEAR + "\\d+(\\.\\d+)?\\s*(%|percent|x|hours?|minutes?|days?|weeks?|points?))",
  "(?:^|[^\\d])" + NOT_YEAR + "\\d[\\d,.]{0,30}\\s+(\\S+\\s+){0,2}(an hour|per hour|a day|per day|per shift|a shift|a week|per week|a night|per night)\\b",
  "\\b(fewer|faster|cheaper)\\b",
  "\\b(reduced|reduces|reducing|cut|cuts|cutting|saved|saves|saving|halved|halving|doubled|tripled|increased|grew|lifted|raised|improved|boosted|replaced|replaces|replace|replacing|removed|removing|eliminated|eliminating|automated|automates|automating|migrated|launched|shipped|ships|scaled|consolidated|prevented|recovered|unblocked|rescued|won|adopted|achieved|awarded|promoted)\\b",
  "\\b(fixed|resolved|closed|trained|onboarded|moved|processed|handled|served|supported|managed|led|built|delivered|wrote|created|ran|hired|coached|mentored|tested|picked|packed|signed off|completed|raised|sold|cooked|installed|cared for)\\b(\\s+\\S+){0,5}\\s+" + NOT_YEAR + "\\d",
  "\\bgrade\\s+[4-9a]\\b",
  "\\bturn(s|ed)?\\b.{1,40}\\binto\\b",
  "\\b(adopted|used) (by|as|across)\\b"
].join("|"), "i");
export const ALLOWED_PHRASES = ["customer journey","user journey","journey map","journey mapping","journeys","patient journey",
  "application landscape","it landscape","systems landscape","technology landscape","threat landscape","vendor landscape",
  "robust testing","holistic test"];
export const CTA = /(reach out|get in touch|contact me|message me|dm me|email me|e-mail me|my email|email:|open to|looking for|let's talk|let's connect|happy to (chat|talk)|welcome the opportunity|would love to (hear|talk|chat)|talk to me|@)/i;

const CASED = {
  safe: /(^|[^A-Za-z0-9])(SAF[Ee])(?=[^A-Za-z0-9]|$)/g,
  rest: /(^|[^A-Za-z0-9])(REST(?:ful)?)(?=[^A-Za-z0-9]|$)/g,
  lean: /(^|[^A-Za-z0-9])(Lean|LEAN|lean(?=\s+(?:manufacturing|methodology|methods|principles|practices|thinking|management|tools|processes|six sigma)))(?=[^A-Za-z0-9]|$)/g
};
const straight = s => s.replace(/[‘’ʼ]/g, "'").replace(/[“”]/g, '"');
const find = (text, list) => {
  const lower = " " + straight(text).toLowerCase() + " ";
  return list.filter(w => new RegExp("(^|[^a-z])" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "s?([^a-z]|$)").test(lower));
};
const quote = arr => arr.map(w => `"${w}"`).join(", ");

export function checkHeadline(h) {
  const out = [];
  const len = h.length;
  out.push(len > 220
    ? { ok: false, t: `Too long: ${len} characters`, d: "LinkedIn cuts headlines at 220 characters." }
    : len < 25
      ? { ok: false, t: `Very short: ${len} characters`, d: "Room to add what you work on and the result you bring." }
      : { ok: true, t: `Length OK: ${len} characters`, d: "Within LinkedIn's 220-character limit." });
  const roles = find(h, ROLES).filter((r, _, all) => !all.some(o => o !== r && o.includes(r)));
  out.push(roles.length
    ? { ok: true, t: "Says what you do", d: `Found ${quote(roles.slice(0, 3))}. Recruiters search by role title.` }
    : { ok: false, t: "No role title found", d: "Recruiters search by role title. Put the role you do, or the one you want, in the first few words." });
  if (roles.length) {
    const first = Math.min(...roles.map(r => { const m = new RegExp("(^|[^a-z])" + r.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "s?([^a-z]|$)", "i").exec(h); return m ? m.index + m[1].length : 999; }));
    out.push(first <= 40
      ? { ok: true, t: "Role is near the start", d: "The start of your headline is what shows next to your name in comments and search." }
      : { ok: false, t: "Role comes late", d: "Move your role title to the front. The start is what most people see." });
  }
  const ACR_IGNORE = new Set(["I","A","UK","US","USA","EU","CV","OK","IT","HR","AND","THE","OR","TO","OF","IN","ON","FOR","AT"]);
  const acr = /[a-z]/.test(h) ? (h.match(/\b[A-Z][A-Z0-9&]{1,7}\b/g) || []).filter(x => !ACR_IGNORE.has(x) && !ROLES.includes(x.toLowerCase())) : [];
  const dom = [...new Set([...find(h, DOMAIN).filter(w => !CASED[w] || h.search(CASED[w]) >= 0), ...acr])];
  out.push(dom.length
    ? { ok: true, t: "Names a tool, method or field", d: `Found ${quote(dom.slice(0, 4))}.` }
    : { ok: false, t: "No tool, method or field", d: "Add a tool, licence, standard or field you know (e.g. Excel, forklift licence, HACCP, nursing, banking). It's how people find you." });
  out.push(OUTCOME.test(h)
    ? { ok: true, t: "Hints at an outcome", d: "There's a number or a result word. That's what makes a headline specific." }
    : { ok: true, tip: true, t: "Optional: add a result if you have a true one", d: "A real result (what got faster, cheaper, fixed or better) makes a headline stand out. If you don't have one yet, a clear role and field is fine. Never invent a number." });
  if (/^\s*(?:[^\s|·•,]+\s+){1,5}(?:at|@)\s+(?!(?:scale|night|nights|home|heart|work|speed|pace|large|all|every|any|a|an|least|most|once|risk|height|sea|their|my|our|your|its)\b)[^\s|·•,]+(?:\s+[^\s|·•,]+){0,3}\s*(\||·|•|,|$)/i.test(h) && !/^\s*(student|pupil|school leaver|graduate|intern|apprentice|volunteer)\b/i.test(h))
    out.push({ ok: false, t: "Starts with \"Title at Company\"", d: "This is LinkedIn's default. It says where you work, not what you're good at." });
  const pipes = (h.match(/[|·•]/g) || []).length;
  if (pipes >= 5) out.push({ ok: false, t: `${pipes + 1} separate parts`, d: "Six or more parts can be hard to read. Keep the ones employers filter on (role, field, licences, location) and cut the rest." });
  return out;
}

export const CERT = /\b(certified|certification|certifications|certificate|certificates|accredited|accreditation|badge|prince2|pmp|istqb|completed [^.\n]{0,40}\bcourse|passed [^.\n]{0,40}\bexam)\b/i;
export const PROOF = /\b(built|build|builds|created|creates|deployed|implemented|designed|prototyped|developed|automated|automates|launched|shipped|used (it|this|them|that) to|applied [^.\n]{0,60}\bto (build|prototype|automate|create|design|deliver|improve|fix|reduce|launch))\b/i;
const hasProof = t => PROOF.test(t) || OUTCOME.test(t.replace(/\b(achieved|awarded|completed|won)\b/gi, " "));

export function certAbout(text) {
  const sents = text.replace(/([.!?])\s+/g, "$1\n").split(/\n+/).map(x => x.trim()).filter(Boolean);
  const certIdx = sents.map((x, i) => CERT.test(x) ? i : -1).filter(i => i >= 0);
  if (!certIdx.length) return [];
  const bare = certIdx.filter(i => !hasProof(sents[i]) && !(sents[i + 1] && hasProof(sents[i + 1])));
  if (!bare.length) return [{ ok: true, t: "Certificate backed by something you did", d: "Next to the certificate you say what you built or achieved. That's what recruiters look for." }];
  const q = sents[bare[0]];
  return [{ ok: false, t: "Certificate without proof", d: `"${q.slice(0, 70)}${q.length > 70 ? "…" : ""}" Nothing next to it says what you built, changed or achieved with it. Add one real example, or link it in Featured.` }];
}

export function certBullets(list) {
  const certIdx = list.map((b, i) => CERT.test(b) ? i : -1).filter(i => i >= 0);
  if (!certIdx.length) return [];
  const weak = certIdx.filter(i => !hasProof(list[i]));
  return [weak.length
    ? { ok: false, t: `${weak.length} certificate bullet${weak.length > 1 ? "s" : ""} without proof`, d: `${weak.map(i => "#" + (i + 1)).join(", ")} ${weak.length > 1 ? "only say" : "only says"} you got a certificate. Say what you built or changed with it, or move it to Licenses & certifications.` }
    : { ok: true, t: "Certificate bullets show what you did with them", d: "Each one says what you built or changed." }];
}

export function checkAbout(a) {
  const out = [];
  const len = a.length;
  out.push(len > 2600
    ? { ok: false, t: `Too long: ${len} characters`, d: "LinkedIn's About limit is 2,600 characters." }
    : len < 200
      ? { ok: false, t: `Short About section: ${len} characters`, d: "There's room to say a little more about what you do and what you want next. Short is fine if it's clear." }
      : { ok: true, t: `Length OK: ${len} characters`, d: "Within LinkedIn's 2,600-character limit." });
  a = straight(a);
  const firstLine = a.trim().replace(/([.!?])\s/, "$1\n").split("\n")[0] || "";
  const weakOpen = /^(i am|i'm)\s+(a|an)\s+(passionate|dedicated|motivated|results|highly|dynamic|seasoned|experienced)/i.test(firstLine)
    || /^(with|having)\s+(over\s+)?\d+\+?\s+years/i.test(firstLine);
  out.push(weakOpen
    ? { ok: false, t: "Common opening line", d: `"${firstLine.slice(0, 70)}${firstLine.length > 70 ? "…" : ""}" Only the first lines show before "see more". Lead with what you do and who you do it for.` }
    : { ok: true, t: "Opening avoids the usual formula", d: "Only the first lines show before \"see more\". Make sure they say what you do." });
  const first = (a.match(/\b(I|I'm|I've|I'd|my|me|mine)\b/gi) || []).length;
  const third = /\b(she|he|they) (is|has|helps|works|brings)\b/i.test(a) && first < 2;
  out.push(third
    ? { ok: false, t: "Written in the third person", d: "About sections read better in the first person. It's your page." }
    : { ok: true, t: "First person", d: "Reads as you talking, which is the norm on LinkedIn." });
  out.push(OUTCOME.test(a)
    ? { ok: true, t: "Includes outcomes", d: "There's at least one number or result. More of these beat any adjective." }
    : { ok: false, t: "No results mentioned", d: "If you have real results, add one or two: what got faster, cheaper, better or fixed. If you're just starting out, say what you've done so far and what you want next. Never invent a number." });
  out.push(CTA.test(a)
    ? { ok: true, t: "Tells people what to do next", d: "There's a way to get in touch or a statement of what you're looking for." }
    : { ok: false, t: "No next step", d: "End with what you're looking for, or how to reach you." });
  const dashes = (a.match(/—/g) || []).length;
  if (dashes >= 3) out.push({ ok: false, t: `${dashes} em dashes`, d: "Some readers associate lots of em dashes with AI-written text. Consider full stops or commas instead." });
  return out.concat(certAbout(a));
}

export function flagged(text) {
  let cleaned = " " + straight(text).toLowerCase() + " ";
  ALLOWED_PHRASES.forEach(ph => { cleaned = cleaned.split(ph).join(" "); });
  return { buzz: find(text, BUZZ), ai: find(cleaned, AI) };
}

export function wordChecks(text, scope) {
  const out = [];
  const { buzz: b, ai } = flagged(text);
  out.push(b.length
    ? { ok: false, t: `${b.length} buzzword${b.length > 1 ? "s" : ""}`, d: `${quote(b)}. Everyone says these, so they tell the reader nothing. Replace each with something you actually did.`, scope }
    : { ok: true, t: "No buzzwords", d: "None of the usual empty adjectives.", scope });
  out.push(ai.length
    ? { ok: false, t: `${ai.length} AI-sounding phrase${ai.length > 1 ? "s" : ""}`, d: `${quote(ai)}. These turn up a lot in AI-generated text, so they can make a profile read as machine-written.`, scope }
    : { ok: true, t: "No AI-sounding phrases", d: "None of the common AI-writing tells.", scope });
  return out;
}

export const WEAK_START = /^(responsible for|worked on|working on|involved in|helped( with)?|assisted( with)?|duties included|tasked with|participated in|supported|part of)\b/i;

export function splitBullets(text) {
  return text.split(/\n+/).map(l => l.replace(/^\s*([-*•·▪◦]|\d+[.)])\s*/, "").trim()).filter(l => l.length > 0);
}

export function checkBullets(text) {
  const list = splitBullets(text);
  const out = [];
  if (!list.length) return out;
  const nums = arr => arr.map(i => "#" + (i + 1)).join(", ");
  const idx = fn => list.map((b, i) => fn(b) ? i : -1).filter(i => i >= 0);

  const withOutcome = idx(b => OUTCOME.test(b));
  const missing = list.map((_, i) => i).filter(i => !withOutcome.includes(i));
  const one = list.length === 1;
  out.push(missing.length === 0
    ? { ok: true, t: one ? "Your bullet shows an outcome" : `All ${list.length} bullets show an outcome`, d: one ? "It says what changed, not just what you did." : "Each one says what changed, not just what you did." }
    : { ok: false,
        t: one ? "Your bullet shows no outcome" : `${withOutcome.length} of ${list.length} bullets show an outcome`,
        d: `No result in ${nums(missing)}. If you have a true one, add what got faster, cheaper, fixed or shipped.` });

  const weak = idx(b => WEAK_START.test(b) && !OUTCOME.test(b));
  out.push(weak.length
    ? { ok: false, t: `${weak.length} bullet${weak.length > 1 ? "s start" : " starts"} with a task`, d: `${nums(weak)} ${weak.length > 1 ? "start" : "starts"} with a task, not something you achieved ("responsible for", "helped with", "involved in"). Start with what you did: led, wrote, cut, replaced.` }
    : { ok: true, t: "Bullets start with what you did", d: "None open with \"responsible for\", \"helped with\" or similar." });

  const long = idx(b => b.length > 220);
  if (long.length) out.push({ ok: false, t: `${long.length} long bullet${long.length > 1 ? "s" : ""}`, d: `${nums(long)} ${long.length > 1 ? "run" : "runs"} past 220 characters. Split ${long.length > 1 ? "them" : "it"} or cut to the result.` });

  out.push(...certBullets(list));
  const short = idx(b => b.length < 30);
  if (short.length) out.push({ ok: false, t: `${short.length} very short bullet${short.length > 1 ? "s" : ""}`, d: `${nums(short)} ${short.length > 1 ? "are" : "is"} under 30 characters. There's room to say what changed.` });

  return out;
}

const EN = new Set("the and to of in for with a an i my on at is are was i'm you your we our from by as that this it be have i've me".split(" "));
export function looksNonEnglish(text) {
  const nonLatin = (text.match(/[ऀ-෿؀-ۿЀ-ӿ぀-ヿ一-鿿가-힯]/g) || []).length;
  if (nonLatin > text.replace(/\s/g, "").length * 0.1) return true;
  const words = text.toLowerCase().match(/[a-zÀ-ɏ']+/g) || [];
  if (words.length < 8) return false;
  return words.filter(w => EN.has(w)).length / words.length < 0.06;
}

const BUL_RE = /^\s*([-*•·▪◦–]|\d+[.)])\s+/;
const HEADING_RE = /^(about|summary|profile|experience|work experience|employment|education|skills|key skills|certifications|licenses (&|and) certifications|projects|achievements|contact)\s*:?$/i;
export function parseProfile(text) {
  const lines = text.replace(/\r/g, "").split("\n");
  let i = 0; while (i < lines.length && !lines[i].trim()) i++;
  let headline = "";
  const first = (lines[i] || "").trim();
  if (first && !BUL_RE.test(lines[i]) && !HEADING_RE.test(first) && first.length <= 220 && !/[.!?]$/.test(first)) { headline = first; i++; }
  const about = [], bullets = []; let para = [], skipped = 0, inBullet = false;
  const lowerStart = s => /^[a-z]/.test(s);
  const plainLine = j => { const n = lines[j]; return n !== undefined && n.trim() && !BUL_RE.test(n) && !HEADING_RE.test(n.trim()) ? n.trim() : ""; };
  const flush = () => { if (para.length) { about.push(para.join(" ")); para = []; } };
  for (; i < lines.length; i++) {
    const raw = lines[i], t = raw.trim();
    if (BUL_RE.test(raw)) { flush(); bullets.push(t.replace(BUL_RE, "").trim()); inBullet = true; continue; }
    if (!t) { flush(); inBullet = false; continue; }
    if (HEADING_RE.test(t)) { flush(); skipped++; inBullet = false; continue; }
    if (inBullet && lowerStart(t)) { bullets[bullets.length - 1] += " " + t; continue; }
    inBullet = false;
    const wrapped = lowerStart(t) || lowerStart(plainLine(i + 1)) || (para.length > 0 && !/[.!?:]$/.test(para[para.length - 1]));
    if (t.length < 80 && !/[.!?]$/.test(t) && !wrapped && (bullets.length || about.length || para.length)) { flush(); skipped++; continue; }
    para.push(t);
  }
  flush();
  return { headline, about: about.join("\n\n"), bullets: bullets.join("\n"), bulletCount: bullets.length, skipped };
}

const NOUN_BEFORE = /\b(the|of|financial|operating|more|much|high|low|no|little|any|some|its|their|our|your|with|have|has|had)\s+$/i;
const SWAPS = [
  [/\bleverag(e|es|ed|ing)\b(?!\s+(?:buy-?outs?|finance|loans?|lending|debt|capital|ratios?|funds?|etfs?|positions?|trading|products?|recapitali[sz]ations?)\b)/gi, { e: "use", es: "uses", ed: "used", ing: "using" }],
  [/\butili[sz](e|es|ed|ing)\b/gi, { e: "use", es: "uses", ed: "used", ing: "using" }],
  [/\bspearhead(|s|ed|ing)\b/gi, { "": "lead", s: "leads", ed: "led", ing: "leading" }],
  [/\bempower(|s|ed|ing)\b/gi, { "": "help", s: "helps", ed: "helped", ing: "helping" }],
  [/\bdelv(e|es|ed|ing) into\b/gi, { e: "look at", es: "looks at", ed: "looked at", ing: "looking at" }],
  [/\bembark(|s|ed|ing) on\b/gi, { "": "start", s: "starts", ed: "started", ing: "starting" }]
];
const DROPS = [
  /\bin today['’]s (fast[- ]paced|ever[- ]changing|ever[- ]evolving|competitive|digital) (world|environment|landscape|market|age),?\s*/gi,
  /\s?\bin an? (fast[- ]paced|dynamic|ever[- ]changing|ever[- ]evolving|challenging) (environment|setting|world|workplace)\b/gi,
  /\s?\bwith (extensive|proven|vast|wide|wide-ranging) experience\b/gi,
  /\b(seamless|seamlessly|cutting[- ]edge|fast[- ]paced|ever[- ](changing|evolving)|transformative|unparalleled|meticulous|meticulously)\s+(?=\w)/gi
];
const ADJ = "(?:passionate(?!\\s+about)|results[- ]driven|highly motivated|self[- ]motivated|motivated|seasoned|dedicated|hard[- ]?working|detail[- ]oriented)";
const ADJ_WITH_ARTICLE = new RegExp("\\b(an?)\\s+(?:" + ADJ + "(?:\\s*,|\\s+and)?\\s+)+(?=([A-Za-z]))", "gi");
const ADJ_BARE = new RegExp("\\b" + ADJ + "(?:\\s*,|\\s+and)?\\s+(?=[A-Za-z])", "gi");
const SEGMENT_DROP = /^(team player|passionate about .+|hard[- ]?work(er|ing)|go[- ]getter|self[- ]starter|people person|results[- ]driven( professional)?|motivated individual|dedicated professional|detail[- ]oriented|excellent communication skills)$/i;

export function cleanText(text, isHeadline) {
  const changes = []; let t = text;
  const note = msg => { if (!changes.includes(msg)) changes.push(msg); };
  if (isHeadline) {
    const parts = t.split(/[|·•]/);
    if (parts.length > 1) {
      const kept = parts.filter(seg => { if (SEGMENT_DROP.test(seg.trim())) { note(`dropped "${seg.trim()}" from the headline`); return false; } return true; });
      if (kept.length < parts.length) t = kept.map(s => s.trim()).join(" · ");
    }
  }
  SWAPS.forEach(([re, map]) => { t = t.replace(re, (m, g, at, src) => { const r = map[(g || "").toLowerCase()]; if (!r || (/^leverage$/i.test(m) && NOUN_BEFORE.test(src.slice(Math.max(0, at - 12), at)))) return m; note(`"${m}" → "${r}"`); return /^[A-Z]/.test(m) ? r[0].toUpperCase() + r.slice(1) : r; }); });
  DROPS.forEach(re => { t = t.replace(re, m => { note(`removed "${m.trim().replace(/,$/, "")}"`); return /^\s*[A-Z]/.test(m) ? "\u0001" : ""; }); });
  t = t.replace(ADJ_WITH_ARTICLE, (m, art, next) => { note(`removed "${m.replace(/^\s*an?\s+/i, "").trim().replace(/\s*(,|and)$/i, "")}"`); const an = /[aeio]/i.test(next); const a = an ? "an" : "a"; return (art[0] === "A" ? a[0].toUpperCase() + a.slice(1) : a) + " "; });
  t = t.replace(ADJ_BARE, m => { note(`removed "${m.trim().replace(/\s*(,|and)$/i, "")}"`); return /^[A-Z]/.test(m) ? "\u0001" : ""; });
  const dashes = (t.match(/—/g) || []).length;
  if (dashes) { t = t.replace(/\s{0,4}—\s*/g, ", "); note(`${dashes} em dash${dashes > 1 ? "es" : ""} → comma${dashes > 1 ? "s" : ""}`); }
  if (changes.length) t = t.replace(/(^|[.!?]\s+|\n)A (?!one\b|once\b|eu|uni|use|usu)([aeioAEIO])/g, "$1An $2").replace(/\ba (?!one\b|once\b|eu|uni|use|usu)([aeioAEIO])/g, "an $1");
  t = t.replace(/(\u0001\s*)([a-z])/g, (m, s, b) => s + b.toUpperCase()).replace(/\u0001/g, "");
  t = t.replace(/[ \t]{2,}/g, " ").replace(/ ,/g, ",").replace(/,\s*,/g, ",").replace(/,\s*\./g, ".").replace(/\(\s*\)/g, "")
       .trim();
  return { text: t, changes };
}

export const EXTRA_SKILLS = ["stakeholder management","stakeholder engagement","requirements gathering","user stories","acceptance criteria","uat",
  "user acceptance testing","process mapping","bpmn","confluence","visio","change management","risk management","roadmap","backlog",
  "sprint","okrs","kpis","gdpr","iso 27001","cmdb","csm","hrsd","itom","grc","workflow","integration","rest","etl","dashboards",
  "reporting","vendor management","business case","gap analysis","data mapping","test cases","regression testing","incident management",
  "problem management","service catalogue","service catalog","now platform","flow designer","service portal","integrationhub",
  "update sets","business rules","virtual agent","performance analytics","service mapping","ui builder","mid server","sam pro","atf",
  "javascript","typescript","react","node.js","next.js",".net","c#","c++","ci/cd","a/b testing","docker","kubernetes","terraform",
  "nlp","computer vision","fine tuning","vector database","responsible ai","ai governance","bedrock","vertex ai","hugging face",
  "prompt design","automation","data analysis","data quality","facilitation","workshops","ms project","microsoft project",
  "stage gate","benefits realisation","raid log","pi planning","hazard log","dcb0129","dcb0160","fhir","looker","snowflake","dbt",
  "pandas","gpt-4","risk modelling","operational resilience","change advisory board"];
const SKILLS = [...new Set([...DOMAIN, ...EXTRA_SKILLS])];
export const ACR_STOP = new Set(["I","A","UK","US","USA","EU","CV","OK","IT","HR","TBC","ASAP","FTE","AM","PM","NB","ETC","UTC","GMT","JD","WFH","OTE","CEO","CTO","CFO","COO","VP","AND","THE","OR","TO","OF","IN","ON","FOR","WE","YOU","OUR","ID","DE","PLC","LTD","INC","LLC","GBP","USD","EUR","INR","Q1","Q2","Q3","Q4","FAQ","NEW","ALL","PO","BA","MS","SME","SMES","FTC","PTO","NET"]);
const reEsc = w => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const termRe = t => new RegExp("(^|[^a-z0-9])" + reEsc(t.toLowerCase()) + "(?=[^a-z0-9]|$)", "g");
const countIn = (text, t) => ((CASED[t] ? text : " " + text.toLowerCase() + " ").match(CASED[t] || termRe(t)) || []).length;
const original = (text, t) => { const m = (CASED[t] ? new RegExp(CASED[t].source) : new RegExp("(^|[^a-z0-9])(" + reEsc(t) + ")(?=[^a-z0-9]|$)", "i")).exec(text); return m ? m[2] : t; };
export const VENDOR = /^(adobe|microsoft|ms|google|aws|azure|amazon|apple|salesforce|oracle|sap|atlassian)\s+/;
const variants = k => {
  const v = [k, k + "s", k + "es"];
  if (k.endsWith("ies")) v.push(k.slice(0, -3) + "y");
  if (k.endsWith("y")) v.push(k.slice(0, -1) + "ies");
  if (k.endsWith("s")) v.push(k.slice(0, -1));
  if (VENDOR.test(k)) v.push(k.replace(VENDOR, ""));
  return v;
};
const presentIn = (text, k) => variants(k).some(v => countIn(text, v) > 0);
const HEAD_WORDS = new Set(["SKILLS","ROLE","ABOUT","BENEFITS","OVERVIEW","SUMMARY","EXPERIENCE","DUTIES","ESSENTIAL","DESIRABLE","SALARY","LOCATION","PURPOSE","PERKS"]);
const isHeading = l => { const t = l.trim().replace(/:$/, ""); return /^[A-Z][A-Z' -]*[A-Z]$/.test(t) && (/\s/.test(t) || HEAD_WORDS.has(t)); };

export function matchAd(ad, me) {
  const terms = new Map();
  SKILLS.forEach(t => { const n = countIn(ad, t); if (n) terms.set(t.toLowerCase(), n); });
  (ad.split("\n").filter(l => !isHeading(l)).join("\n").match(/\b[A-Z][A-Z0-9&+#]{1,9}(?:\/[A-Z][A-Z0-9]{0,9})?s?\b/g) || []).forEach(a => {
    const base = /[A-Z0-9]s$/.test(a) ? a.slice(0, -1) : a;
    if (ACR_STOP.has(base) || base.length < 2) return;
    const k = base.toLowerCase(); if (!terms.has(k) && terms.size < 200) terms.set(k, countIn(ad, k) + countIn(ad, k + "s"));
  });
  [...terms.keys()].forEach(k => {
    if (k.endsWith("s") && terms.has(k.slice(0, -1))) { terms.set(k.slice(0, -1), terms.get(k.slice(0, -1)) + terms.get(k)); terms.delete(k); }
  });
  const keys = [...terms.keys()];
  keys.forEach(k => { if (keys.some(o => o !== k && termRe(k).test(" " + o + " ") && terms.get(o) >= terms.get(k))) terms.delete(k); });
  const have = [], miss = [], seen = new Map();
  const has = k => { if (!seen.has(k)) seen.set(k, presentIn(me, k)); return seen.get(k); };
  [...terms.entries()].sort((x, y) => y[1] - x[1]).forEach(([k, n]) => {
    const item = { label: original(ad, k), n };
    (has(k) ? have : miss).push({ ...item, key: k });
  });
  const groups = [], allKeys = [...terms.keys()];
  ad.split(/[.;:\n()]/).filter(s => /\bor\b/i.test(s)).slice(0, 60).forEach(seg => {
    const low = " " + seg.toLowerCase() + " ", spans = [];
    allKeys.forEach(k => { const re = termRe(k); let m; while ((m = re.exec(low)) !== null) spans.push({ k, s: m.index + m[1].length, e: m.index + m[0].length }); });
    if (spans.length < 2) return;
    spans.sort((x, y) => x.s - y.s);
    const gap = (from, to) => (low.slice(from, to).match(/[a-z0-9]+/g) || []).length;
    const orRe = /[^a-z0-9]or(?=[^a-z0-9])/g; let o, prev = null;
    while ((o = orRe.exec(low)) !== null) {
      const at = o.index + 1, after = at + 2;
      const right = spans.find(sp => sp.s >= after);
      let i = spans.length - 1; while (i >= 0 && spans[i].e > at) i--;
      if (!right || i < 0 || gap(after, right.s) > 2 || gap(spans[i].e, at) > 2) { prev = null; continue; }
      const g = new Set([spans[i].k, right.k]);
      while (i > 0 && /^[\s,\/]*$/.test(low.slice(spans[i - 1].e, spans[i].s))) { i--; g.add(spans[i].k); }
      if (prev && [...g].some(k => prev.has(k))) g.forEach(k => prev.add(k)); else { groups.push(g); prev = g; }
    }
  });
  const covered = new Set();
  groups.forEach(g => { if ([...g].some(has)) g.forEach(k => covered.add(k)); });
  const alt = miss.filter(m => covered.has(m.key));
  return { have, miss: miss.filter(m => !covered.has(m.key)), alt, total: terms.size };
}

export const NOT_BUILT = /^\s*(i\s+)?((have|just|only)\s+)*(nothing|not yet|none|did not|didn't|haven't|have not|watched|studied|revised|passed the (quiz|exam|test))\b/i;

const str = v => (typeof v === "string" ? v : "");
const shape = (r, scope) => ({ ok: !!r.ok, scope: r.scope || scope, title: r.t, detail: r.d, ...(r.tip ? { tip: true } : {}) });

export function runChecks(h, a, bl, cv) {
  let all = [];
  if (looksNonEnglish([h, a, bl].join(" ")))
    all.push({ ok: false, scope: "Note", t: "This may not be in English", d: "The checker only understands English, so results for other languages (or mixed text) will be unreliable." });
  if (h) all = all.concat(checkHeadline(h).map(r => ({ ...r, scope: "Headline" })), wordChecks(h, "Headline"));
  if (a) all = all.concat(cv ? [] : checkAbout(a).map(r => ({ ...r, scope: "About" })), wordChecks(a, cv ? "Summary" : "About"));
  if (bl) all = all.concat(checkBullets(bl).map(r => ({ ...r, scope: "Bullets" })), wordChecks(bl, "Bullets"));
  const rank = r => (r.ok ? (r.tip ? 1 : 2) : 0);
  all.sort((x, y) => rank(x) - rank(y));
  return all;
}

const CV_EMAIL = /[A-Z0-9._%+-]+@[A-Z0-9-]+(?:\.[A-Z0-9-]+)+/i;
const cvPhone = text => (text.match(/\+?\d[\d\s().-]{7,17}\d/g) || []).some(m => m.replace(/\D/g, "").length >= 9);
const CV_HEADS = /^(?:(?:work|professional|relevant) experience|experience|(?:employment|work|career) history|employment|education|qualifications|(?:(?:key|core|technical) )?skills)\s*:?$/im;

export function isCv(text) {
  const t = str(text);
  if ([CV_EMAIL.test(t), cvPhone(t), CV_HEADS.test(t)].filter(Boolean).length < 2) return false;
  const first = t.split("\n").find(l => l.trim()) || "";
  return !(/[|·•]| at /.test(first) && !CV_EMAIL.test(first) && !cvPhone(first));
}

export function checkProfile({ text, headline, about, bullets } = {}) {
  let parsed = { headline: "", about: "", bullets: "" };
  const cv = isCv(str(text));
  if (str(text).trim()) {
    const pr = parseProfile(str(text).trim());
    parsed = cv
      ? { headline: "", about: pr.about.split(/\n{2,}/).filter(part => part.length > 140 || !/@|\d[\d\s().-]{7,}\d/.test(part)).join("\n\n"), bullets: pr.bullets }
      : { headline: pr.headline, about: pr.about, bullets: pr.bullets };
  }
  if (typeof headline === "string") parsed.headline = headline;
  if (typeof about === "string") parsed.about = about;
  if (typeof bullets === "string") parsed.bullets = bullets;
  const h = parsed.headline.trim(), a = parsed.about.trim(), bl = parsed.bullets.trim();
  const all = (h || a || bl) ? runChecks(h, a, bl, cv) : [];
  const flaggedPhrases = [...new Set([h, a, bl].filter(Boolean).flatMap(x => { const f = flagged(x); return [...f.buzz, ...f.ai]; }))];
  const checks = all.map(r => shape(r));
  const passed = checks.filter(c => c.ok && !c.tip).length;
  return { checks, passed, total: checks.filter(c => !c.tip).length, flaggedPhrases, parsed, cv };
}

export function cleanUp({ text, isHeadline } = {}) {
  return cleanText(str(text), !!isHeadline);
}

export function matchJobAd({ jobAd, profileText } = {}) {
  const ad = str(jobAd).trim(), me = str(profileText).trim();
  const { have, miss, alt, total } = matchAd(ad, me);
  const notes = [`It recognised ${total} skill${total === 1 ? "" : "s"} or acronym${total === 1 ? "" : "s"} in this ad, from a fixed list. It can miss skills that aren't on that list, so read the ad yourself too.`];
  if (alt.length) notes.push(`Not listed as missing because the ad accepts one of several options and you already have one: ${alt.map(x => x.label).join(", ")}.`);
  if (looksNonEnglish(ad)) notes.push("This ad may not be in English; the matcher only understands English.");
  return {
    missing: miss.map(m => ({ term: m.label, count: m.n })),
    present: have.map(m => ({ term: m.label, count: m.n })),
    alternativesSatisfied: alt.map(m => m.label),
    recognisedCount: total,
    notes
  };
}

export function buildHeadline({ role, toolOrField, outcome } = {}) {
  const headline = [str(role), str(toolOrField), str(outcome)].map(v => v.trim().replace(/[\s.,;:]+$/, "")).filter(Boolean).join(" · ");
  const checks = headline ? runChecks(headline, "", "").map(r => shape(r)) : [];
  return { headline, length: headline.length, overLimit: headline.length > 220, checks };
}

const YEARS = /\b\d{1,2}\+?\s*(?:years?|yrs?)\b/i;
const YEARS_BODY = /\b\d{1,2}\+?\s*(?:years?|yrs?)(?:(?:['’]|\s+of)?\s+experience)?(?:\s+(?:in|across)\s+[A-Z][\w&-]*(?:(?:,|\s+and|\s+&)?\s+[A-Z][\w&-]*){0,3})?/;
const CRED_SRC = "\\b(?:PSM ?I{1,3}|PSPO ?I{0,3}|CSM|CSPO|PMP|CAPM|PRINCE2(?: (?:Practitioner|Foundation))?|ITIL(?: ?v?\\d)?(?: Foundation)?|ISTQB|CISSP|CCNA|ACCA|CIMA|CFA|CIPD|(?:[A-Z][\\w+#.]+\\s+){1,3}[Cc]ertified(?:\\s+[A-Z][\\w+#.]*){0,3})(?![A-Za-z0-9])";
const CRED_ONE = new RegExp(CRED_SRC);

export function suggestHeadlineList(text) {
  const raw = text.replace(/\r/g, "").trim();
  const oneLine = !/\n/.test(raw);
  const pr = parseProfile(raw);
  const headline = pr.headline || (oneLine ? raw : "");
  const body = oneLine ? "" : [pr.about, pr.bullets].filter(Boolean).join("\n");
  const sep = /\|/.test(headline) ? " | " : " · ";
  const tidy = s => cleanText(s, false).text.replace(/^[\s,;:·|•]+|[\s.,;:·|•]+$/g, "");
  const has = (s, list) => find(s, list).length > 0;
  const empty = s => { const f = flagged(s); return f.buzz.length > 0 || f.ai.length > 0 || SEGMENT_DROP.test(s); };
  const facts = { role: "", proof: [], cred: [], years: [], field: [], other: [] };
  const kindOf = s => YEARS.test(s) ? "years"
    : CERT.test(s) || CRED_ONE.test(s) ? "cred"
    : /\d/.test(s) || OUTCOME.test(s) ? "proof"
    : has(s, DOMAIN) || /\b[A-Z]{2,}\b/.test(s) ? "field" : "other";
  const segs = headline ? headline.split(/\s*[|·•]\s*/).map(tidy).filter(Boolean) : [];
  segs.forEach(s => {
    if (empty(s)) return;
    if (!facts.role && has(s, ROLES) && !YEARS.test(s)) { const r = s.replace(/\s+(?:at|@)\s+.*$/i, ""); facts.role = has(r, ROLES) ? r : s; return; }
    facts[kindOf(s)].push(s);
  });
  if (body) {
    if (!facts.role) {
      const line = raw.split("\n").map(l => l.trim()).find(l => l && l !== headline && l.length <= 60 && !/[.!?]$/.test(l) && !BUL_RE.test(l) && has(l, ROLES));
      const part = line ? line.split(/\s*(?:,|\||·|•|\s[-–]\s|\s+(?:at|@)\s+)\s*/).find(p => has(p, ROLES)) : "";
      if (part && !empty(part)) facts.role = tidy(part);
    }
    const known = () => [facts.role, ...facts.proof, ...facts.cred, ...facts.years, ...facts.field, ...facts.other].join(" \n ").toLowerCase();
    const sentences = pr.about.replace(/([.!?])\s+/g, "$1\n").split(/\n+/);
    const proof = [...splitBullets(pr.bullets), ...sentences].map(tidy)
      .filter(l => l.length >= 15 && l.length <= 80 && /\d/.test(l) && OUTCOME.test(l) && !YEARS.test(l) && !WEAK_START.test(l) && !CERT.test(l) && !empty(l) && !known().includes(l.toLowerCase()));
    facts.proof.push(...proof.slice(0, 2));
    const creds = [...new Set(body.match(new RegExp(CRED_SRC, "g")) || [])].filter(c => !known().includes(c.toLowerCase())).slice(0, 3);
    if (creds.length) facts.cred.push(creds.join(", "));
    if (!facts.years.length) { const y = YEARS_BODY.exec(body); if (y && /experience|\s(?:in|across)\s/.test(y[0])) facts.years.push(y[0]); }
    const lower = body.toLowerCase();
    const tools = find(body, DOMAIN).map(w => {
      const re = new RegExp("(^|[^A-Za-z])(" + reEsc(w) + ")(?=[^A-Za-z]|$)", "gi");
      const hits = [...body.matchAll(re)].map(m => m[2]);
      return { w, shown: hits.find(h => /[A-Z]/.test(h)) || "", n: hits.length, at: lower.indexOf(w) };
    }).filter(t => t.shown && !known().includes(t.w)).sort((a, b) => b.n - a.n || a.at - b.at).slice(0, 3).map(t => t.shown);
    if (tools.length) facts.field.push(tools.join(", "));
  }
  if (!facts.role) return { list: [], need: "role" };
  const build = (order, max, each) => {
    const out = [facts.role];
    order.forEach(k => facts[k].slice(0, each).forEach(s => { if (out.length < max && (out.join(sep) + sep + s).length <= 220) out.push(s); }));
    return out;
  };
  const plans = [
    ["Proof first", ["proof", "cred", "years", "field", "other"], 5, 9],
    ["Certificates first", facts.cred.length ? ["cred", "years", "proof", "field", "other"] : null, 5, 9],
    ["Search terms first", ["field", "years", "cred", "proof", "other"], 5, 9],
    ["Short", ["proof", "cred", "field", "years", "other"], 3, 1]
  ];
  const norm = s => s.split(/\s*[|·•]\s*/).join("|").toLowerCase();
  const seen = new Set(headline ? [norm(headline)] : []);
  const list = [];
  plans.forEach(([label, order, max, each]) => {
    if (!order) return;
    const partsOut = build(order, max, each);
    const t = partsOut.join(sep);
    if (partsOut.length < 2 || seen.has(norm(t))) return;
    seen.add(norm(t));
    const fails = [...checkHeadline(t), ...wordChecks(t, "Headline")].filter(c => !c.ok).length;
    list.push({ label, text: t, fails });
  });
  return { list, need: list.length ? "" : "more" };
}

export function suggestHeadlines({ text } = {}) {
  const t = str(text).trim();
  if (!t) return { suggestions: [], note: "Give the current headline or the whole profile." };
  const { list, need } = suggestHeadlineList(t);
  const note = need === "role" ? "No job title found. Put the role you do, or the one you want, on the first line."
    : need === "more" ? "There is nothing to reorder yet. Add the About section or experience bullets, or a tool, certificate or result."
    : "These only reorder and trim the text given, so check each one is still true before using it.";
  return { suggestions: list.map(s => ({ label: s.label, headline: s.text, length: s.text.length, toFix: s.fails })), note };
}

export function certificateProof({ certificateName, issuer, whatYouBuilt, result } = {}) {
  const tidy = v => str(v).trim().replace(/[\s.,;:]+$/, "");
  const trimDot = v => str(v).trim().replace(/[.\s]+$/, "");
  const cap = v => v.charAt(0).toUpperCase() + v.slice(1);
  const nm = tidy(certificateName), is = tidy(issuer);
  const licenseEntry = nm ? (is ? `${nm}, issued by ${is}` : nm) : "";
  const parts = [trimDot(whatYouBuilt), trimDot(result)].filter(Boolean).map(cap);
  const bullet = parts.length ? parts.join(". ") + "." : "";
  const notBuilt = !!str(whatYouBuilt).trim() && NOT_BUILT.test(str(whatYouBuilt));
  const noVerb = !notBuilt && /^\s*(?:a|an|the|my|our|their|this|that|some|one|two|three|\d)\b/i.test(str(whatYouBuilt));
  const warning = notBuilt
    ? "This describes studying, not something you built or changed. That's fine, but it isn't a bullet yet. Keep the certificate under Licenses & certifications until you've used it on something real."
    : noVerb
      ? "Start the bullet with what you did, such as Built, Set up, Cut or Trained. These are your words as given; add the verb that is true."
      : null;
  return { licenseEntry, bullet, warning };
}

const ATS_HEADS = [
  ["Experience", /^(?:(?:work|professional|relevant) experience|experience|(?:employment|work|career) history|employment)$/i],
  ["Education", /^(?:education|education (?:and|&) (?:training|qualifications)|academic (?:background|qualifications)|qualifications)$/i],
  ["Skills", /^(?:(?:key|core|technical|professional) )?(?:skills|competencies)(?: (?:and|&) [a-z]+)?$/i]
];
const ATS_MONTH = "(?:jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*\\.?";
const ATS_DATE = "(?:(?:" + ATS_MONTH + "\\s+|\\d{1,2}[/.])?(?:19|20)\\d{2})";
const ATS_RANGE = new RegExp(ATS_DATE + "\\s*(?:-|–|—|to|until)\\s*(?:" + ATS_DATE + "|present|current|now|date|ongoing)", "gi");

export function atsScan(cv) {
  const out = [], add = (ok, t, d) => out.push({ ok, t, d });
  const lines = cv.split("\n"), full = lines.map(l => l.trim()).filter(Boolean);
  const words = (cv.match(/\S+/g) || []).length;
  const email = /[A-Z0-9._%+-]+@[A-Z0-9-]+(?:\.[A-Z0-9-]+)+/i.test(cv);
  const phone = (cv.match(/\+?\d[\d\s().-]{7,17}\d/g) || []).some(m => { const n = m.replace(/\D/g, "").length; return n >= 9 && n <= 15; });
  add(email, email ? "Email address found" : "No email address in the text", email ? "It copied across as plain text, so software can read it." : "If your CV has one, it may sit in a header, footer, text box or image, which often do not copy. Put it in the main body near the top.");
  add(phone, phone ? "Phone number found" : "No phone number in the text", phone ? "It copied across as plain text." : "If your CV has one, it may sit in a header, footer or text box. Put it in the main body near the top.");
  if (full.length && /^(?:curriculum vitae|cv|r[eé]sum[eé])$/i.test(full[0].replace(/[^a-zé ]/gi, "").trim()))
    add(false, "The first line is a title, not your name", `It starts with "${full[0].slice(0, 40)}". Some systems take the first line as your name, so put your name there.`);
  const heads = full.map(l => l.replace(/^[\s#*•·\-–]+|[\s:*_]+$/g, "")).filter(l => l.length < 40);
  const found = ATS_HEADS.filter(([, re]) => heads.some(h => re.test(h))).map(([n]) => n);
  ATS_HEADS.forEach(([n]) => {
    if (!found.includes(n)) add(false, `No plain "${n}" heading`, `Software sorts a CV into sections by looking for standard headings on a line of their own. Use a plain one such as "${n === "Experience" ? "Work experience" : n}".`);
  });
  if (found.length) add(true, `Standard heading${found.length === 1 ? "" : "s"} found: ${found.join(", ")}`, "Each sits on a line of its own, where software looks for it.");
  const ranges = (cv.match(ATS_RANGE) || []).length;
  add(ranges > 0, ranges ? `${ranges} job date range${ranges === 1 ? "" : "s"} in a standard form` : "No job dates in a form software reads", ranges ? "Dates like \"Mar 2021 - Present\" let software work out how long you held each job." : "Give each job a start and an end, like \"Mar 2021 - Present\" or \"2019 - 2023\", on the same line.");
  if (words < 150) add(false, `Only ${words} word${words === 1 ? "" : "s"} came through`, "That is short for a whole CV. Check that everything copied: text in text boxes, tables and images often does not.");
  else add(true, `${words} words came through`, "Compare the box with your CV to make sure nothing is missing or out of order.");
  const broken = (cv.match(/[\uFFFD\uE000-\uF8FF\u25A1]/g) || []).length;
  if (broken) add(false, `${broken} unreadable character${broken === 1 ? "" : "s"}`, "These usually come from icons or a symbol font. Software sees a blank or a box, so replace them with plain words such as \"Email:\" or \"Phone:\".");
  const lig = (cv.match(/[\uFB00-\uFB06]/g) || []).length;
  if (lig) add(false, `${lig} joined letter pair${lig === 1 ? "" : "s"} (such as \uFB01 or \uFB02)`, "The font has fused two letters into one character, so a search for a word like \"office\" can miss it. Switch the font or turn ligatures off, then export again.");
  const fancy = lines.filter(l => /^\s*[\u27A2\u27A4\u25BA\u25B6\u2713\u2714\u2756\u25C6\u25A0\u25CF\u25CB\u2666\u2605\u2606\u2192\u21D2\u00BB\u2794\u2611]/.test(l)).length;
  if (fancy) add(false, `${fancy} line${fancy === 1 ? "" : "s"} with decorative bullet symbols`, "Arrows, ticks and diamonds can turn into stray characters in some systems. Use a plain round bullet or a hyphen.");
  const spaced = cv.match(/(?:^|\s)((?:[A-Za-z] ){4,}[A-Za-z])(?=\s|$)/);
  if (spaced) add(false, "Letter-spaced text", `"${spaced[1].slice(0, 30)}" reads as separate letters, not a word. Type the word normally and add spacing with the font settings instead.`);
  const cols = lines.filter(l => /\S(?:\t+| {4,})\S/.test(l)).length;
  if (cols >= 3) add(false, `${cols} lines look like a table or columns`, "Wide gaps or tabs inside a line usually mean a table or a two-column layout. Software can read across the columns and mix the two sides up. A single column is safest.");
  if (!broken && !lig && !fancy && !spaced && cols < 3) add(true, "No layout or character problems in the text", "No symbol-font characters, joined letters, letter-spaced words or column gaps.");
  if (looksNonEnglish(cv)) add(false, "This may not be in English", "The scanner only understands English headings and dates, so results for other languages will be unreliable.");
  return out;
}

export function scanCv({ text } = {}) {
  const cv = str(text).trim();
  const rows = cv ? atsScan(cv).sort((x, y) => x.ok - y.ok).map(r => ({ ok: r.ok, title: r.t, detail: r.d })) : [];
  return { toFix: rows.filter(r => !r.ok), passed: rows.filter(r => r.ok) };
}
