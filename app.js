const STORAGE_KEY = "romany_sgr_state_v1";

const BUILTIN_LESSON_1 = {
  id: "lesson1",
  title: "Μάθημα 1: Άρθρα και Ουσιαστικά",
  theory: {
    subtitle: "Διάβασε πρώτα τους κανόνες και τα παραδείγματα και μετά προχώρα στις ασκήσεις.",
    sections: [
      {
        heading: "Οριστικό Άρθρο",
        paragraphs: [
          "Η γλώσσα Ρομανί έχει 2 γένη: αρσενικό και θηλυκό. Δεν έχει ουδέτερο.",
          "Συνεπώς, τα ουσιαστικά είναι ή αρσενικά ή θηλυκά.",
		  "Το Οριστικό άρθρο στην ονομαστική πτώση στη Ρομανί είναι:"
        ],
        table: {
          headers: ["Πτώση / Αριθμός", "Αρσενικά", "Θηλυκά"],
          rows: [
            ["Ονομαστική — Ενικός", "ο", "ι"],
            ["Ονομαστική — Πληθυντικός", "ο", "ο"]
          ]
		}
        },
		{
			heading: "",
		paragraphs: [
          "Στις πλάγιες πτώσεις (δηλαδή σε όλες τις πτώσεις εκτός της Ονομαστικής), το οριστικό άρθρο είναι πάντα <b>ι</b>.",
          "Σημείωση: οι πλάγιες πτώσεις στη Ρομανί γλώσσα είναι η Γενική (του/της), η Αιτιατική (τον/την/το), η Δοτική, η Τοπική, η Αφαιρετική και η Οργανική."
        ]
		},
      {
        heading: "Αόριστο Άρθρο",
        paragraphs: [
          "Το Αόριστο Άρθρο στη Ρομανί, όπως και στην Ελληνική, είναι το ίδιο με το αριθμητικό <b>εκ</b> (=ένας/μία).",
          "Μερικές γλώσσες, όπως η Αγγλική, έχουν ξεχωριστό αόριστο άρθρο. Η Αγγλική έχει το a. Π.χ. ενώ στην Αγγλική λέμε «a boy» (με αόριστο άρθρο) και «one boy» (με αριθμητικό), στην Ρομανί έχουμε μόνο «εκ τσαβό», όπως και στην Ελληνική μόνο «ένα παιδί»."
        ]
      },
      {
        heading: "Ουσιαστικά & Πληθυντικός",
        bullets: [
          "Ενικός: Μαθαίνεις κάθε ουσιαστικό μαζί με το άρθρο του.",
          "Αρσενικά που ο ενικός τους λήγει σε -ό: Πληθυντικός λήγει σε -έ. <br>Π.χ. ο ματσό (=το ψάρι)  → ο ματσέ (=τα ψάρια).",
          "Υπόλοιπα αρσενικά: Πληθυντικός λήγει σε -ά. <br>Π.χ. ο πανί (=το νερό) → ο πανιά (=τα νερά).",
          "Θηλυκά: Πληθυντικός λήγει σε -ά ή -ιά. <br>Π.χ. ι τσάι (=το κορίτσι) → ο τσαϊά (=τα κορίτσια).",
          "Στα ουσιαστικά που δηλώνουν ενέργεια / κατάσταση / ιδιότητα και στον Ενικό λήγουν σε -ιπέ: Πληθυντικός λήγει σε -ίματα. <br>Π.χ. ο μουνταριπέ (=ο σκοτωμός) → ο μουνταρίματα (οι σκοτωμοί), <br>ο πασλιπέ (=η αρρώστια) → ο πασλίματα (=οι αρρώστιες), <br>ο νασφαλιπέ (=η αρρώστια) → ο νασφαλίματα (=οι αρρώστιες), <br>ι γκουλντιπέ (=η γλύκα) → ο γκουλντίματα (=οι γλύκες).",
          "Ελληνικά ουσιαστικά: Διατηρούν τις καταλήξεις τους. <br>Π.χ. ο γιατρός → ο γιατροί, η μελέτη → ο μελέτες."
        ]
      }
    ]
  },
  sets: {
    set1: {
      id: "set1",
      title: "1. Επιλογή Οριστικού Άρθρου (Ονομαστική)",
      instruction: "Επιλέξτε το σωστό οριστικό άρθρο στην ονομαστική στις επόμενες λέξεις.",
      mode: "article",
      items: [
        { romany: "κχερ", gender: "αρσενικό", meaning: "σπίτι", answer: "ο", wrong: ["ι"], note: "αρσενικό ουσιαστικό, ονομαστική πτώση, ενικός αριθμός." },
        { romany: "κχερά", gender: "αρσενικό", meaning: "σπίτια", answer: "ο", wrong: ["ι"], note: "αρσενικό ουσιαστικό, ονομαστική πτώση, πληθυντικός αριθμός." },
        { romany: "μολ", gender: "θηλυκό", meaning: "κρασί", answer: "ι", wrong: ["ο"], note: "θηλυκό ουσιαστικό, ονομαστική πτώση, ενικός αριθμός." },
        { romany: "μολιά", gender: "θηλυκό", meaning: "κρασιά", answer: "ο", wrong: ["ι"], note: "θηλυκό ουσιαστικό, ονομαστική πτώση, πληθυντικός αριθμός." },
        { romany: "πφραλ", gender: "αρσενικό", meaning: "αδελφός", answer: "ο", wrong: ["ι"], note: "αρσενικό ουσιαστικό, ονομαστική πτώση, ενικός αριθμός." },
        { romany: "πφραλά", gender: "αρσενικό", meaning: "αδελφοί", answer: "ο", wrong: ["ι"], note: "αρσενικό ουσιαστικό, ονομαστική πτώση, πληθυντικός αριθμός." },
        { romany: "πφεν", gender: "θηλυκό", meaning: "αδελφή", answer: "ι", wrong: ["ο"], note: "θηλυκό ουσιαστικό, ονομαστική πτώση, ενικός αριθμός." },
        { romany: "πφενιά", gender: "θηλυκό", meaning: "αδελφές", answer: "ο", wrong: ["ι"], note: "θηλυκό ουσιαστικό, ονομαστική πτώση, πληθυντικός αριθμός." },
        { romany: "ματσό", gender: "αρσενικό", meaning: "ψάρι", answer: "ο", wrong: ["ι"], note: "αρσενικό ουσιαστικό, ονομαστική πτώση, ενικός αριθμός." },
        { romany: "ματσέ", gender: "αρσενικό", meaning: "ψάρια", answer: "ο", wrong: ["ι"], note: "αρσενικό ουσιαστικό, ονομαστική πτώση, πληθυντικός αριθμός." },
        { romany: "πανί", gender: "αρσενικό", meaning: "νερό", answer: "ο", wrong: ["ι"], note: "αρσενικό ουσιαστικό, ονομαστική πτώση, ενικός αριθμός." },
        { romany: "πανιά", gender: "αρσενικό", meaning: "νερά", answer: "ο", wrong: ["ι"], note: "αρσενικό ουσιαστικό, ονομαστική πτώση, πληθυντικός αριθμός." },
        { romany: "τσάι", gender: "θηλυκό", meaning: "κορίτσι", answer: "ι", wrong: ["ο"], note: "θηλυκό ουσιαστικό, ονομαστική πτώση, ενικός αριθμός." },
        { romany: "τσαϊά", gender: "θηλυκό", meaning: "κορίτσια", answer: "ο", wrong: ["ι"], note: "θηλυκό ουσιαστικό, ονομαστική πτώση, πληθυντικός αριθμός." },
        { romany: "σικλιαριπέ", gender: "αρσενικό", meaning: "δίδαγμα, διδασκαλία", answer: "ο", wrong: ["ι"], note: "αρσενικό ουσιαστικό, ονομαστική πτώση, ενικός αριθμός." },
        { romany: "σικλιαρίματα", gender: "αρσενικό", meaning: "διδάγματα, διδασκαλίες", answer: "ο", wrong: ["ι"], note: "αρσενικό ουσιαστικό, ονομαστική πτώση, πληθυντικός αριθμός." },
        { romany: "τσσαβό", gender: "αρσενικό", meaning: "αγόρι, γιος, παιδί", answer: "ο", wrong: ["ι"], note: "αρσενικό ουσιαστικό, ονομαστική πτώση, ενικός αριθμός." },
        { romany: "τσσαβέ", gender: "αρσενικό", meaning: "αγόρια, γιοι, παιδία", answer: "ο", wrong: ["ι"], note: "αρσενικό ουσιαστικό, ονομαστική πτώση, πληθυντικός αριθμός." },
        { romany: "μελέτη", gender: "θηλυκό", meaning: "μελέτη", answer: "η", wrong: ["ο"], note: "θηλυκό ουσιαστικό, ονομαστική πτώση, ενικός αριθμός." },
        { romany: "μελέτες", gender: "θηλυκό", meaning: "μελέτες", answer: "ο", wrong: ["ι", "οι"], note: "θηλυκό ουσιαστικό, ονομαστική πτώση, πληθυντικός αριθμός." },
        { romany: "αμάλ", gender: "αρσενικό", meaning: "φίλος", answer: "ο", wrong: ["ι"], note: "αρσενικό ουσιαστικό, ονομαστική πτώση, ενικός αριθμός." },
        { romany: "αμαλά", gender: "αρσενικό", meaning: "φίλοι", answer: "ο", wrong: ["ι"], note: "αρσενικό ουσιαστικό, ονομαστική πτώση, πληθυντικός αριθμός." },
        { romany: "αμαλίν", gender: "θηλυκό", meaning: "φίλη", answer: "ι", wrong: ["ο"], note: "θηλυκό ουσιαστικό, ονομαστική πτώση, ενικός αριθμός." },
        { romany: "αμαλινά", gender: "θηλυκό", meaning: "φίλες", answer: "ο", wrong: ["ι"], note: "θηλυκό ουσιαστικό, ονομαστική πτώση, πληθυντικός αριθμός." },
        { romany: "τζενό", gender: "αρσενικό", meaning: "άνθρωπος", answer: "ο", wrong: ["ι"], note: "αρσενικό ουσιαστικό, ονομαστική πτώση, ενικός αριθμός." },
        { romany: "τζενέ", gender: "αρσενικό", meaning: "άνθρωποι", answer: "ο", wrong: ["ι"], note: "αρσενικό ουσιαστικό, ονομαστική πτώση, πληθυντικός αριθμός." },
        { romany: "γκοντί", gender: "θηλυκό", meaning: "μυαλό", answer: "ι", wrong: ["ο"], note: "θηλυκό ουσιαστικό, ονομαστική πτώση, ενικός αριθμός." },
        { romany: "γκοντιά", gender: "θηλυκό", meaning: "μυαλά", answer: "ο", wrong: ["ι"], note: "θηλυκό ουσιαστικό, ονομαστική πτώση, πληθυντικός αριθμός." },
        { romany: "γκι", gender: "αρσενικό", meaning: "καρδιά", answer: "ο", wrong: ["ι"], note: "αρσενικό ουσιαστικό, ονομαστική πτώση, ενικός αριθμός." },
        { romany: "γκιά", gender: "αρσενικό", meaning: "καρδιές", answer: "ο", wrong: ["ι"], note: "αρσενικό ουσιαστικό, ονομαστική πτώση, πληθυντικός αριθμός." },
        { romany: "γκιλί", gender: "θηλυκό", meaning: "τραγούδι", answer: "ι", wrong: ["ο"], note: "θηλυκό ουσιαστικό, ονομαστική πτώση, ενικός αριθμός." },
        { romany: "γκιλιά", gender: "θηλυκό", meaning: "τραγούδια", answer: "ο", wrong: ["ι"], note: "θηλυκό ουσιαστικό, ονομαστική πτώση, πληθυντικός αριθμός." }
      ]
    },
    set2: {
      id: "set2",
      title: "2. Επιλογή Σημασίας",
      instruction: "Επιλέξτε τη σωστή σημασία στις επόμενες λέξεις.",
      mode: "meaning",
      items: [
        { romany: "ο κχερ", gender: "αρσενικό", answer: "το σπίτι", wrong: ["τα σπίτια", "το κρασί"] },
        { romany: "ο κχερά", gender: "αρσενικό", answer: "τα σπίτια", wrong: ["το σπίτι", "το κρασί"] },
        { romany: "ι μολ", gender: "θηλυκό", answer: "το κρασί", wrong: ["τα σπίτια"] },
        { romany: "ο μολιά", gender: "θηλυκό", answer: "τα κρασιά", wrong: ["το κρασί"] },
        { romany: "ο πφραλ", gender: "αρσενικό", answer: "ο αδελφός", wrong: ["τα σπίτια", "το κρασί", "οι αδελφοί"] },
        { romany: "ο πφραλά", gender: "αρσενικό", answer: "οι αδελφοί", wrong: ["το σπίτι", "το κρασί", "ο αδελφός"] },
        { romany: "ι πφεν", gender: "θηλυκό", answer: "η αδελφή", wrong: ["το σπίτι", "οι αδελφές"] },
        { romany: "ο πφενιά", gender: "θηλυκό", answer: "οι αδελφές", wrong: ["η αδελφή"] },
        { romany: "ο ματσό", gender: "αρσενικό", answer: "το ψάρι", wrong: ["τα ψάρια"] },
        { romany: "ο ματσέ", gender: "αρσενικό", answer: "τα ψάρια", wrong: ["το ψάρι"] },
        { romany: "ο πανί", gender: "αρσενικό", answer: "το νερό", wrong: ["τα πανιά", "τα νερά"] },
        { romany: "ο πανιά", gender: "αρσενικό", answer: "τα νερά", wrong: ["το νερό"] },
        { romany: "ι τσάι", gender: "θηλυκό", answer: "το κορίτσι", wrong: ["τα κορίτσια"] },
        { romany: "ο τσαϊά", gender: "θηλυκό", answer: "τα κορίτσια", wrong: ["το κορίτσι"] },
        { romany: "ο σικλιαριπέ", gender: "αρσενικό", answer: "το δίδαγμα, η διδασκαλία", wrong: ["τα διδάγματα"] },
        { romany: "ο σικλιαρίματα", gender: "αρσενικό", answer: "τα διδάγματα, οι διδασκαλίες", wrong: ["η διδασκαλία", "οι σκοτωμοί"] },
        { romany: "ο τσσαβό", gender: "αρσενικό", answer: "το αγόρι, ο γιος, το παιδί", wrong: ["τα αγόρια, οι γιοί, τα παιδιά"] },
        { romany: "ο τσσαβέ", gender: "αρσενικό", answer: "τα αγόρια, οι γιοι, τα παιδία", wrong: ["το αγόρι, ο γιος, το παιδί"] },
        { romany: "ο μελέτες", gender: "θηλυκό", answer: "οι μελέτες", wrong: ["η μελέτη"] },
        { romany: "ο αμάλ", gender: "αρσενικό", answer: "ο φίλος", wrong: ["ο άνθρωπος"] },
        { romany: "ο αμαλά", gender: "αρσενικό", answer: "οι φίλοι", wrong: ["οι άνθρωποι"] },
        { romany: "ι αμαλίν", gender: "θηλυκό", answer: "η φίλη", wrong: ["η γυναίκα"] },
        { romany: "ο αμαλινά", gender: "θηλυκό", answer: "οι φίλες", wrong: ["οι γυναίκες"] },
        { romany: "ο τζενό", gender: "αρσενικό", answer: "ο άνθρωπος", wrong: ["ο φίλος"] },
        { romany: "ο τζενέ", gender: "αρσενικό", answer: "οι άνθρωποι", wrong: ["οι φίλοι"] },
        { romany: "ι γκοντί", gender: "θηλυκό", answer: "το μυαλό", wrong: ["η καρδιά"] },
        { romany: "ο γκοντιά", gender: "θηλυκό", answer: "τα μυαλά", wrong: ["οι καρδιές"] },
        { romany: "ο γκι", gender: "αρσενικό", answer: "η καρδιά", wrong: ["το μυαλό"] },
        { romany: "ο γκιά", gender: "αρσενικό", answer: "οι καρδιές", wrong: ["τα μυαλά"] },
        { romany: "ι γκιλί", gender: "θηλυκό", answer: "το τραγούδι", wrong: ["το σκυλί"] },
        { romany: "ο γκιλιά", gender: "θηλυκό", answer: "τα τραγούδια", wrong: ["τα σκυλιά"] },
        { romany: "ο ρομ", gender: "αρσενικό", answer: "ο (τσιγγάνος) άντρας, ο (τσιγγάνος) σύζυγος", wrong: ["ο άνθρωπος"] },
        { romany: "ο ρομά", gender: "αρσενικό", answer: "οι τσιγγάνοι, οι (τσιγγάνοι) άντρες, οι (τσιγγάνοι) σύζυγοι", wrong: ["οι άνθρωποι"] },
        { romany: "ι ρομνί", gender: "θηλυκό", answer: "η τσιγγάνα (γυναίκα), η σύζυγος (τσιγγάνα)", wrong: ["η θάλασσα"] },
        { romany: "ο ρομνιά", gender: "θηλυκό", answer: "οι τσιγγάνες (γυναίκες), οι σύζυγοι (τσιγγάνες)", wrong: ["οι θάλασσες"] }
      ]
    }
  }
};

