// The v3 approval sheet: what Ishan decided on 27 Oct, the new Ishu, the renamed page kit, and what is left to pick.
import { out } from './lib.mjs';

export async function approvalSheet({ sheet, rel, img }) {
  const I = (...p) => out('ishu', ...p), P = (...p) => out('page', ...p);
  const body = `<div class="sheet"><h1>IV-AI Brahmand <span class="k">cast and page v3, for your approval</span></h1>
  <p class="sub">Built 27 Oct 2026 from your photos and your answers. Stills only: no video is made until you approve. Everything on screen is English. Nothing is public.</p>
  <h2>What you decided (27 Oct)</h2>
  <div class="box"><b>Name:</b> IV-AI Brahmand (every channel is "IV-AI &lt;name&gt;").&nbsp; <b>Ishu:</b> the 3D toy style, modelled on your photos.&nbsp; <b>Captions:</b> (a) the spoken Hinglish in English letters, word for word.&nbsp; <b>Titles:</b> English.&nbsp; <b>Voice:</b> Sarvam (a test of 8 voices is done, picks below).</div>
  <h2>Ishu v3: 3D toy, modelled on your photos</h2>
  <div class="row">${img(I('hero-rooftop.png'), 1880)}</div>
  <div class="row" style="margin-top:22px;flex-wrap:nowrap">${['smile', 'talk', 'think', 'surprised', 'wink', 'neutral'].map((e) => img(I('expressions', `${e}.png`), 294, `<b>${e}</b>`)).join('')}</div>
  <div class="row" style="margin-top:22px;flex-wrap:nowrap">${['front', 'three-quarter', 'side', 'back'].map((n) => img(I('turnaround', `${n}.png`), 340, `<b>${n.replace('-', ' ')}</b>`)).join('')}${img(I('details', 'upper-body.png'), 450, '<b>chain, kada (right), watch (left)</b>')}</div>
  <p class="sub" style="margin-top:14px">Full sheet with the lip-sync mouths and poses: cast-v3/ishu/ISHU-SHEET.png. The look comes from your photos: the swept fringe, thick straight brows, full cheeks, stubble with a darker chin, the broad smile, the silver chain and kada, and open-collar printed shirts (teal, after your green floral one).</p>
  <h2>The name on the page</h2>
  <div class="row" style="align-items:center">${img(P('logo', 'lockup-horizontal.png'), 900, '<b>lockup</b>: IV-AI in marigold over BRAHMAND, tagline')}${img(P('profile-picture-1080.png'), 300, '<b>profile picture</b> (the planet mark)')}${img(P('profile-picture-size-test.png'), 620, '<b>at 110 and 48 px</b>')}</div>
  <div class="row" style="margin-top:22px">${img(P('youtube-banner-2560x1440.png'), 1880, '<b>YouTube banner</b>: the words sit inside the safe area for every device')}</div>
  <div class="row" style="margin-top:22px">${img(P('thumbnail', 'thumb-ep01-a-time-travel-real.png'), 929, '<b>thumbnail A</b>: question')}${img(P('thumbnail', 'thumb-ep01-b-time-runs-slow.png'), 929, '<b>thumbnail B</b>: statement')}</div>
  <div class="row" style="margin-top:22px;flex-wrap:nowrap">${img(P('mock-youtube-channel.png'), 1180, '<b>YouTube channel</b> (static mock)')}${img(P('mock-instagram-profile.png'), 330, '<b>Instagram profile</b> (mock)')}${img(P('reel-cover', 'reel-cover-example.png'), 170, '<b>reel cover</b>')}${img(P('caption-style-frame.png'), 170, '<b>captions</b>')}</div>
  <h2>Voices (Sarvam Bulbul v4 Flash, 8 voices tested)</h2>
  <table><tr><th></th><th>Our pick</th><th>Runner-up</th><th>Also tried</th></tr>
  <tr><td><b>Ishu</b></td><td>kabir (conversational)</td><td>aditya (conversational)</td><td>rahul, sunny (reels)</td></tr>
  <tr><td><b>IV-AI</b></td><td>anand (documentary)</td><td>ashok (character)</td><td>mahesh (documentary), advait (character)</td></tr></table>
  <p class="sub" style="margin-top:12px">The picks are the clearest in a speech-to-text check (every word came back); your ears decide. Listen: voice-test/samples/ (one line per voice, and an 18 s dialogue with both picks). Cost of the whole test: 1,115 characters, about Rs 1.</p>
  <h2>Still yours to pick</h2>
  <div class="box">1. Approve Ishu v3 (or name what to change: hair, face, beard, shirt).&nbsp; 2. Voices: kabir + anand, or others.&nbsp; 3. Thumbnail A, B, or test both.&nbsp; 4. Handles: check @IVAIBrahmand (YouTube) and @ivai.brahmand (Instagram) are free.&nbsp; 5. Calendar: Part 1 on Sunday through Part 7 on Saturday morning, the long video Saturday evening.</div>
  </div>`;
  await sheet(out('APPROVAL-SHEET.png'), 2008, body);
}
