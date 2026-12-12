// Logika kuis: acak opsi dan hitung hasil.
// Memakai QUESTIONS, STYLE_CONTENT, MIXED_INTRO, ORDERED_STYLES dari data.js
// (dimuat lebih dulu di index.html).

// Acak urutan array dengan algoritma Fisher-Yates
function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Acak opsi untuk seluruh 8 pertanyaan sekali per sesi
function createShuffledOptions() {
  return QUESTIONS.map((q) => shuffle(q.options));
}

// Ambil tips secara bergiliran dari semua gaya yang seri (maksimal 3)
function pickMixedTips(winners, limit = 3) {
  const picked = [];
  let tipIndex = 0;
  while (picked.length < limit) {
    let added = false;
    for (const style of winners) {
      const tip = STYLE_CONTENT[style].tips[tipIndex];
      if (tip && picked.length < limit) {
        picked.push(tip);
        added = true;
      }
    }
    if (!added) break;
    tipIndex += 1;
  }
  return picked;
}

// Hitung skor, gaya dominan / campuran, deskripsi, dan 3 tips.
// Skor ditampilkan sebagai jumlah jawaban (misal 3 dari 8), bukan persen,
// supaya gaya yang seri selalu terlihat sama dan totalnya pas.
function calculateResult(answers) {
  const counts = { visual: 0, auditori: 0, kinestetik: 0 };
  let answered = 0;

  for (const answer of answers) {
    if (answer && Object.prototype.hasOwnProperty.call(counts, answer)) {
      counts[answer] += 1;
      answered += 1;
    }
  }

  // Gaya dominan = gaya dengan jumlah jawaban terbanyak
  const maxCount = Math.max(counts.visual, counts.auditori, counts.kinestetik);
  const winners = ORDERED_STYLES.filter((style) => counts[style] === maxCount);
  const isMixed = winners.length > 1;

  return {
    counts,
    answered,
    winners,
    isMixed,
    headline: isMixed ? 'Gaya Belajar Campuran' : STYLE_CONTENT[winners[0]].name,
    tiedNames: winners.map((s) => STYLE_CONTENT[s].name).join(' & '),
    description: isMixed ? MIXED_INTRO : STYLE_CONTENT[winners[0]].description,
    tips: isMixed ? pickMixedTips(winners, 3) : STYLE_CONTENT[winners[0]].tips,
  };
}