const defaultState = {
  theme: "dark",
  xp: 0,
  completed: {},
  reminderTime: "19:00",
  currentLessonId: "lesson1"
};

let state = loadState();
let manifest = [
  { id: "lesson1", title: "Μάθημα 1: Άρθρα και Ουσιαστικά", shortTitle: "Μάθημα 1", file: "lessons/lesson1.json", builtin: true },
  { id: "lesson2", title: "Μάθημα 2: Προσωπική Αντωνυμία στην Ονομαστική Πτώση", shortTitle: "Μάθημα 2", file: "lessons/lesson2.json" }
];
let currentLesson = BUILTIN_LESSON_1;
let session = { setKey: "set1", queue: [], index: 0, correctCount: 0, mistakes: [], answered: false };

function loadState() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    const migratedCompleted = { ...(parsed.completed || {}) };
    if (parsed.completed && ("set1" in parsed.completed || "set2" in parsed.completed)) {
      migratedCompleted.lesson1 = {
        set1: Boolean(parsed.completed.set1),
        set2: Boolean(parsed.completed.set2)
      };
    }
    return {
      ...defaultState,
      ...parsed,
      completed: migratedCompleted
    };
  } catch {
    return { ...defaultState, completed: {} };
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  renderHeader();
}

function applyTheme() {
  document.documentElement.setAttribute("data-theme", state.theme);
  document.getElementById("themeToggle").textContent =
    state.theme === "dark" ? "☀️ Φωτεινό" : "🌙 Σκοτεινό";
}

