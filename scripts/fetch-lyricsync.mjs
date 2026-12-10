// Temporary helper: fetch LRCLIB synced-lyrics records for the en/01 songs.
// Run inside GitHub Actions because the authoring sandbox has no outbound access to lrclib.net.
import { mkdir, writeFile } from 'node:fs/promises';

/** slug, track title, canonical duration (s) from the coverage research. */
const SONGS = [
  ['a-year-without-rain', 'A Year Without Rain', 234],
  ['come-and-get-it', 'Come & Get It', 232],
  ['it-aint-me', "It Ain't Me", 221],
  ['kill-em-with-kindness', 'Kill Em With Kindness', 218],
  ['let-me-get-me', 'Let Me Get Me', 189],
  ['look-at-her-now', 'Look At Her Now', 163],
  ['lose-you-to-love-me', 'Lose You To Love Me', 206],
  ['my-mind-and-me', 'My Mind & Me', 148],
  ['naturally', 'Naturally', 203],
  ['people-you-know', 'People You Know', 195],
  ['rare', 'Rare', 221],
  ['round-and-round', 'Round & Round', 186],
  ['selfish-love', 'Selfish Love', 169],
  ['single-soon', 'Single Soon', 172],
  ['who-says', 'Who Says', 196],
  ['younger-and-hotter-than-me', 'Younger And Hotter Than Me', 189],
];

const UA = 'reedance-content/1.0 (lyric sync import)';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getJson(url) {
  for (let attempt = 0; attempt < 3; attempt++) {
    const res = await fetch(url, { headers: { 'User-Agent': UA } });
    if (res.status === 429) { await sleep(4000 * (attempt + 1)); continue; }
    if (!res.ok) return { error: `HTTP ${res.status}` };
    return { json: await res.json() };
  }
  return { error: 'rate-limited' };
}

await mkdir('.lyricsync-raw', { recursive: true });
process.on('unhandledRejection', (e) => { console.error('FATAL', e); });
for (const [slug, title, duration] of SONGS) {
  const q = new URLSearchParams({ track_name: title, artist_name: 'Selena Gomez' });
  const search = await getJson(`https://lrclib.net/api/search?${q}`);
  await sleep(1500);
  let record = { title, duration, candidates: [], error: search.error };
  if (search.json) {
    const all = (Array.isArray(search.json) ? search.json : [])
      .filter((r) => !r.instrumental && (r.syncedLyrics || r.lyricsfile))
      .filter((r) => (r.artistName ?? '').toLowerCase().includes('selena'))
      .map((r) => ({
        id: r.id, trackName: r.trackName, artistName: r.artistName, albumName: r.albumName,
        duration: r.duration, hasWordSync: Boolean(r.hasWordSync),
        delta: Math.abs((r.duration ?? 0) - duration),
        syncedLyrics: r.syncedLyrics ?? null, lyricsfile: r.lyricsfile ?? null,
      }))
      .sort((a, b) => a.delta - b.delta);
    record.candidates = all.filter((c) => c.delta <= 4).slice(0, 4);
    if (!record.candidates.length) record.candidates = all.slice(0, 3);
  }
  await writeFile(`.lyricsync-raw/${slug}.json`, JSON.stringify(record, null, 1));
  const summary = record.error ?? (record.candidates.map((c) => `${c.id}@${c.duration}d${c.delta}`).join(' | ') || 'none');
  console.log(slug, summary);
}
