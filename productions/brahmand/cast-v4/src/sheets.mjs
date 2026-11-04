// The v4 approval sheet: Ishan's answers to v3, the anime Ishu, the IV-AI satellite logo, and what is left to pick.
import { out } from './lib.mjs';

export async function approvalSheet({ sheet, rel, img }) {
  const I = (...p) => out('ishu', ...p), P = (...p) => out('page', ...p);
  const body = `<div class="sheet"><h1>IV-AI Brahmand <span class="k">cast and page v4, for your approval</span></h1>
  <p class="sub">Built 27 Oct 2026 from your photos and your answers. Stills only: no video is made until you approve. Everything on screen is English. Nothing is public.</p>
  <h2>What you decided (27 Oct)</h2>
  <div class="box"><b>Name:</b> IV-AI Brahmand.&nbsp; <b>Logo:</b> the IV-AI satellite.&nbsp; <b>Ishu:</b> anime 3D, sharp, from your photos (v4 below).&nbsp; <b>Voices:</b> Ishu = Sarvam Kabir, IV-AI = Sarvam Anand.&nbsp; <b>Captions:</b> (a) Hinglish in English letters.&nbsp; <b>Titles:</b> English.&nbsp; <b>Thumbnails:</b> test A and B.&nbsp; <b>Calendar:</b> Part 1 Sunday to Part 7 Saturday, long video Saturday evening.</div>
  <h2>Ishu v4: anime 3D, sharp, from your photos</h2>
  <div class="row">${img(I('hero-rooftop.png'), 1880)}</div>
  <div class="row" style="margin-top:22px;flex-wrap:nowrap">${['smile', 'talk', 'think', 'surprised', 'wink', 'neutral'].map((e) => img(I('expressions', `${e}.png`), 294, `<b>${e}</b>`)).join('')}</div>
  <div class="row" style="margin-top:22px;flex-wrap:nowrap">${['front', 'three-quarter', 'side', 'back'].map((n) => img(I('turnaround', `${n}.png`), 340, `<b>${n.replace('-', ' ')}</b>`)).join('')}${img(I('details', 'upper-body.png'), 450, '<b>chain, kada (right), watch (left)</b>')}</div>
  <p class="sub" style="margin-top:14px">Full sheet with the lip-sync mouths and poses: cast-v4/ishu/ISHU-SHEET.png. Toon shading in hard bands, ink outlines, anime eyes, sharp hair locks. From your photos: the swept fringe, thick straight brows, full cheeks, soft stubble with a darker chin, the broad smile, the silver chain and kada, the watch, the teal open-collar printed shirt.</p>
  <h2>The name on the page</h2>
  <div class="row" style="align-items:center">${img(P('logo', 'lockup-horizontal.png'), 900, '<b>lockup</b>: IV-AI in marigold over BRAHMAND, tagline')}${img(P('profile-picture-1080.png'), 300, '<b>logo and profile picture</b>: the IV-AI satellite')}${img(P('profile-picture-size-test.png'), 620, '<b>at 110 and 48 px</b>')}</div>
  <div class="row" style="margin-top:22px">${img(P('youtube-banner-2560x1440.png'), 1880, '<b>YouTube banner</b>: the words sit inside the safe area for every device')}</div>
  <div class="row" style="margin-top:22px">${img(P('thumbnail', 'thumb-ep01-a-time-travel-real.png'), 929, '<b>thumbnail A</b>: question')}${img(P('thumbnail', 'thumb-ep01-b-time-runs-slow.png'), 929, '<b>thumbnail B</b>: statement')}</div>
  <div class="row" style="margin-top:22px;flex-wrap:nowrap">${img(P('mock-youtube-channel.png'), 1180, '<b>YouTube channel</b> (static mock)')}${img(P('mock-instagram-profile.png'), 330, '<b>Instagram profile</b> (mock)')}${img(P('reel-cover', 'reel-cover-example.png'), 170, '<b>reel cover</b>')}${img(P('caption-style-frame.png'), 170, '<b>captions</b>')}</div>
  <h2>Voices (decided)</h2>
  <div class="box"><b>Ishu:</b> Sarvam Bulbul v4 Flash, kabir (conversational), pace 1.05.&nbsp; <b>IV-AI:</b> Sarvam anand (documentary), pace 0.95.&nbsp; Samples: voice-test/samples/.</div>
  <h2>Still yours to pick</h2>
  <div class="box">1. Approve Ishu v4 (or name what to change: hair, eyes, face, shirt, proportions).&nbsp; 2. Approve the satellite logo and profile picture.&nbsp; 3. Check the handles @IVAIBrahmand (YouTube) and @ivai.brahmand (Instagram) are free.</div>
  </div>`;
  await sheet(out('APPROVAL-SHEET.png'), 2008, body);
}