function getLessonCompletedSets(lessonId) {
  const entry = state.completed[lessonId];
  if (!entry) return { set1: false, set2: false };
  return { set1: Boolean(entry.set1), set2: Boolean(entry.set2) };
}

function renderHeader() {
  document.getElementById("xpBadge").textContent = `XP: ${state.xp}`;
  const totalSets = manifest.length * 2;
  let doneSets = 0;
  for (const m of manifest) {
    const c = getLessonCompletedSets(m.id);
    if (c.set1) doneSets += 1;
    if (c.set2) doneSets += 1;
  }
  document.getElementById("doneBadge").textContent = `Ολοκληρωμένα: ${doneSets}/${totalSets}`;
}

function renderLessonPicker() {
  const picker = document.getElementById("lessonPicker");
  if (!picker) return;
  picker.innerHTML = "";

  manifest.forEach((entry) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = entry.id === state.currentLessonId ? "active" : "";
    btn.textContent = entry.shortTitle || entry.title;
    btn.addEventListener("click", () => selectLesson(entry.id));
    picker.appendChild(btn);
  });
}

function renderTheory(lesson) {
  const container = document.getElementById("theoryContent");
  if (!container) return;

  const sections = (lesson.theory && lesson.theory.sections) || [];
  const subtitle = (lesson.theory && lesson.theory.subtitle) || "";

  let html = `<h1>${lesson.title}</h1>`;
  if (subtitle) html += `<p class="sub">${subtitle}</p>`;

  sections.forEach((sec) => {
    html += `<h2>${sec.heading}</h2>`;
    (sec.paragraphs || []).forEach((p) => {
      html += `<p>${p}</p>`;
    });
    if (sec.table) {
      html += `<table><thead><tr>${sec.table.headers.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>`;
      sec.table.rows.forEach((row) => {
        html += `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`;
      });
      html += `</tbody></table>`;
    }
    if (sec.bullets && sec.bullets.length) {
      html += `<ul>${sec.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>`;
    }
  });

  container.innerHTML = html;

  const set1Title = (lesson.sets && lesson.sets.set1 && lesson.sets.set1.title) || "Σετ 1";
  const set2Title = (lesson.sets && lesson.sets.set2 && lesson.sets.set2.title) || "Σετ 2";
  const count1 = (lesson.sets && lesson.sets.set1 && lesson.sets.set1.items.length) || 0;
  const count2 = (lesson.sets && lesson.sets.set2 && lesson.sets.set2.items.length) || 0;

  document.getElementById("tabSet1").textContent = `2. ${set1Title.replace(/^\d+\.\s*/, "")} (${count1})`;
  document.getElementById("tabSet2").textContent = `3. ${set2Title.replace(/^\d+\.\s*/, "")} (${count2})`;
}

async function fetchJsonSafe(url) {
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function loadManifest() {
  try {
    const data = await fetchJsonSafe("lessons/index.json");
    if (Array.isArray(data.lessons) && data.lessons.length) {
      manifest = data.lessons;
    }
  } catch {
    // Κρατάμε τον ενσωματωμένο κατάλογο αν λείπει ή αποτύχει το index.json
  }
  renderHeader();
  renderLessonPicker();
}

async function loadLessonData(lessonId) {
  const entry = manifest.find((m) => m.id === lessonId) || manifest[0];
  if (entry && entry.builtin && lessonId === "lesson1") {
    return BUILTIN_LESSON_1;
  }
  if (entry && entry.file) {
    try {
      return await fetchJsonSafe(entry.file);
    } catch {
      if (lessonId === "lesson1") return BUILTIN_LESSON_1;
      return {
        id: lessonId,
        title: entry.title || lessonId,
        theory: {
          subtitle: "Δεν ήταν δυνατή η φόρτωση του μαθήματος (έλεγξε το αρχείο JSON ή άνοιξε μέσω GitHub Pages / local server).",
          sections: []
        },
        sets: {
          set1: { title: "Σετ 1", instruction: "", mode: "meaning", items: [] },
          set2: { title: "Σετ 2", instruction: "", mode: "meaning", items: [] }
        }
      };
    }
  }
  return BUILTIN_LESSON_1;
}

async function selectLesson(lessonId) {
  state.currentLessonId = lessonId;
  saveState();
  renderLessonPicker();
  currentLesson = await loadLessonData(lessonId);
  document.title = `Ρομανί Νότιας Ελλάδας — ${currentLesson.title}`;
  renderTheory(currentLesson);
  setActiveTab("theory");
}

function escapeIcsText(str) {
  return String(str)
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

function downloadDailyReminder(timeStr) {
  const [hh, mm] = (timeStr || "19:00").split(":").map((n) => parseInt(n, 10));
  const now = new Date();
  const start = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
    Number.isFinite(hh) ? hh : 19,
    Number.isFinite(mm) ? mm : 0,
    0
  );
  if (start <= now) start.setDate(start.getDate() + 1);

  const end = new Date(start.getTime() + 15 * 60 * 1000);
  const pad = (n) => String(n).padStart(2, "0");
  const fmtLocal = (d) =>
    `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;

  const url = window.location.href.split("#")[0];
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Romany SGR//Daily Reminder//EL",
    "BEGIN:VEVENT",
    `UID:romany-sgr-daily-${Date.now()}`,
    `DTSTAMP:${fmtLocal(now)}`,
    `DTSTART:${fmtLocal(start)}`,
    `DTEND:${fmtLocal(end)}`,
    "RRULE:FREQ=DAILY",
    `SUMMARY:${escapeIcsText("Η Ρομανί σε περιμένει")}`,
    `DESCRIPTION:${escapeIcsText("Κάθε μέρα κι από λίγο! Άνοιξε το μάθημα: " + url)}`,
    `URL:${url}`,
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "romani-daily-reminder.ics";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function setActiveTab(name) {
  document.getElementById("tabTheory").classList.toggle("active", name === "theory");
  document.getElementById("tabSet1").classList.toggle("active", name === "set1");
  document.getElementById("tabSet2").classList.toggle("active", name === "set2");
  document.getElementById("theoryScreen").classList.toggle("hidden", name !== "theory");
  document.getElementById("quizScreen").classList.toggle("hidden", name !== "quiz");
  document.getElementById("summaryScreen").classList.toggle("hidden", name !== "summary");
}

function startQuiz(setKey, customItems = null) {
  const set = currentLesson.sets && currentLesson.sets[setKey];
  if (!set || !set.items || !set.items.length) return;

  session = {
    setKey,
    queue: customItems ? shuffle(customItems) : [...set.items],
    index: 0,
    correctCount: 0,
    mistakes: [],
    answered: false
  };
  setActiveTab("quiz");
  renderQuestion();
}

function renderQuestion() {
  const set = currentLesson.sets[session.setKey];
  const item = session.queue[session.index];
  session.answered = false;

  const pct = (session.index / session.queue.length) * 100;
  document.getElementById("progressBar").style.width = `${pct}%`;
  document.getElementById("quizCounter").textContent =
    `Ερώτηση ${session.index + 1} / ${session.queue.length}`;
  document.getElementById("quizInstruction").textContent = set.instruction;

  if (set.mode === "article") {
    document.getElementById("quizSub").textContent = `Γένος: ${item.gender} · Σημασία: ${item.meaning}`;
    document.getElementById("quizPrompt").textContent = `___ ${item.romany}`;
  } else if (set.mode === "meaning") {
    document.getElementById("quizSub").textContent = `Γένος: ${item.gender}`;
    document.getElementById("quizPrompt").textContent = item.romany;
  } else if (set.mode === "el_to_romany") {
    document.getElementById("quizSub").textContent = "Ελληνικά → Ρομανί";
    document.getElementById("quizPrompt").textContent = item.prompt;
  } else {
    document.getElementById("quizSub").textContent = "Ρομανί → Ελληνικά";
    document.getElementById("quizPrompt").textContent = item.prompt;
  }

  const choices = shuffle([item.answer, ...(item.wrong || [])]);
  const box = document.getElementById("optionsBox");
  box.className = set.mode === "article" ? "options two-col" : "options";
  box.innerHTML = "";

  choices.forEach((choice) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "opt-btn";
    btn.textContent = choice;
    btn.addEventListener("click", () => handleAnswer(btn, choice, item));
    box.appendChild(btn);
  });

  const fb = document.getElementById("feedbackBox");
  fb.className = "feedback";
  fb.textContent = "";
  document.getElementById("nextBtn").classList.add("hidden");
}

function handleAnswer(btn, choice, item) {
  if (session.answered) return;
  session.answered = true;

  const fb = document.getElementById("feedbackBox");
  const allBtns = [...document.querySelectorAll(".opt-btn")];
  allBtns.forEach((b) => {
    if (b.textContent === item.answer) b.classList.add("correct");
  });

  if (choice === item.answer) {
    session.correctCount += 1;
    state.xp += 10;
    saveState();
    fb.className = "feedback ok";
    fb.textContent = `Σωστό! (+10 XP) ${item.note ? "— " + item.note : ""}`;
  } else {
    btn.classList.add("wrong");
    session.mistakes.push(item);
    fb.className = "feedback err";
    fb.textContent = `Λάθος. Σωστή απάντηση: ${item.answer}${item.note ? " — " + item.note : ""}`;
  }

  document.getElementById("nextBtn").classList.remove("hidden");
}

function showSummary() {
  document.getElementById("progressBar").style.width = "100%";
  const prev = getLessonCompletedSets(currentLesson.id);
  state.completed[currentLesson.id] = { ...prev, [session.setKey]: true };
  saveState();

  setActiveTab("summary");

  const total = session.queue.length;
  document.getElementById("summaryText").textContent =
    `Απαντήσατε σωστά σε ${session.correctCount} από ${total} ερωτήσεις. Λάθη: ${session.mistakes.length}.`;

  const retryBtn = document.getElementById("retryWrongBtn");
  retryBtn.classList.toggle("hidden", session.mistakes.length === 0);

  const nextBtn = document.getElementById("summaryNextBtn");
  if (session.setKey === "set1") {
    nextBtn.textContent = "Πάμε στο Σετ 2 →";
    nextBtn.onclick = () => startQuiz("set2");
  } else {
    nextBtn.textContent = "Επιστροφή στη Θεωρία";
    nextBtn.onclick = () => setActiveTab("theory");
  }
}

const reminderBox = document.getElementById("reminderBox");
const reminderTime = document.getElementById("reminderTime");
if (state.reminderTime) reminderTime.value = state.reminderTime;

document.getElementById("reminderBtn").addEventListener("click", () => {
  reminderBox.classList.toggle("hidden");
});
document.getElementById("closeReminderBtn").addEventListener("click", () => {
  reminderBox.classList.add("hidden");
});
document.getElementById("downloadIcsBtn").addEventListener("click", () => {
  state.reminderTime = reminderTime.value || "19:00";
  saveState();
  downloadDailyReminder(state.reminderTime);
});

document.getElementById("themeToggle").addEventListener("click", () => {
  state.theme = state.theme === "dark" ? "light" : "dark";
  saveState();
  applyTheme();
});

document.getElementById("tabTheory").addEventListener("click", () => setActiveTab("theory"));
document.getElementById("tabSet1").addEventListener("click", () => startQuiz("set1"));
document.getElementById("tabSet2").addEventListener("click", () => startQuiz("set2"));
document.getElementById("startSet1Btn").addEventListener("click", () => startQuiz("set1"));
document.getElementById("backToTheoryBtn").addEventListener("click", () => setActiveTab("theory"));
document.getElementById("summaryTheoryBtn").addEventListener("click", () => setActiveTab("theory"));

document.getElementById("nextBtn").addEventListener("click", () => {
  session.index += 1;
  if (session.index < session.queue.length) {
    renderQuestion();
  } else {
    showSummary();
  }
});

document.getElementById("retryWrongBtn").addEventListener("click", () => {
  startQuiz(session.setKey, session.mistakes);
});

document.getElementById("resetProgressBtn").addEventListener("click", () => {
  const savedReminderTime = state.reminderTime;
  state = {
    ...defaultState,
    completed: {},
    theme: state.theme,
    reminderTime: savedReminderTime,
    currentLessonId: state.currentLessonId
  };
  saveState();
});

(async function init() {
  applyTheme();
  renderHeader();
  await loadManifest();
  await selectLesson(state.currentLessonId || "lesson1");
})();