// Omnia VRM Studio — script v8.8 'Arms Folded stance (gripping hands)':
// Base v8.7 (Peace + Rock + Shaka perfect + held true-2D v4 wiring
// unchanged). Dec 12, 2026: Niecee approved the Arms Folded v3 stance
// ("add it into the omnia stance like u did for the other ones") —
// forearms crossed at chest level, hands gripping opposite upper arms,
// fingers spread, both thumbs pointing up, matching her reference photo.
// crossedArms is now a PURE code pose: the 'folded' mocap clip no longer
// overrides the code arms (mocapFor emptied), and tapping it clears any
// active stance like the signs (added to SIGN_POSES). Arms Folded branch
// + those two wiring lines only; Peace, Rock, Shaka, Korean heart
// (shelved), all other signs, stances, dances, wizard/auth/kid mode and
// flat-girl branch untouched.
// HELD: do NOT paste until Niecee says go. Upload flat-girl-2d.vrm v4
// (md5 a45f8e4d...) first, then paste this file into script.js. Pairs
// with index v6.8 (unchanged). Supersedes v8.7 paste.
// Omnia VRM Studio — script v8.7 'Shaka perfect (thumb elevated)':
// Base v8.6 (Peace + Rock perfect + held true-2D v4 wiring unchanged).
// Dec 12, 2026: Niecee approved the Shaka v4 pose ("thumb's right now,
// save Shaka in the program") — palm flat to viewer, pinky diagonal
// up-left, thumb elevated up-out opposite (her correction: thumb raised
// twice from the slanted v2), index/middle/ring curled with fingertips
// showing in a row, hand out from cheek so the thumb clears the hood,
// elbow tucked, left arm relaxed. Right-hand-only design preserved
// (existing shaka was right hand only). Shaka branch only; Peace, Rock,
// Korean heart (shelved), all other signs, stances, dances,
// wizard/auth/kid mode and flat-girl branch untouched.
// HELD: do NOT paste until Niecee says go. Upload flat-girl-2d.vrm v4
// (md5 a45f8e4d...) first, then paste this file into script.js. Pairs
// with index v6.8 (unchanged). Supersedes v8.6 paste.
// Omnia VRM Studio — script v8.6 'Rock On perfect (both hands)':
// Base v8.5 (Peace perfect + held true-2D v4 wiring unchanged). Dec 12,
// 2026: Niecee approved the Rock On pose ("Yes — Rock is perfect, save
// it") — index + pinky up separated, middle + ring fully folded, thumb
// pressing across the front, palm front, hand beside cheek, elbow tucked.
// Both-hands design preserved: right hand exact approved values, left
// hand mirrored (x same, y/z flipped) on the mirrored Peace-perfect arm.
// Rock branch only; Peace, Korean heart (shelved), all other signs,
// stances, dances, wizard/auth/kid mode and flat-girl branch untouched.
// HELD: do NOT paste until Niecee says go. Upload flat-girl-2d.vrm v4
// (md5 a45f8e4d...) first, then paste this file into script.js. Pairs
// with index v6.8 (unchanged). Supersedes v8.5 paste.
// Omnia VRM Studio — script v8.5 'Peace perfect (reference-picture match)':
// Base v8.4 (held true-2D v4 sign-piece wiring + Dec 9 hand-sign fixes
// unchanged). Dec 12, 2026: Niecee approved the reference-picture Peace
// pose ("Yes — that's perfect, save it in the code") — right elbow tucked
// down by her side, forearm vertical, hand beside her cheek, palm front,
// clean open V, ring/pinky fully folded, thumb visibly across the front,
// left arm relaxed down. Peace branch only; all other signs, stances,
// dances, wizard/auth/kid mode and the flat-girl branch are untouched.
// HELD: do NOT paste until Niecee says go. If approved with the held 2D v4,
// upload flat-girl-2d.vrm v4 (md5 a45f8e4d...) first, then paste this file
// into script.js. Pairs with index v6.8 (unchanged). Supersedes v8.4 paste.
// Omnia VRM Studio — script v8.4 'hand signs read at a glance':
// Base v8.3 (held true-2D v4 sign-piece wiring unchanged). Dec 9 hand
// investigation through the verbatim page/update path proved the springs,
// normalized-to-raw transfer, mocap stop, expression and model-switch paths
// were applying the intended targets; the signs themselves were the problem:
// Peace index/middle spreads crossed, Korean Heart thumb/index tips sat
// 0.0735 m apart, Rock pinky was half-folded, Double Middle neighbours were
// not folded enough, Vulcan mirrored LowerArm X (right hand down/back) and
// used a tilted arm pose, Shaka thumb/pinky were not opposite enough, and
// Vulcan/West Coast did not clear an active stance. This version fixes those
// pose targets only; wizard/auth/kid mode/flat sign pieces are unchanged.
// HELD: do NOT paste until Niecee approves. If approved with the held 2D v4,
// upload flat-girl-2d.vrm v4 (md5 a45f8e4d...) first, then paste this file
// into script.js. Pairs with index v6.8 (unchanged).
// Omnia VRM Studio — script v8.3 'sign pieces v2 (smaller, clear of her face)':
// Base v8.2 — NO LOGIC CHANGES vs v8.2. The show/hide gate
// (flatGirlSignActive / setSignPieceVisible / updateFlatSignPieces, the
// Peace/Omnia branch wraps, __omniaWizardState.signPiecesPresent /
// signPieceShowing) is byte-identical to v8.2. Everything that changed is
// MODEL-side, in flat-girl-2d.vrm v4 (md5 a45f8e4d1fdac1ab60b3951d6ea24b20,
// 2,443,332 bytes): the v3 pieces were TOO BIG and covered her face
// (Niecee: "Wtf is this?", Dec 4, 18:57 ET — Peace over her right eye,
// Omnia over nearly her whole face), so v4 makes them SMALLER and moves
// them CLEAR of her face — Peace 0.26x0.34 m beside her LEFT cheek at
// cheek height (centre 0.49, 1.21), Omnia 0.46x0.32 m below her chin
// (centre 0.10, 0.92; apex clear of her smile, fruit top showing through
// the triangle hole) — and redraws the hands (tapered fingers, fingernails,
// knuckle lines; see 2d-avatar/draw_sign_pieces_v2.py). Same node names
// (Piece_signPeace / Piece_signOmnia), same parent (head bone), same
// hidden-by-default scale 0, same kid-size scaling — so this wiring finds
// and drives them exactly as v8.2 did. The v8.1 flat-plane-safe retunes
// stay as fallback for a pre-v4 model. Pairs with index v6.8 (unchanged).
// HELD: do NOT paste until she approves the v4 look AND uploads
// flat-girl-2d.vrm v4 (md5 a45f8e4d...) first — upload the .vrm, then
// paste this file into script.js. (The v8.2 header block below is history;
// its HELD/v3 note is superseded by this block. Do NOT touch the
// flat-girl-upload-watch cron — it still expects v3 until she approves v4.)
// Omnia VRM Studio — script v8.2 'flat hand-sign pieces':
// Base v8.1 (everything above this block is the v8.1 header, unchanged).
// v8.2 vs v8.1 — the TRUE-2D girl's Peace and Omnia signs now READ AT A
// GLANCE (Niecee said YES Dec 4, 17:00 ET to this exact proposal): the signs
// are flat hand-sign PIECES baked into her model (flat-girl-2d.vrm v3, md5
// f5610848e27629fbcb6e1c8609fc5679) instead of arm-bone poses. The v8.1
// retunes were the best the flat-plane constraint allows and still did NOT
// read (Peace = arm folded at the chest, Omnia = small hands at her chin);
// seven tuning rounds converged on that wall, so the arms are not tuned
// further. Changes vs v8.1:
//   (a) Piece_signPeace / Piece_signOmnia are flat meshes baked into the
//       v3 model, parented to her head bone, 2 cm in front of the
//       paper-doll plane, hidden by default (object scale 0 in the file).
//       They are drawn in her picture's style (warm skin, soft cel shade,
//       dark warm-brown outline — see 2d-avatar/draw_sign_pieces.py), NOT
//       clip-art: Peace is one hand, V up, thumb holding the folded
//       fingers; Omnia is two hands, index tips meeting at the top and
//       thumb tips at the bottom, her smile showing through the triangle.
//   (b) Show/hide (flatGirl ONLY — Niecee/Ren/realistic are untouched):
//       tapping Peace / Omnia Prism shows its piece at her face and her
//       real arms stay at the idle rest (bent at chest, holding the fruit)
//       — the peace/omniaSign branches set NO arm/finger targets for her
//       when the pieces exist. Tapping another gesture, a pose/stance, or
//       a dance hides the piece (flatGirlSignActive() requires no stance
//       and no mocap clip) and her arms go back to the pose / mocap.
//       The gate is re-checked every frame at the end of updateTargets.
//   (c) Fallback: if the pieces are NOT in the loaded model (pre-v3
//       flat-girl-2d.vrm — e.g. v8.2 pasted before the v3 file uploads),
//       the v8.1 shared targets + flat-plane-safe retunes still apply, so
//       Peace/Omnia do what they did in v8.1 instead of breaking.
//   (d) Kid-size is unchanged: the pieces are children of her head bone
//       inside the model, so they scale with her age-band scaling.
// Everything else is byte-identical to v8.1. Pairs with index v6.8
// (unchanged — no index change in v8.2). HELD: do NOT paste until she
// approves the look AND uploads flat-girl-2d.vrm v3 (md5 f5610848...)
// first — upload the .vrm, then paste this file into script.js.
// Omnia VRM Studio — script v8.1 'true-2D rig fix + flat-plane-safe retunes':
// Base v8.0 (everything above this block is the v8.0 header, unchanged).
// v8.1 vs v8.0 — the TRUE-2D girl's RIG was rebuilt (flat-girl-2d.vrm v2,
// md5 b880c1cb73d1f0207e55f91dd293c58b): arm quads are subdivided grids
// with blended skin weights (shoulder-anchored, elbow-blended) instead of
// rigid single quads, the vest is its own piece off the torso quad, the
// torso shirt is diffusion-inpainted, and the arm cores carry arm-only
// colours (0 maroon px). The rest look is unchanged (v2 vs v1 front:
// mean |d| 1.04/255). Needs the v2 model file — do NOT paste v8.1 with
// the v1 model (the grids need the v2 skin weights). Changes vs v8.0:
//   (a) Omnia-sign retune REPLACED (flat-girl only, lab81c/81d/81g):
//       the v8.0 retune closed the triangle (0.002/0.023) but turned the
//       flat arm quads edge-on (LA y -1.490/+1.340) — blades at chest
//       height (y 0.81). This retune keeps the quads facing the camera
//       (Y-twists capped at +-0.35 rad — the model's bind pose tilts the
//       arm bones' local Z axes ~67 deg off the world Z, so a pure y=0
//       retune cannot lift the hands to her face at all, and an uncapped
//       tune sweeps an arm across her face) and moves the palm-squaring
//       onto the HAND's own Y rotation. Measured: idxTipsMeet 0.016,
//       thumbTipsMeet 0.039, hands L(0.037, 1.047, 0.065) R(0.022, 1.082,
//       0.079) — chin height, 0.07 in front of the face — palms forward
//       (0.87/0.85), quad facing UA 0.93/0.86, LA 0.96/0.95, fingers up
//       (extY 0.77/0.21). The hands meet at her chin rather than at face
//       height — the flat-plane limit; the triangle is closed and the
//       arms stay forward;
//   (b) Peace retune ADDED (flat-girl only, lab81/81e/81f/81g): the
//       shared Peace lifts the forearm with LA y 2.010 rad — an edge-on
//       blade. This retune keeps the quads forward (same +-0.35 rad
//       Y-cap). Measured: hand (0.010, 1.047, 0.046) — under her chin,
//       centred, in front of it — palmZ 0.86, facing UA 0.86 / LA 0.81,
//       index-middle spread 28 deg, fingers up steeply (extY 0.80). The
//       hand cannot reach beside her face at eye level (y 1.25) with the
//       quads forward — the flat-plane limit; it reads as a Peace held
//       under her chin, the V clear in front of her face;
//   (c) CAMERA_HOME.flatGirl pulled back + re-aimed: camZ 3.5 (new
//       per-model field, other models keep the shared 2.35) and targetY
//       1.05 -> 0.80. At the shared home camera her boots sit entirely
//       behind the bottom control bar; even at z 2.91 they only peek
//       below it. Projected (FOV 32 deg): boots' bottom ~y 705 (bar top
//       ~725), head ~y 139. CAMERA_FACE.flatGirl is unchanged.
//   (d) Hands on Hips is STILL not retuned (geometrically impossible:
//       left arm reach 0.30 m vs 0.328 m needed — verified again on the
//       v2 rig; the pose applies but the hands never reach the hips).
// Everything else is byte-identical to v8.0. Pairs with index v6.8
// (unchanged — no index change in v8.1).
// Niecee approved the visual outline (Nov 30, 22:56 ET): after the
// 40-second logo opening comes LOG IN / SIGN UP, then (sign-up only)
// HOW OLD ARE YOU?, then (under 18 only) KID MODE, then (sign-up
// only) USERNAME + LOCATION, then Create your avatar (the 3-step
// wizard). Log-in SKIPS the age screen — the age is already known
// from the account. The wizard NO LONGER auto-opens after the splash:
// openCreator opens the AUTH screen instead, and the wizard opens
// only when the auth flow completes. FRONT-END ONLY: no network
// calls, no real account storage, no password checking — the fields
// collect the info and the flow proceeds. Real accounts (a login that
// actually saves) need the Stage 3 backend. No Parent Portal yet (it
// comes after the screens) and no social / livestream parts — the
// social part is NOT yet. Kid mode (her rule, Nov 30, 22:47 ET):
// younger kids CANNOT use the social or livestream part — just the
// avatar and the gaming part. The studio has no social or livestream
// parts to lock yet, so the lock is recorded in the flow state
// (kidMode) and shown on the Kid Mode screen; when those parts are
// built (Stages 3-4), kid mode keeps younger kids out of them.
// Everything from v6.7.5 is UNCHANGED: logo-only 40s opening, static
// logo cover, 3-step wizard, clean 7-row studio, 6 skin tones incl.
// Dark, legendary music swell (v6.7.2), persistent logo mark,
// picked-card glow. Pairs with index v6.8 (unchanged — no index change in v7.2).
// v8.0 vs v7.2 — the TRUE-2D girl (paper-doll rig, flat-girl-2d.vrm):
// Female + 2D now loads flat-girl-2d.vrm (13 flat textured quads cut from
// her reference picture, skinned to the same 54 humanBones, NO 3D body,
// NO springs, NO look presets, hips y 0.939, height 1.634). The old
// flat-girl.vrm (v8, modelled arms-down) is HELD and is NOT wired anywhere
// in this file — the studio idle adds +-1.18 rad to UpperArm z every frame
// relative to authored rest, so v8's arms would splay ~60 deg live; the
// true-2D rig was built with the inverse-idle transform, so it lands
// correctly (arms bent at her chest holding the fruit). Changes vs v7.2:
//   (a) MODELS.flatGirl.url -> './flat-girl-2d.vrm';
//   (b) the 3D code CROWN is OFF for her (a 3D crown on a flat paper-doll
//       head breaks the illusion): activateModel only crowns Niecee now,
//       toggleCrown no-ops for her, the toggle dims like Ren/realistic;
//   (c) the 3D KATANA is OFF for her the same way (KATANA_FIT.flatGirl
//       removed; toggleKatana + the wizard wardrobe toggle no-op for her
//       and the wardrobe row dims with a '-' state); both still work for
//       Niecee/Ren/realistic;
//   (d) the spring-init fix (updateMatrixWorld after load) is kept and is
//       a safe no-op for her — she has NO spring bones at all
//       (springBoneManager absent, verified lab80);
//   (e) Omnia-sign retune, flat-girl ONLY (lab80 tuner, per-side values):
//       her arms are short (L 0.30 / R 0.38 extended vs Niecee's 0.435)
//       and asymmetric (left forearm 0.074, right 0.154), so the shared
//       targets left her index tips 0.410 m apart. The gated override
//       closes the triangle (idxTipsMeet 0.002, thumbTipsMeet 0.023,
//       hands level at y 0.81, centred on her face x 0.12, palms
//       forward). Niecee/Ren/realistic keep the shared values exactly.
//       Hands on Hips is NOT retuned: her left arm (0.30 reach) cannot
//       physically reach her waist (0.328 away) with the elbow out — a
//       model-side limit, not a tuning miss (see the report);
//   (f) CAMERA_FACE.flatGirl re-aimed at her real face (head bone y 1.329,
//       eyes ~1.32 — NOT Niecee's 1.417; the v7.2 comment claiming 1.417
//       was wrong for this model) and a touch further out (1.00) to fit
//       the wide bob. CAMERA_HOME is unchanged (hips 0.939 identical,
//       height 1.68 vs 1.64);
//   (g) kid-size: NO change — the age-band scaling (7-9 -> 0.80x,
//       10-12 -> 0.90x) applies to her like every other model. She is
//       child-PROPORTIONED but adult-HEIGHT at 1.00x (1.68 m); at 0.80x
//       she is 1.34 m, a real 7-9-year-old's height, and uniform scaling
//       keeps her head ratio (a school-age child's, not a toddler's).
//       Feet stay planted (lab80: dougie at 0.80x, min foot-y -0.080);
//   (h) lab probe: __omniaWizardState gains crownAvailable /
//       katanaAvailable and armAngleDeg (live upper-arm angle from
//       straight-down, so the wizard suite can PROVE her arms are not
//       splayed — the v7.2 suite never measured arm angle and missed
//       v8's ~60 deg splay).
// Everything else is byte-identical to v7.2. Pairs with index v6.8
// (unchanged — no index change in v8.0). HELD: do NOT paste until she
// uploads flat-girl-2d.vrm (md5 fb4ae5fc...) AND approves the look.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { VRMLoaderPlugin, VRMUtils } from '@pixiv/three-vrm';

// ---------- OMNIA LOGO SPLASH (v6.3, loading indicator v6.3.1, subtitle removed v6.3.2) ----------
// Omnia's rule: the logo shows FIRST, then the avatar. This overlay is
// injected at module start — the earliest point reachable without an
// index.html change (the module itself only runs once the three.js CDN
// imports have loaded, so on a very slow connection the static page shows
// for a second or two first; the splash still covers the long model wait).
// v6.3.1: while a model loads, the splash shows NO words — just a ring of
// 12 Omnia-pink dots pulsing in sequence (pure CSS, no image file), like an
// app's loading animation. It fades once a model is actually on stage
// (activateModel calls dismissSplash), and tapping it dismisses it early so
// she can use the studio while the model still loads. On a load failure the
// dots are replaced by the error text in that same spot — it never traps
// her on a black screen with just a spinner: the tap hint is always
// visible, and the same message sits in the sidebar status line once she
// taps in.
// v6.3.2: the "VRM STUDIO" subtitle line under OMNIA is gone — just the
// logo. The stack is logo + OMNIA + dots + tap hint, centred by the same
// flex gap, so removing the line needs no spacing fix.
let splashDismissed = false;
function dismissSplash() {
  if (splashDismissed) return;
  splashDismissed = true;
  // v6.7: the splash is clearing — the small Slash mark takes over in
  // the upper-left corner and stays there on every screen after this.
  const _lm = document.getElementById('omnia-logo-mark');
  if (_lm) _lm.classList.remove('hidden');
  // v6.7: same moment, the music mute button appears top-right.
  const _mb = document.getElementById('omnia-music-btn');
  if (_mb) _mb.classList.remove('hidden');
  const el = document.getElementById('omnia-splash');
  if (!el) return;
  el.style.opacity = '0';
  el.style.pointerEvents = 'none';
  setTimeout(() => { if (el.parentNode) el.parentNode.removeChild(el); }, 700);
}
// v6.3.1: the loading indicator — a ring of 12 Omnia-pink dots pulsing in
// sequence around a circle (pure CSS, no image file, no words). Each dot's
// pulse is staggered so the light travels around the ring, like an app's
// loading animation. The dots are positioned with a rotate+translate
// transform, so the pulse animation itself only changes opacity — the two
// never fight. Built once here; the splash status slot holds it while a
// model loads, and setModelStatus swaps in the error text on a failure.
const OMNIA_SPLASH_SPINNER = (() => {
  let dots = '';
  for (let i = 0; i < 12; i++) {
    dots += `<i style="transform:rotate(${i * 30}deg) translateY(-19px);animation-delay:${(i * 0.1).toFixed(1)}s"></i>`;
  }
  return `<span class="omnia-spinner" role="status" aria-label="Loading">${dots}</span>`;
})();
(function injectLogoSplash() {
  // v6.7.5: the STATIC cover — index.html already has a full-screen
  // opaque #omnia-splash (logo + OMNIA + dots + tap hint) from the very
  // first paint, so the raw studio can never flash before the logo.
  // Adopt it instead of building a second splash: clear the 120s
  // failsafe, wire the tap (it opens Choose Gender, not just dismiss),
  // and return. If the static cover is absent (an old cached index),
  // fall through and build the splash exactly as before.
  const _staticSplash = document.getElementById('omnia-splash');
  if (_staticSplash) {
    _staticSplash.classList.remove('omnia-static');
    _staticSplash.style.animation = 'none';
    _staticSplash.addEventListener('click', openCreator);
    return;
  }
  // v6.3.1: the dot-ring keyframes live in the document head (not inside the
  // splash), so replacing the spinner with an error message can never wipe
  // the animation CSS — a later load can bring the dots back.
  const splashStyle = document.createElement('style');
  splashStyle.id = 'omnia-splash-style';
  splashStyle.textContent = '@keyframes omniaDotPulse{0%,100%{opacity:.15}50%{opacity:1}}'
    + '.omnia-spinner{position:relative;display:block;width:46px;height:46px}'
    + '.omnia-spinner i{position:absolute;left:50%;top:50%;width:7px;height:7px;margin:-3.5px 0 0 -3.5px;border-radius:50%;background:#FF2E88;box-shadow:0 0 8px rgba(255,46,136,.8);animation:omniaDotPulse 1.2s ease-in-out infinite}';
  document.head.appendChild(splashStyle);
  const el = document.createElement('div');
  el.id = 'omnia-splash';
  el.style.cssText = 'position:fixed;inset:0;z-index:9999;background:#000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;cursor:pointer;transition:opacity .6s ease;font-family:\'Segoe UI\',system-ui,sans-serif;';
  el.innerHTML = `<svg width="300" height="283" viewBox="0 0 360 340" style="width:min(68vw,300px);height:auto;display:block" aria-label="Omnia logo">
  <defs>
    <linearGradient id="omniaChrome" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f2f2f5"/><stop offset="0.35" stop-color="#b9b9c2"/>
      <stop offset="0.6" stop-color="#5a5a63"/><stop offset="0.85" stop-color="#2e2e35"/>
      <stop offset="1" stop-color="#232329"/>
    </linearGradient>
    <linearGradient id="omniaBlade" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ff7ab8"/><stop offset="0.5" stop-color="#FF2E88"/>
      <stop offset="1" stop-color="#d10f66"/>
    </linearGradient>
    <filter id="omniaGlow" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="6" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>
  <circle cx="180" cy="160" r="100" fill="none" stroke="url(#omniaChrome)" stroke-width="30"/>
  <path d="M 109 89 A 100 100 0 0 1 180 60" fill="none" stroke="#ffffff" stroke-opacity="0.5" stroke-width="7" stroke-linecap="round"/>
  <g filter="url(#omniaGlow)">
    <polygon points="305.2,61.2 286.8,42.8 66,282" fill="url(#omniaBlade)"/>
    <line x1="296" y1="52" x2="66" y2="282" stroke="#ffd9ea" stroke-width="3" stroke-opacity="0.75"/>
    <circle cx="296" cy="52" r="15" fill="#17171f" stroke="#FF2E88" stroke-width="3"/>
    <line x1="306" y1="42" x2="334" y2="14" stroke="#14141a" stroke-width="17" stroke-linecap="round"/>
    <line x1="306.6" y1="28.6" x2="319.4" y2="41.4" stroke="#FF2E88" stroke-width="3"/>
    <line x1="317.6" y1="17.6" x2="330.4" y2="30.4" stroke="#FF2E88" stroke-width="3"/>
    <circle cx="334" cy="14" r="5" fill="#FF2E88"/>
  </g>
</svg>
<div style="font-size:34px;font-weight:800;letter-spacing:.5em;margin-left:.5em;color:#fff;text-shadow:0 0 18px rgba(255,46,136,.65)">OMNIA</div>
<div id="omnia-splash-status" style="font-size:13px;color:#f0abfc;min-height:48px;max-width:80vw;text-align:center;padding:0 20px;display:flex;align-items:center;justify-content:center">${OMNIA_SPLASH_SPINNER}</div>
<div style="font-size:11px;color:#8b93b0">Tap anywhere to enter</div>`;
  el.addEventListener('click', openCreator);
  document.body.appendChild(el);
})();

const stageWrap = document.getElementById('stage-wrap');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(32, stageWrap.clientWidth / stageWrap.clientHeight, 0.05, 30);
camera.position.set(0, 1.25, 2.35);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(stageWrap.clientWidth, stageWrap.clientHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.domElement.id = 'stage-canvas';
stageWrap.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 1.05, 0);
controls.update();

const dirLight = new THREE.DirectionalLight(0xffffff, 1.4);
dirLight.position.set(1, 2, 2);
scene.add(dirLight);
scene.add(new THREE.AmbientLight(0xffffff, 0.85));

const grid = new THREE.GridHelper(6, 24, 0xc084fc, 0x6b21a8);
scene.add(grid);

// ---------- ATMOSPHERE PARTICLES (each FX has its own shape + motion) ----------
let currentFx = 'motes';
let particleSystem = null;
let particleSeeds = [];

function makeFxTexture(kind) {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d');
  if (kind === 'petal') {
    ctx.translate(64, 64);
    ctx.rotate(0.7);
    const g = ctx.createLinearGradient(0, -38, 0, 38);
    g.addColorStop(0, '#ffd7ea');
    g.addColorStop(0.55, '#fb9ec9');
    g.addColorStop(1, '#f472b6');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(0, -40);
    ctx.bezierCurveTo(26, -22, 30, 12, 0, 42);
    ctx.bezierCurveTo(-30, 12, -26, -22, 0, -40);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.beginPath();
    ctx.ellipse(-6, -8, 6, 18, 0.3, 0, Math.PI * 2);
    ctx.fill();
  } else if (kind === 'bubble') {
    const g = ctx.createRadialGradient(46, 44, 4, 64, 64, 56);
    g.addColorStop(0, 'rgba(255,255,255,0.20)');
    g.addColorStop(0.7, 'rgba(140,200,255,0.06)');
    g.addColorStop(1, 'rgba(160,220,255,0.30)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(64, 64, 54, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(190,235,255,0.95)';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(64, 64, 52, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.95)';
    ctx.beginPath();
    ctx.ellipse(44, 40, 10, 6, -0.7, 0, Math.PI * 2);
    ctx.fill();
  } else if (kind === 'star') {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(64, 4);
    ctx.quadraticCurveTo(70, 52, 124, 64);
    ctx.quadraticCurveTo(70, 76, 64, 124);
    ctx.quadraticCurveTo(58, 76, 4, 64);
    ctx.quadraticCurveTo(58, 52, 64, 4);
    ctx.fill();
  } else if (kind === 'laser') {
    const g = ctx.createLinearGradient(44, 0, 84, 0);
    g.addColorStop(0, 'rgba(255,255,255,0)');
    g.addColorStop(0.5, 'rgba(255,255,255,1)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(44, 0, 40, 128);
  } else if (kind === 'snow') {
    const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 60);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.4, 'rgba(240,248,255,0.85)');
    g.addColorStop(1, 'rgba(220,240,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(64, 64, 60, 0, Math.PI * 2);
    ctx.fill();
  } else if (kind === 'rain') {
    const g = ctx.createLinearGradient(0, 8, 0, 120);
    g.addColorStop(0, 'rgba(255,255,255,0)');
    g.addColorStop(0.5, 'rgba(255,255,255,0.95)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(59, 8, 10, 112);
  } else if (kind === 'confetti') {
    const cols = ['#ff2e88', '#ffc83b', '#00e5ff', '#a3ff5e', '#c084fc', '#ffffff'];
    const spots = [[30, 30], [66, 22], [98, 36], [44, 66], [84, 74], [24, 98], [70, 104], [104, 92]];
    spots.forEach((s, i) => {
      ctx.save();
      ctx.translate(s[0], s[1]);
      ctx.rotate(0.5 + i * 0.8);
      ctx.fillStyle = cols[i % cols.length];
      ctx.fillRect(-15, -7, 30, 14);
      ctx.restore();
    });
  } else if (kind === 'heart') {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(64, 112);
    ctx.bezierCurveTo(10, 72, 16, 18, 46, 18);
    ctx.bezierCurveTo(58, 18, 64, 28, 64, 36);
    ctx.bezierCurveTo(64, 28, 70, 18, 82, 18);
    ctx.bezierCurveTo(112, 18, 118, 72, 64, 112);
    ctx.fill();
  } else { // soft glow dot (embers + motes)
    const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.35, 'rgba(255,255,255,0.55)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(64, 64, 62, 0, Math.PI * 2);
    ctx.fill();
  }
  return new THREE.CanvasTexture(c);
}

const FX_CONF = {
  petals:  { tex: 'petal',  color: 0xffffff, size: 0.11,  count: 70, blending: THREE.NormalBlending },
  embers:  { tex: 'glow',   color: 0xff8c3a, size: 0.055, count: 80, blending: THREE.AdditiveBlending },
  bubbles: { tex: 'bubble', color: 0xffffff, size: 0.13,  count: 55, blending: THREE.NormalBlending },
  sparks:  { tex: 'star',   color: 0xffe066, size: 0.07,  count: 80, blending: THREE.AdditiveBlending },
  lasers:  { tex: 'laser',  color: 0xc084fc, size: 0.30,  count: 42, blending: THREE.AdditiveBlending },
  motes:   { tex: 'glow',   color: 0xfef08a, size: 0.04,  count: 90, blending: THREE.AdditiveBlending },
  snow:    { tex: 'snow',   color: 0xffffff, size: 0.075, count: 240, blending: THREE.NormalBlending },
  pixie:   { tex: 'star',   color: 0xffa6e8, size: 0.05,  count: 130, blending: THREE.AdditiveBlending },
  rain:    { tex: 'rain',   color: 0x9fd8ff, size: 0.16,  count: 300, blending: THREE.NormalBlending },
  fireflies: { tex: 'glow', color: 0xa3ff5e, size: 0.045, count: 80, blending: THREE.AdditiveBlending },
  confetti: { tex: 'confetti', color: 0xffffff, size: 0.13, count: 170, blending: THREE.NormalBlending },
  hearts:  { tex: 'heart',  color: 0xff5e8a, size: 0.085, count: 70, blending: THREE.NormalBlending }
};

function buildParticles(fx) {
  if (particleSystem) {
    scene.remove(particleSystem);
    particleSystem.geometry.dispose();
    if (particleSystem.material.map) particleSystem.material.map.dispose();
    particleSystem.material.dispose();
    particleSystem = null;
  }
  const conf = FX_CONF[fx] || FX_CONF.motes;
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(conf.count * 3);
  particleSeeds = [];
  for (let i = 0; i < conf.count; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 4.2;
    pos[i * 3 + 1] = Math.random() * 3.0;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 2.8;
    particleSeeds.push({ s: 0.5 + Math.random(), p: Math.random() * Math.PI * 2, d: (Math.random() - 0.5) });
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({
    size: conf.size, map: makeFxTexture(conf.tex), color: conf.color,
    transparent: true, opacity: 0.9, depthWrite: false,
    blending: conf.blending, sizeAttenuation: true
  });
  particleSystem = new THREE.Points(geo, mat);
  scene.add(particleSystem);
}

function updateParticles(dt, t) {
  if (!particleSystem) return;
  const arr = particleSystem.geometry.attributes.position.array;
  const n = particleSeeds.length;
  for (let i = 0; i < n; i++) {
    const sd = particleSeeds[i];
    let x = arr[i * 3], y = arr[i * 3 + 1], z = arr[i * 3 + 2];
    if (currentFx === 'petals') {           // drift down, fluttering side to side
      y -= dt * 0.22 * sd.s;
      x += Math.sin(t * 1.6 + sd.p) * dt * 0.35;
      z += Math.cos(t * 1.2 + sd.p) * dt * 0.12;
      if (y < 0) { y = 3.0; x = (Math.random() - 0.5) * 4.2; }
    } else if (currentFx === 'bubbles') {   // rise and wobble
      y += dt * 0.30 * sd.s;
      x += Math.sin(t * 2.0 + sd.p) * dt * 0.18;
      if (y > 3.0) { y = 0.02; x = (Math.random() - 0.5) * 4.2; }
    } else if (currentFx === 'embers') {    // rise like fire sparks
      y += dt * 0.45 * sd.s;
      x += (Math.sin(t * 3.0 + sd.p) * 0.12 + sd.d * 0.10) * dt;
      if (y > 3.0) { y = 0.02; x = (Math.random() - 0.5) * 4.2; }
    } else if (currentFx === 'sparks') {    // fall fast like falling stars
      y -= dt * 1.15 * sd.s;
      x += sd.d * dt * 0.4;
      if (y < 0) { y = 3.0; x = (Math.random() - 0.5) * 4.2; }
    } else if (currentFx === 'lasers') {    // streak down diagonally, fast
      y -= dt * 2.4 * sd.s;
      x -= dt * 1.1 * sd.s;
      if (y < 0 || x < -2.4) { y = 3.0 + Math.random() * 0.5; x = (Math.random() - 0.1) * 4.2; }
    } else if (currentFx === 'snow') {      // snowfall: fall slow, swaying
      y -= dt * 0.35 * sd.s;
      x += Math.sin(t * 1.1 + sd.p) * dt * 0.30;
      z += Math.cos(t * 0.9 + sd.p) * dt * 0.08;
      if (y < 0) { y = 3.0; x = (Math.random() - 0.5) * 4.2; }
    } else if (currentFx === 'pixie') {     // pixie dust: swirl upward, twinkling
      y += dt * 0.12 * sd.s;
      x += Math.sin(t * 2.2 + sd.p) * dt * 0.25;
      z += Math.cos(t * 1.8 + sd.p) * dt * 0.25;
      if (y > 3.0) { y = 0.05; x = (Math.random() - 0.5) * 4.2; }
    } else if (currentFx === 'rain') {      // neon rain: fast straight fall
      y -= dt * 2.8 * sd.s;
      x -= dt * 0.35 * sd.s;
      if (y < 0) { y = 3.0; x = (Math.random() - 0.5) * 4.2; }
    } else if (currentFx === 'fireflies') { // fireflies: slow wandering glow
      y += Math.sin(t * 0.9 + sd.p) * dt * 0.10;
      x += Math.cos(t * 0.6 + sd.p) * dt * 0.15;
      z += Math.sin(t * 0.5 + sd.p) * dt * 0.10;
      if (y > 2.9) y = 2.85;
      if (y < 0.1) y = 0.15;
    } else if (currentFx === 'confetti') {  // confetti: flutter down
      y -= dt * 0.55 * sd.s;
      x += Math.sin(t * 6.0 + sd.p) * dt * 0.45;
      z += Math.cos(t * 5.0 + sd.p) * dt * 0.20;
      if (y < 0) { y = 3.0; x = (Math.random() - 0.5) * 4.2; }
    } else if (currentFx === 'hearts') {    // hearts: float up, swaying
      y += dt * 0.28 * sd.s;
      x += Math.sin(t * 1.7 + sd.p) * dt * 0.22;
      if (y > 3.0) { y = 0.02; x = (Math.random() - 0.5) * 4.2; }
    } else {                                 // motes: slow golden dust drift
      y += Math.sin(t * 0.7 + sd.p) * dt * 0.05 + dt * 0.02;
      x += Math.cos(t * 0.5 + sd.p) * dt * 0.06;
      if (y > 3.0) y = 0.05;
      if (y < 0) y = 2.9;
    }
    arr[i * 3] = x; arr[i * 3 + 1] = y; arr[i * 3 + 2] = z;
  }
  particleSystem.geometry.attributes.position.needsUpdate = true;
  if (currentFx === 'embers') particleSystem.material.opacity = 0.65 + Math.sin(t * 9.0) * 0.25;
  if (currentFx === 'pixie') particleSystem.material.opacity = 0.55 + Math.sin(t * 5.0) * 0.30;
  if (currentFx === 'fireflies') particleSystem.material.opacity = 0.60 + Math.sin(t * 2.6) * 0.30;
}

buildParticles('motes');

let currentVrm = null;
// v8.2: flat hand-sign pieces (flat-girl-2d.vrm v3) — the baked-in flat
// Peace V / Omnia triangle meshes (Piece_signPeace / Piece_signOmnia),
// hidden by default (scale 0 in the file). (Re)found in activateModel on
// every model switch. Null on every other model — and on the pre-v3
// flat-girl model, which has no such nodes (the v8.1 retune is the fallback).
let signPiecePeace = null;
let signPieceOmnia = null;
let currentHand = 'relaxed';
let currentExpr = 'neutral';
let currentStance = 'none';
let isPaused = false;
let modelFlipped = false;
let crownGroup = null;
let crownOrbit = null;
let crownVisible = true;
const clock = new THREE.Clock();
const FINGERS = ['Thumb', 'Index', 'Middle', 'Ring', 'Little'];
const targetRot = {};

function setTarget(boneName, x, y, z) {
  targetRot[boneName] = { x, y, z };
}

function attachCrown(vrm) {
  if (crownGroup && crownGroup.parent) crownGroup.parent.remove(crownGroup);
  crownGroup = new THREE.Group();
  crownOrbit = null;

  const goldMat = new THREE.MeshStandardMaterial({ color: 0xffc83b, metalness: 0.92, roughness: 0.18 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0x17171f, metalness: 0.95, roughness: 0.25 });
  const pinkGemMat = new THREE.MeshStandardMaterial({ color: 0xff2e88, emissive: 0xff2e88, emissiveIntensity: 0.85, roughness: 0.1 });
  const goldGemMat = new THREE.MeshStandardMaterial({ color: 0xffc83b, emissive: 0xff9d00, emissiveIntensity: 0.5, roughness: 0.1 });
  const cyanGemMat = new THREE.MeshStandardMaterial({ color: 0x00e5ff, emissive: 0x00e5ff, emissiveIntensity: 0.55, roughness: 0.1 });

  // Black-chrome band with gold rims: the dark legendary base
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.110, 0.104, 0.030, 32, 1, true), chromeMat);
  band.material.side = THREE.DoubleSide;
  crownGroup.add(band);

  const rimTop = new THREE.Mesh(new THREE.TorusGeometry(0.110, 0.0038, 10, 36), goldMat);
  rimTop.rotation.x = Math.PI / 2;
  rimTop.position.y = 0.015;
  crownGroup.add(rimTop);
  const rimBot = rimTop.clone();
  rimBot.position.y = -0.015;
  crownGroup.add(rimBot);

  // The Slash: a glowing Omnia-pink katana-slash gem across the front of the band
  const slash = new THREE.Mesh(new THREE.OctahedronGeometry(0.016, 0), pinkGemMat);
  slash.scale.set(0.32, 1.9, 0.45);
  slash.rotation.z = 0.65;
  slash.position.set(0, 0, 0.108);
  crownGroup.add(slash);

  // Gold spires with glowing orb tips; the front-center spire stands tallest
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    const isFront = i === 0;
    const isMain = i % 2 === 0;
    const h = isFront ? 0.088 : (isMain ? 0.058 : 0.038);
    const holder = new THREE.Group();
    holder.rotation.y = angle;
    const spire = new THREE.Mesh(new THREE.ConeGeometry(isFront ? 0.017 : 0.012, h, 4), goldMat);
    spire.position.set(0, 0.015 + h / 2, 0.107);
    spire.rotation.x = -0.13;
    holder.add(spire);
    const orb = new THREE.Mesh(new THREE.SphereGeometry(isFront ? 0.0075 : 0.0052, 12, 10), isFront ? pinkGemMat : goldGemMat);
    orb.position.set(0, 0.015 + h + 0.006, 0.112);
    holder.add(orb);
    crownGroup.add(holder);
  }

  // The crown jewel: a big Omnia-pink diamond at the front peak
  const jewel = new THREE.Mesh(new THREE.OctahedronGeometry(0.0155, 0), pinkGemMat);
  jewel.scale.set(1, 1.35, 1);
  jewel.position.set(0, 0.128, 0.115);
  crownGroup.add(jewel);

  // Halo orbit: three gems circle the crown on a tilted gold ring
  const tilt = new THREE.Group();
  tilt.rotation.x = 0.30;
  tilt.position.y = 0.055;
  crownOrbit = new THREE.Group();
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.148, 0.0016, 8, 48), goldMat);
  ring.rotation.x = Math.PI / 2;
  crownOrbit.add(ring);
  [pinkGemMat, goldGemMat, cyanGemMat].forEach((m, i) => {
    const a = (i / 3) * Math.PI * 2;
    const g = new THREE.Mesh(new THREE.OctahedronGeometry(0.0075, 0), m);
    g.position.set(Math.cos(a) * 0.148, 0, Math.sin(a) * 0.148);
    crownOrbit.add(g);
  });
  tilt.add(crownOrbit);
  crownGroup.add(tilt);

  const headBone = vrm.humanoid.getNormalizedBoneNode('head');
  if (headBone) {
    crownGroup.position.set(0, 0.145, -0.01);
    crownGroup.rotation.x = -0.12;
    crownGroup.visible = crownVisible;
    headBone.add(crownGroup);
  }
}

// ===== KATANA ACCESSORY (v6.2): the first Omnia accessory =====
// A katana carried diagonally across the back, handle over the right shoulder
// — the Slash logo is a katana slash, so this is the brand made wearable.
// Built from three.js primitives in code, exactly like the crown: no external
// model file. It rides every 3D model (Niecee, Ren, the realistic girl, the
// realistic male), unlike the crown which is Niecee's only. v8.0: it does
// NOT ride the true-2D paper-doll girl — a 3D katana on a flat card breaks
// the illusion. Default OFF — nobody's look changes until she turns it on.
let katanaGroup = null;
let katanaVisible = false;

// Per-model fit, measured lab61/lab61b/lab61f (outside-in rays, back surface at chest
// height): back surface z is Niecee -0.111 (chest bone z 0.019), Ren -0.113
// (chest 0.023), realistic girl -0.038 (chest 0.000), realistic male -0.054
// (chest -0.018), flat girl -0.107 (chest 0.019, v71). `back` is the chest-local
// z of the katana centerline: back-surface distance + sheath radius + a small
// gap, so the sheath rides just off the back instead of clipping into it —
// plus 0.025 of motion margin, because lab61 found the lower sheath pressed
// ~0.017-0.019 into the torso mid-dougie and in the gangster lean (the chest
// twists but the hips don't follow it), so the first offsets were too tight —
// plus a second 0.025 after the CORRECTED skinned measurement (lab61 v2)
// still showed -0.016 mid-dougie on Niecee and the realistic girl, and -0.012
// at rest on the realistic girl's shoulder-blade bulge (her back bulges to
// -0.086 at mid-back). The clip is partly lateral (chest twist swings the
// sheath sideways into the curved back), so the bump buys less than its full
// size mid-dance — the renders are the check that the rest gap still reads
// like a katana on a back and not a floating stick. tiltX was flipped to
// +0.08 after the side renders showed the sheath floating ~6cm off the back:
// positive tiltX brings the handle/guard closer over the shoulder (where the
// eye reads the carry) and swings the lower sheath further back (where the
// dougie clip happens), like a real strapped katana — top held close, tip
// angled away.
// scale: katana length by height ratio (Ren 1.958/1.640 = 1.19, realistic
// 1.590/1.640 = 0.97, realistic male 1.687/1.640 = 1.03). tiltZ: the diagonal — positive tips the handle toward
// -X, the anatomical right shoulder (chest local +X is her left, +Y up, +Z
// forward, measured lab61). tiltX: top forward over the shoulder, tip back.
// v8.0: NO flatGirl entry — the katana does not apply to the true-2D
// paper-doll girl (a 3D katana on a flat card breaks the illusion, same
// as the crown). attachKatana is never called with 'flatGirl'.
const KATANA_FIT = {
  niecee:    { scale: 1.00, back: -0.205, y: 0.02, tiltZ: 0.66, tiltX: 0.08 },
  ren:       { scale: 1.19, back: -0.215, y: 0.02, tiltZ: 0.66, tiltX: 0.08 },
  realistic: { scale: 0.97, back: -0.115, y: 0.02, tiltZ: 0.66, tiltX: 0.08 },
  // realistic male: chest-ray 0.037 (lab61f) + the same 0.077 margin as the
  // girl (0.038 + 0.077 = 0.115) — his back is nearly as shallow as hers.
  realisticMale: { scale: 1.03, back: -0.114, y: 0.02, tiltZ: 0.66, tiltX: 0.08 },
};

function buildKatana(scale) {
  const g = new THREE.Group();
  const blackMat = new THREE.MeshStandardMaterial({ color: 0x0d0d12, metalness: 0.6, roughness: 0.35 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0x17171f, metalness: 0.95, roughness: 0.25 });
  const wrapMat = new THREE.MeshStandardMaterial({ color: 0x111116, metalness: 0.1, roughness: 0.9 });
  const pinkMat = new THREE.MeshStandardMaterial({ color: 0xff2e88, emissive: 0xff2e88, emissiveIntensity: 0.85, roughness: 0.1 });
  const s = scale; // every size below is in Niecee metres, scaled per model

  // Sheath (saya): tapered black tube, tip at the bottom (-Y), mouth at the top.
  const sheath = new THREE.Mesh(new THREE.CylinderGeometry(0.017 * s, 0.012 * s, 0.60 * s, 20), blackMat);
  sheath.position.y = -0.14 * s;
  g.add(sheath);
  // Sheath tip cap (kojiri): pink.
  const tipCap = new THREE.Mesh(new THREE.CylinderGeometry(0.013 * s, 0.010 * s, 0.03 * s, 20), pinkMat);
  tipCap.position.y = -0.45 * s;
  g.add(tipCap);
  // Pink accent line down the outward face of the sheath (-Z = away from the back).
  const accent = new THREE.Mesh(new THREE.BoxGeometry(0.006 * s, 0.56 * s, 0.002 * s), pinkMat);
  accent.position.set(0, -0.14 * s, -0.016 * s);
  g.add(accent);
  // Guard (tsuba): black-chrome disc with a glowing pink edge.
  const guard = new THREE.Mesh(new THREE.CylinderGeometry(0.042 * s, 0.042 * s, 0.008 * s, 28), chromeMat);
  guard.position.y = 0.17 * s;
  g.add(guard);
  const guardEdge = new THREE.Mesh(new THREE.TorusGeometry(0.042 * s, 0.0025 * s, 8, 36), pinkMat);
  guardEdge.rotation.x = Math.PI / 2;
  guardEdge.position.y = 0.17 * s;
  g.add(guardEdge);
  // Handle (tsuka): black-wrapped grip above the guard, pink wrap bands.
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.015 * s, 0.015 * s, 0.26 * s, 16), wrapMat);
  handle.position.y = 0.31 * s;
  g.add(handle);
  for (let i = 0; i < 5; i++) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.0155 * s, 0.0022 * s, 8, 20), pinkMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = (0.20 + i * 0.055) * s;
    g.add(ring);
  }
  // Pommel cap (kashira): pink.
  const pommel = new THREE.Mesh(new THREE.CylinderGeometry(0.016 * s, 0.014 * s, 0.012 * s, 16), pinkMat);
  pommel.position.y = 0.445 * s;
  g.add(pommel);
  // Cord (sageo): a pink loop around the sheath just below the guard.
  const cord = new THREE.Mesh(new THREE.TorusGeometry(0.020 * s, 0.0025 * s, 8, 24), pinkMat);
  cord.rotation.x = Math.PI / 2;
  cord.position.y = 0.145 * s;
  g.add(cord);
  return g;
}

function attachKatana(vrm, key) {
  if (katanaGroup && katanaGroup.parent) katanaGroup.parent.remove(katanaGroup);
  const fit = KATANA_FIT[key] || KATANA_FIT.niecee;
  katanaGroup = buildKatana(fit.scale);
  const chestBone = vrm.humanoid.getNormalizedBoneNode('chest');
  if (chestBone) {
    katanaGroup.position.set(0, fit.y, fit.back);
    katanaGroup.rotation.set(fit.tiltX, 0, fit.tiltZ);
    katanaGroup.visible = katanaVisible;
    chestBone.add(katanaGroup);
  }
}

// ===== MODEL SWITCHER (v7.2): Niecee + Ren + the realistic girl + the realistic male + the flat girl =====
// Ren's file must sit next to script.js in the repo as Ren_1_tfkr.vrm (the exact
// name Niecee exported). The realistic girl's file is realistic-girl.vrm, the
// realistic male's is realistic-male.vrm and the true-2D girl's is
// flat-girl-2d.vrm — upload them to the repo root the same way (Upload
// files, NEVER the pencil icon, which wipes .vrm files to 2 bytes).
// Same Pages origin as Niecee C.vrm, so no CORS issue.
// She can rename Ren's file to Ren.vrm if she wants — but then MODELS.ren.url
// must change to './Ren.vrm' to match.
const MODELS = {
  niecee: { label: 'Niecee', url: './Niecee%20C.vrm' },
  ren: { label: 'Ren', url: './Ren_1_tfkr.vrm' },
  realistic: { label: 'Realistic Girl', url: './realistic-girl.vrm' },
  // v6.9: the realistic male (Route C neon bodysuit, like the girl). He has
  // NO name yet — Niecee picks names; the button says "Realistic Male".
  realisticMale: { label: 'Realistic Male', url: './realistic-male.vrm' },
  // v8.0: the TRUE-2D girl (paper-doll rig, built Dec 4 from her reference
  // picture — bob, big round eyes, toothy smile, polo + vest, shorts,
  // boots, fruit). 13 flat textured quads, NO 3D body, NO springs.
  // She has NO name yet — Niecee picks names; the button says "2D Girl".
  // The old flat-girl.vrm (v8, arms-down 3D build) is HELD — it is NOT
  // wired anywhere in this file and must NOT be uploaded for this slot:
  // the studio idle would splay its arms ~60 deg live. Upload target is
  // flat-girl-2d.vrm (md5 fb4ae5fc...), repo root, Upload files only.
  flatGirl: { label: 'Flat Girl', url: './flat-girl-2d.vrm' }
};
let activeModel = 'niecee';
const loadedModels = {}; // key -> vrm (kept in memory so switching back is instant)
let modelLoading = null; // key currently loading, or null
let modelLoadToken = 0; // monotonic load token — LOAD-MODEL RACE FIX (v7.1, pre-existing since v6.0): loadModel's success callback used to activate unconditionally, so Niecee's slow initial load (~90s) could land AFTER the user picked another model and yank the stage back to her. Every load now captures ++modelLoadToken; a callback activates ONLY if its token is still the latest — a stale load is cached for later but never touches the stage or the status line.
let modelStatusEl = null; // status line under the switcher buttons (injected below)
// Camera framing per model, measured lab55: Ren is 1.19x her height
// (1.958 vs 1.640; hips 1.118 vs 0.939; head 1.723 vs 1.417). Niecee's
// numbers are exactly the v5.9 values — her framing does not change.
const CAMERA_HOME = {
  niecee: { camY: 1.25, targetY: 1.05 },
  ren: { camY: 1.49, targetY: 1.25 },
  // realistic girl: height ratio 1.590/1.640 = 0.970 x Niecee's (lab58)
  realistic: { camY: 1.21, targetY: 1.02 },
  // realistic male: height ratio 1.687/1.640 = 1.029 x Niecee's (lab62)
  realisticMale: { camY: 1.29, targetY: 1.08 },
  // v8.0 true-2D girl: her hips (0.939) are EXACTLY Niecee's and her
  // height (1.68) is Niecee's (1.64) to the same framing — the home
  // camera is Niecee's. (Her HEAD bone is lower, 1.329 — that only
  // moves the face cam, below.)
  // v8.1: pulled back + re-aimed for her — at the shared home camera
  // (z 2.35, targetY 1.05) her boots sit entirely behind the bottom
  // control bar, and even zoomed out to z 2.91 they only peek below it.
  // Projected (FOV 32 deg, 800 px stage): camZ 3.5 + targetY 0.80 puts
  // her boots' bottom at ~y 705 (bar top ~725) and her head at ~y 139,
  // so she fills the stage with the boots clear. camZ is per-model
  // (other models keep the shared 2.35).
  flatGirl: { camY: 1.25, targetY: 0.80, camZ: 3.5 }
};
const CAMERA_FACE = {
  niecee: { cam: [0, 1.44, 0.90], target: [0, 1.42, 0] },
  ren: { cam: [0, 1.75, 1.07], target: [0, 1.73, 0] },
  // realistic girl: head height ratio 1.434/1.417 = 1.012 x Niecee's (lab58)
  realistic: { cam: [0, 1.46, 0.91], target: [0, 1.44, 0] },
  // realistic male: head height ratio 1.520/1.417 = 1.073 x Niecee's (lab62)
  realisticMale: { cam: [0, 1.55, 0.97], target: [0, 1.52, 0] },
  // v8.0 true-2D girl: her head bone is at 1.329 (eyes ~1.32), NOT
  // Niecee's 1.417 — the v7.2 comment claiming 1.417 was wrong for this
  // model (it was true of the v7/v8 3D flat girl, not the paper doll).
  // Aim the face cam at her real face (target 1.33) and stand a touch
  // further back (1.00) so the wide bob fits the frame.
  flatGirl: { cam: [0, 1.36, 1.00], target: [0, 1.33, 0] }
};

function setModelStatus(msg) {
  if (modelStatusEl) modelStatusEl.textContent = msg;
  // v6.3.1: the splash shows dots, not words, while a model loads — so a
  // "Loading …" message only means "keep the dots showing". A load failure
  // is different: the dots are replaced by the error text in that same
  // spot, so she always gets an explanation and the splash never traps
  // her on a black screen with just a spinner. (If a new load starts after
  // an error, the dots come back.)
  if (!splashDismissed) {
    const s = document.getElementById('omnia-splash-status');
    if (!s) return;
    if (msg && msg.indexOf('Could not load') !== -1) {
      s.textContent = msg;
    } else if (!s.querySelector('.omnia-spinner')) {
      s.innerHTML = OMNIA_SPLASH_SPINNER;
    }
  }
}

const MODEL_BUTTON_LABELS = { niecee: '💗 Niecee', ren: '🖤 Ren', realistic: '💜 Realistic', realisticMale: '💙 Realistic Male', flatGirl: '🎨 2D Girl' };
function updateModelButtons() {
  document.querySelectorAll('.model-btn').forEach(b => {
    const k = b.dataset.model;
    b.classList.toggle('active', k === activeModel);
    b.textContent = (MODEL_BUTTON_LABELS[k] || k) + (modelLoading === k ? ' …' : '');
  });
}

function activateModel(key, vrm) {
  // Stop every trace of motion state from the previous model so nothing bleeds
  // across: a clip mid-play holds a snapshot of the OLD model's bones, and
  // mocapRestHip is the OLD model's rest hip height. Both must be cleared.
  mocapStop(); mocapClip = null; mocapClipName = ''; mocapFrom = null; mocapRestHip = null;
  mocapWeight = 0; mocapTargetWeight = 0; mocapTime = 0; mocapFade = 1;
  for (const k in boneVel) delete boneVel[k];
  if (currentVrm) scene.remove(currentVrm.scene);
  currentVrm = vrm;
  vrm.scene.rotation.y = modelFlipped ? Math.PI : 0;
  vrm.scene.position.set(0, 0, 0);
  scene.add(vrm.scene);
  // v6.9 SPRING-INIT FIX (three-vrm 2.1.0, VRM 1.0 — see AGENTS.md): the spring
  // manager's setInitState() runs at load, before the scene's matrixWorld is
  // ever computed, so spring tails init at the wrong world position and the
  // first vrm.update() flips them 180° (lab69: 22 of Niecee's 53 spring joints
  // flipped without this line; max 1.8° of settling with it). One
  // updateMatrixWorld here, before any vrm.update(), keeps them down. Runs
  // for every model that lands on stage — Niecee's twin-tails need it, and
  // the v7/v8 flat girl's twin-tails needed it too. v8.0: the true-2D girl
  // has NO spring bones at all (springBoneManager absent, lab80), so for
  // her this line is a safe no-op — it just computes matrices.
  vrm.scene.updateMatrixWorld(true);
  // v8.2: (re)find the flat sign pieces on the model that just landed and
  // hide them. They are baked at scale 0, so this is belt-and-braces for
  // any model that ships them visible — and it re-arms them on every switch
  // back to her. Null on every other model.
  signPiecePeace = vrm.scene.getObjectByName('Piece_signPeace');
  signPieceOmnia = vrm.scene.getObjectByName('Piece_signOmnia');
  setSignPieceVisible(signPiecePeace, false);
  setSignPieceVisible(signPieceOmnia, false);
  activeModel = key;
  const home = CAMERA_HOME[key];
  camera.position.set(0, home.camY, home.camZ || 2.35);
  controls.target.set(0, home.targetY, 0);
  controls.update();
  // v8.0: the gold crown is NIECEE'S ONLY now — the true-2D paper-doll
  // girl does NOT wear it (a 3D crown on a flat paper-doll head breaks
  // the illusion; the v7/v8 3D flat girl wore it, she does not). On any
  // other model the existing crown is taken off the stage; switching
  // back to Niecee rebuilds it on her.
  if (key === 'niecee') attachCrown(vrm);
  else if (crownGroup && crownGroup.parent) crownGroup.parent.remove(crownGroup);
  // The katana rides every 3D model — re-attach it to the new model's chest
  // when it is on (same rebuild pattern as the crown, but not Niecee-only).
  // v8.0: NEVER on the true-2D girl — a 3D katana on a flat card breaks
  // the illusion the same way the crown would.
  if (katanaVisible && key !== 'flatGirl') attachKatana(vrm, key);
  else if (katanaGroup && katanaGroup.parent) katanaGroup.parent.remove(katanaGroup);
  const ct = document.getElementById('crown-toggle');
  if (ct) {
    ct.style.opacity = (key === 'niecee') ? '' : '0.35';
    ct.style.pointerEvents = (key === 'niecee') ? '' : 'none';
  }
  // The wardrobe katana row (page 3) dims for her too — syncWizardKatana
  // is model-aware (v8.0) and no-ops when its button is not built yet.
  syncWizardKatana();
  // v6.7.5: the model landing on stage does NOTHING to the opening —
  // the logo splash stays up until the 40s deadline or a tap on it
  // (openCreator), and the wizard never opens from here. The model
  // loads silently behind the splash and is first seen on the style
  // page, after a gender pick.
  // The chosen skin tone + height ride along to every model that lands here.
  applyWizardLook(vrm);
  updateModelButtons();
}

function loadModel(key) {
  if (key === activeModel && currentVrm) return;
  if (loadedModels[key]) { activateModel(key, loadedModels[key]); setModelStatus(''); return; }
  if (modelLoading === key) return; // already fetching — Niecee stays on stage meanwhile
  modelLoading = key;
  const myToken = ++modelLoadToken; // this load's token — only the latest load may activate
  setModelStatus('Loading ' + MODELS[key].label + '…');
  updateModelButtons();
  loader.load(MODELS[key].url, (gltf) => {
    const vrm = gltf.userData.vrm;
    if (!vrm) {
      if (myToken !== modelLoadToken) return; // stale — a newer load owns the status now
      modelLoading = null;
      setModelStatus('Could not load ' + MODELS[key].label + ' — that file has no VRM in it.');
      updateModelButtons();
      return;
    }
    VRMUtils.removeUnnecessaryVertices(gltf.scene);
    vrm.scene.rotation.y = 0;
    loadedModels[key] = vrm; // cache even a stale load — switching back later is instant
    if (myToken !== modelLoadToken) return; // STALE LOAD: a newer load started meanwhile — never activate, never touch the status; the stage belongs to the newer load
    modelLoading = null;
    activateModel(key, vrm);
    setModelStatus('');
    console.log(MODELS[key].label + ' loaded successfully!');
  }, undefined, (err) => {
    if (myToken !== modelLoadToken) return; // stale — a newer load owns the status now
    modelLoading = null;
    console.error('VRM load error:', err);
    // Plain words, no silent fallback: Niecee stays on stage, the missing
    // model is not faked.
    setModelStatus('Could not load ' + MODELS[key].label + ' — upload ' + MODELS[key].url.replace('./', '') + ' to the repo first, then tap again.');
    updateModelButtons();
  });
}

window.switchModel = (key) => { loadModel(key); };

// v6.7.5: the model switcher is GONE from the sidebar — Niecee's
// correction (Nov 30): the final studio page shows ONLY the 7 dropdown
// rows. The model is picked in wizard step 2, so the studio does not
// need a switcher. window.switchModel / updateModelButtons stay
// (harmless no-ops with no buttons), and modelStatusEl stays null —
// setModelStatus guards it, and the load status still shows in the
// splash while it is up.

// ===== CREATE YOUR AVATAR WIZARD (v6.8) =====
// Niecee's 40-second opening (Nov 30, corrected 22:06 ET): the opening
// shows ONLY THE LOGO, then Choose Gender, then the avatar shows after
// picking the gender. The 40-second AVATAR SHOWCASE is REMOVED — no
// avatar on stage before Choose Gender, no "Tap to continue" hint, no
// full-screen stage. The logo (the static cover in index.html, then the
// JS splash) stays up until 40 seconds from page open, OR the user
// taps — it does NOT fade early when the model loads. Tap anywhere
// skips straight to the LOG IN / SIGN UP screen (v6.8); the wizard
// opens only when the auth flow completes. If the model has NOT loaded by 40s,
// Choose Gender opens anyway (page 1 is full-screen and needs no
// avatar); the model keeps loading behind it and shows on page 2 as
// usual. Once the creator (or the studio) is open, the opening never
// comes back — reopening the wizard does NOT re-trigger it. The 40s
// clock starts at page open (module load — the earliest the code can
// run; the splash appears at the same moment), NOT at model load.
// v6.7.4 added a 6th skin tone, "Dark", darker than Rich, for
// dark-skinned users — same live behaviour as the other five tones.
// v6.7.5 (Niecee's correction from her live video, Nov 30): the wizard
// is back to THREE steps — step 4 ("Your signature") is GONE. Hand
// gesture + facial expression picks do NOT belong in the wizard; they
// live in the studio's Hand Gestures / Face tabs, like Poses, Stances,
// Moves, Stage and FX. So: page 1 "Choose gender" ONE BIG FULL-SCREEN
// page with NO avatar; page 2 "Choose a style" split (avatar on the
// side); page 3 "Style your character" — skin tone + height (real,
// live) at the top, then the WARDROBE (katana = REAL On/Off toggle;
// Headphones / Sunglasses / Chain, Tops / Bottoms / Shoes are
// "coming next"); Done is on page 3 now. The studio's OWN setHand /
// setExpr are untouched — they belong to the tabs.
// Cards say PLAIN "Male" / "Female" / "Non-binary" and "Anime" /
// "Realistic" / "2D" — no model names, no "ready now" subtitles. A
// combo with no model still says so honestly, but only as an explanation
// shown when you tap it: the arrow stays disabled and no wrong model
// ever loads. Hairstyle / eyes / lips / eyebrows / ears / nose are
// "coming next", never dead buttons.
// v6.8 (Niecee approved the visual outline, Nov 30, 22:56 ET): after
// the 40-second logo opening comes LOG IN / SIGN UP, then (sign-up
// only) HOW OLD ARE YOU?, then (under 18 only) KID MODE, then
// (sign-up only) USERNAME + LOCATION, then Create your avatar (the
// 3-step wizard, unchanged). Log-in SKIPS the age screen — the age is
// already known from the account. The wizard NO LONGER auto-opens
// after the splash: openCreator opens the AUTH screen instead, and
// the wizard opens only when the auth flow completes. FRONT-END ONLY:
// no network calls, no real account storage, no password checking —
// the fields collect the info and the flow proceeds. Real accounts (a
// login that actually saves) need the Stage 3 backend. No Parent
// Portal yet (it comes after the screens) and no social / livestream
// parts — the social part is NOT yet. Kid mode (her rule, Nov 30,
// 22:47 ET): younger kids CANNOT use the social or livestream part —
// just the avatar and the gaming part. The studio has no social or
// livestream parts to lock yet, so the lock is recorded in the flow
// state (kidMode) and shown on the Kid Mode screen; when those parts
// are built (Stages 3-4), kid mode keeps younger kids out of them.

// (v6.7, second pass) Page 1's heading is just "Choose gender" — plain,
// nothing extra. And the Omnia logo stays on screen after the splash
// fades: a small Slash mark, top-left, on every screen after that (all
// wizard pages and the studio). It reuses the splash's Slash SVG exactly
// (same shapes and gradients, ids renamed so the two copies never clash)
// and is revealed from dismissSplash(), so it appears the moment the
// splash clears. It never takes taps (pointer-events: none).

// The Slash mark, small — the splash's SVG verbatim except the def ids
// are renamed (omniaChromeMark / omniaBladeMark / omniaGlowMark).
const OMNIA_LOGO_MARK_SVG = '<svg viewBox="0 0 360 340" aria-label="Omnia logo">' +
  '<defs>' +
    '<linearGradient id="omniaChromeMark" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#f2f2f5"/><stop offset="0.35" stop-color="#b9b9c2"/>' +
      '<stop offset="0.6" stop-color="#5a5a63"/><stop offset="0.85" stop-color="#2e2e35"/>' +
      '<stop offset="1" stop-color="#232329"/>' +
    '</linearGradient>' +
    '<linearGradient id="omniaBladeMark" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#ff7ab8"/><stop offset="0.5" stop-color="#FF2E88"/>' +
      '<stop offset="1" stop-color="#d10f66"/>' +
    '</linearGradient>' +
    '<filter id="omniaGlowMark" x="-40%" y="-40%" width="180%" height="180%">' +
      '<feGaussianBlur stdDeviation="6" result="b"/>' +
      '<feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>' +
    '</filter>' +
  '</defs>' +
  '<circle cx="180" cy="160" r="100" fill="none" stroke="url(#omniaChromeMark)" stroke-width="30"/>' +
  '<path d="M 109 89 A 100 100 0 0 1 180 60" fill="none" stroke="#ffffff" stroke-opacity="0.5" stroke-width="7" stroke-linecap="round"/>' +
  '<g filter="url(#omniaGlowMark)">' +
    '<polygon points="305.2,61.2 286.8,42.8 66,282" fill="url(#omniaBladeMark)"/>' +
    '<line x1="296" y1="52" x2="66" y2="282" stroke="#ffd9ea" stroke-width="3" stroke-opacity="0.75"/>' +
    '<circle cx="296" cy="52" r="15" fill="#17171f" stroke="#FF2E88" stroke-width="3"/>' +
    '<line x1="306" y1="42" x2="334" y2="14" stroke="#14141a" stroke-width="17" stroke-linecap="round"/>' +
    '<line x1="306.6" y1="28.6" x2="319.4" y2="41.4" stroke="#FF2E88" stroke-width="3"/>' +
    '<line x1="317.6" y1="17.6" x2="330.4" y2="30.4" stroke="#FF2E88" stroke-width="3"/>' +
    '<circle cx="334" cy="14" r="5" fill="#FF2E88"/>' +
  '</g></svg>';

const WIZARD_MODELS = {
  female: { anime: 'niecee', realistic: 'realistic', '2d': 'flatGirl' },
  male: { anime: 'ren', realistic: 'realisticMale', '2d': null },
  nonbinary: { anime: null, realistic: null, '2d': null }
};
const WIZARD_STYLES = [
  { key: 'anime', icon: '✨', name: 'Anime' },
  { key: 'realistic', icon: '📷', name: 'Realistic' },
  { key: '2d', icon: '✏️', name: '2D' }
];
// v6.7.1: the avatar that appears from the style page onward, per picked
// gender — the gender's default. Non-binary has no model (null): the
// stage area shows the honest note instead of a wrong model.
const WIZARD_GENDER_DEFAULTS = { female: 'niecee', male: 'ren', nonbinary: null };
// Skin tones are multipliers on the model's own skin texture (its real
// colour is kept, the tone just deepens it). "Her skin" is 1.0 = untouched.
// v6.7.4: a 6th tone, "Dark", darker than Rich, for dark-skinned users.
const WIZARD_SKINS = [
  { key: 'original', name: 'Her skin', swatch: '#f2c9a8', mult: [1.00, 1.00, 1.00] },
  { key: 'lighttan', name: 'Light tan', swatch: '#d9a986', mult: [0.92, 0.84, 0.76] },
  { key: 'warmtan', name: 'Warm tan', swatch: '#b57e56', mult: [0.82, 0.68, 0.55] },
  { key: 'deep', name: 'Deep', swatch: '#8a5a3b', mult: [0.68, 0.52, 0.40] },
  { key: 'rich', name: 'Rich', swatch: '#6b4226', mult: [0.55, 0.40, 0.30] },
  { key: 'dark', name: 'Dark', swatch: '#3a2210', mult: [0.36, 0.25, 0.18] }
];
// Features that need new assets (no hairstyle/eye/lip/brow/ear/nose meshes
// exist for any model) — shown as "coming next", never as fake controls.
const WIZARD_COMING_NEXT = ['Hairstyle', 'Eyes', 'Lips', 'Eyebrows', 'Ears', 'Nose'];
// v6.7.3, step 3 wardrobe: accessories that need new assets (no
// headphone / sunglasses / chain meshes exist for any model) — shown as
// "coming next", never as fake controls. The katana is the one accessory
// that really exists (built v6.2) and gets a real toggle, not a chip.
const WIZARD_ACCESSORY_NEXT = ['Headphones', 'Sunglasses', 'Chain'];

let wizardGender = null, wizardStyle = null;
let wizardSkin = 'original', wizardHeight = 1.0;
let wizardPage = 1, wizardIsOpen = false;

// --- kid-size avatars (v7.0, her decision Dec 2) ---
// The age pick sets the DEFAULT height, so younger kids get a kid-sized
// avatar instead of an adult-sized one. 7–9: 0.80x (and the slider can go
// down to 0.75x); 10–12: 0.90x; 13–17 / 18+: 1.00x. The slider still
// works — the age only sets the starting height, and the user can move
// it. Log-in skips age, so it stays 1.00x. The scale rides on
// vrm.scene.scale (feet stay planted — applyHeightTo scales about the
// floor), and applyWizardLook re-applies it to every model that lands.
const AGE_HEIGHT_DEFAULT = { '7-9': 0.80, '10-12': 0.90, '13-17': 1.00, '18+': 1.00 };
function wizardHeightMin() { return authAgeBand === '7-9' ? 0.75 : 0.90; }
function applyAgeHeightDefault() {
  wizardHeight = authAgeBand ? (AGE_HEIGHT_DEFAULT[authAgeBand] ?? 1.00) : 1.00;
  const h = document.getElementById('wiz-height');
  if (h) { h.min = String(wizardHeightMin()); h.value = String(wizardHeight); }
  updateHeightLabel();
  applyHeightTo(currentVrm, wizardHeight);
}

// --- the 40-second logo-only opening (v6.7.5) ---
// The clock starts at PAGE OPEN — this block evaluates at module load,
// the earliest the code can run (the logo splash appears at the same
// moment), NOT at model load. The whole opening is capped at 40s from
// page open, and it shows ONLY THE LOGO: the static cover (index.html,
// from the very first paint) hands off to the JS splash (logo + OMNIA
// + pink dot ring + "Tap anywhere to enter"). The splash does NOT fade
// early when the model loads — the model lands on stage silently
// behind it (activateModel no longer dismisses the splash or opens
// anything). The avatar is first seen on the style page, after a
// gender pick. There is NO avatar showcase, NO "Tap to continue"
// hint, NO full-screen stage class — that whole v6.7.4
// showcase was removed by Niecee's correction (Nov 30, 22:06 ET).
const INTRO_MS = 40000;
const INTRO_T0 = Date.now();
let openingDone = false;
// Lab hook (not a product setting): a URL param (?introMs=3000) or
// window.__omniaIntroMs shortens the intro so the lab can verify the
// auto-advance without waiting 40 real seconds. The live site has no
// param, so it always gets the real 40s.
function introDurationMs() {
  const q = new URLSearchParams(location.search).get('introMs');
  const fromUrl = q !== null ? parseInt(q, 10) : NaN;
  const fromHook = (typeof window.__omniaIntroMs === 'number') ? window.__omniaIntroMs : NaN;
  const v = Number.isFinite(fromUrl) ? fromUrl : fromHook;
  return (Number.isFinite(v) && v >= 0) ? v : INTRO_MS;
}
function introRemainingMs() {
  return Math.max(0, introDurationMs() - (Date.now() - INTRO_T0));
}
// Open the creator: dismiss the splash (if it is still up) and open
// the LOG IN / SIGN UP screen (v6.8). Fires once — from the 40s
// deadline, or from a tap on the splash (the splash's click handler
// calls this, not dismissSplash alone). The wizard opens only when
// the auth flow completes (log-in, or sign-up through age / kid mode /
// username + location) — never from here. The opening never replays:
// the auth screen opens once here; reopening the wizard calls
// openWizard() directly and never comes back here.
function openCreator() {
  if (openingDone) return;
  openingDone = true;
  if (!splashDismissed) dismissSplash();
  if (!authAutoOpened) { authAutoOpened = true; openAuth(); }
}
// The 40s deadline from page open. Fires once, whatever the model is
// doing — if the model has NOT loaded by 40s, the auth screen opens
// anyway (it is full-screen and needs no avatar). The splash is
// dismissed too, so the page is actually visible — the load status /
// error still shows in the sidebar status line (setModelStatus writes
// there too). The model keeps loading behind the auth screen and shows
// on the wizard's style page.
setTimeout(() => { openCreator(); }, introDurationMs());

// --- skin tone: which materials are skin? ---
// VRoid models (Niecee, Ren): MToon materials named N00_000_00_Face_00_SKIN
// and N00_000_00_Body_00_SKIN (measured on the real files, lab inspect).
// The "(Outline)" copies of those materials are NOT tinted — the dark
// outline stays dark while the skin deepens.
// The realistic models (MakeHuman): one skin material, literally named "body"
// — the suit is a separate mesh/material, so only skin is tinted.
// The flat girl (Blender, v7.1): MToon_Skin — contains "skin", so it
// tints like the VRoid ones (verified v71 from her material list:
// 2d-avatar/flat-inspect-v6.txt, mat[0] MToon_Skin, her only skin mat).
function isSkinMaterial(m) {
  const n = (m.name || '').toLowerCase();
  if (n.indexOf('outline') !== -1) return false;
  if (n.indexOf('skin') !== -1) return true;
  return n === 'body';
}
function applySkinToneTo(vrm, skinKey) {
  if (!vrm) return;
  const tone = WIZARD_SKINS.find(s => s.key === skinKey) || WIZARD_SKINS[0];
  vrm.scene.traverse(o => {
    if (!o.isMesh && !o.isSkinnedMesh) return;
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    for (const m of mats) {
      if (!m || !isSkinMaterial(m) || !m.color) continue;
      // Remember the model's own colour once, so every tone is measured
      // from the original — tones never stack on each other.
      if (!m.userData.wizOrigColor) m.userData.wizOrigColor = m.color.clone();
      m.color.copy(m.userData.wizOrigColor).multiply(new THREE.Color(tone.mult[0], tone.mult[1], tone.mult[2]));
    }
  });
}
function applyHeightTo(vrm, h) {
  if (!vrm) return;
  // Scale about the floor (feet sit at y≈0 in model space), so the feet
  // stay planted and dances keep working.
  vrm.scene.scale.setScalar(h);
}
// Re-apply the wizard's look to whatever model just landed on stage —
// switching models never silently resets the skin tone or height.
function applyWizardLook(vrm) {
  applySkinToneTo(vrm, wizardSkin);
  applyHeightTo(vrm, wizardHeight);
}

// --- open / close ---
// v6.7.5: the old maybe-open helper is GONE — the model landing on
// stage no longer opens anything. The creator opens from the 40s
// deadline or a tap on the splash (openCreator, above), never from
// activateModel. v6.8: openCreator opens the AUTH screen; the wizard
// opens only when the auth flow completes (authLogin /
// authProfileContinue, below).
function openWizard() {
  const w = document.getElementById('omnia-wizard');
  if (!w) return;
  wizardIsOpen = true;
  // Page 1 is full-screen: hide the stage (visibility, not display — the
  // renderer measures stageWrap.clientWidth/Height) so the avatar is not
  // visible or painted anywhere on the "Choose gender" page. The opaque
  // overlay covers the rest of the studio too. Split mode (pages 2-3)
  // is off until wizardGo(2) turns it on.
  document.body.classList.add('wizard-open');
  document.body.classList.remove('wizard-split');
  w.classList.remove('split');
  w.classList.remove('hidden');
  updateNoModelNote();
  // Always restart the flow at step 1 — reopening mid-flow at step 3
  // was confusing. The picks themselves (gender/style/skin/height) are
  // kept and shown highlighted.
  wizardPage = 1;
  wizardGo(wizardPage);
  syncWizardPicks();
}
function closeWizard() {
  const w = document.getElementById('omnia-wizard');
  if (!w) return;
  wizardIsOpen = false;
  // The avatar pops up now — in v6.7.1 she may already have been visible
  // on pages 2-3; closing just hands the whole studio back.
  document.body.classList.remove('wizard-open');
  document.body.classList.remove('wizard-split');
  w.classList.remove('split');
  w.classList.add('hidden');
  updateNoModelNote();
}
function syncWizardPicks() {
  document.querySelectorAll('#wiz-page-1 .wiz-card').forEach(c => {
    c.classList.toggle('picked', c.dataset.gender === wizardGender);
  });
  document.querySelectorAll('#wiz-style-cards .wiz-card').forEach(c => {
    c.classList.toggle('picked', c.dataset.style === wizardStyle);
  });
  document.querySelectorAll('#wiz-skin-swatches .wiz-swatch').forEach(s => {
    s.classList.toggle('picked', s.dataset.skin === wizardSkin);
  });
  const h = document.getElementById('wiz-height');
  if (h) { h.min = String(wizardHeightMin()); h.value = String(wizardHeight); }
  updateHeightLabel();
  syncWizardKatana();
}
function updateHeightLabel() {
  const l = document.getElementById('wiz-height-label');
  if (!l) return;
  const pct = Math.round(wizardHeight * 100);
  l.textContent = 'Height: ' + wizardHeight.toFixed(2) + '×' +
    (wizardHeight === 1 ? ' — her height' : wizardHeight > 1 ? ' — a little taller' : ' — a little shorter') +
    '  (' + pct + '%)';
}

// --- pages ---
function wizardGo(n) {
  wizardPage = n;
  // v6.7.1: page 1 is full-screen (no avatar); from page 2 on the wizard
  // becomes a right-hand panel and the avatar shows on the stage beside
  // it. body.wizard-split is what un-hides the stage (see the CSS).
  const split = n >= 2;
  const w = document.getElementById('omnia-wizard');
  if (w) w.classList.toggle('split', split);
  document.body.classList.toggle('wizard-split', split);
  document.querySelectorAll('.wiz-page').forEach(p => p.classList.remove('active'));
  const page = document.getElementById('wiz-page-' + n);
  if (page) page.classList.add('active');
  const steps = document.getElementById('wiz-steps');
  if (steps) steps.textContent = 'Step ' + n + ' of 3';
  const next = document.getElementById('wiz-next');
  const done = document.getElementById('wiz-done');
  if (next) next.classList.toggle('hidden', n === 3);
  if (done) done.classList.toggle('hidden', n !== 3);
  if (n === 2) { wizardRenderStyles(); wizardShowGenderModel(); }
  if (n === 3) syncWizardKatana();
  updateNoModelNote();
  updateWizardNext();
}
// v6.7.1: the avatar appears from the style page onward — the picked
// gender's default (Female -> Niecee, Male -> Ren), or the style already
// picked if there is one. loadModel is a no-op when that model is
// already on stage, so going back and forth never reloads it.
function wizardShowGenderModel() {
  if (!wizardGender) return;
  const styleModel = wizardStyle ? WIZARD_MODELS[wizardGender][wizardStyle] : null;
  const key = styleModel || WIZARD_GENDER_DEFAULTS[wizardGender];
  if (key) loadModel(key);
}
// v6.7.1: Non-binary has no model — on pages 2-3 the stage area shows an
// honest note instead of a wrong model. The note is an overlay over the
// stage (see the CSS); the model loaded at startup stays hidden behind it.
function updateNoModelNote() {
  const note = document.getElementById('wiz-nomodel');
  if (!note) return;
  note.classList.toggle('show', wizardIsOpen && wizardPage >= 2 && wizardGender === 'nonbinary');
}
function updateWizardNext() {
  const next = document.getElementById('wiz-next');
  if (!next) return;
  if (wizardPage === 1) next.disabled = !wizardGender;
  else if (wizardPage === 2) next.disabled = !wizardStyle;
  else if (wizardPage === 3) next.disabled = false; // skin/height have defaults; the wardrobe is optional
}
function wizardNext() {
  if (wizardPage === 1 && wizardGender) wizardGo(2);
  else if (wizardPage === 2 && wizardStyle) wizardGo(3);
}
function wizardDone() {
  closeWizard();
}

// --- page 1: gender ---
function wizardPickGender(g, btn) {
  const note = document.getElementById('wiz-gender-note');
  if (g === 'nonbinary') {
    // v6.7.1: Non-binary has no model, but it is still a real pick now —
    // the arrow stays ENABLED so she can go on and look at the style
    // page (where the honest "No model for this yet" note sits over the
    // stage and every style explains itself as not built). It is NOT a
    // subtitle on the card: tapping explains, and nothing wrong loads.
    wizardGender = 'nonbinary';
    wizardStyle = null;
    document.querySelectorAll('#wiz-page-1 .wiz-card').forEach(c => c.classList.toggle('picked', c === btn));
    if (note) note.textContent = 'Non-binary isn\'t built yet — no model for this yet. You can still go on and look, but no avatar will show until a model is made.';
    updateWizardNext();
    return;
  }
  if (wizardGender === g) return;
  wizardGender = g;
  // A style only means something for its gender — changing gender clears it.
  wizardStyle = null;
  if (note) note.textContent = '';
  document.querySelectorAll('#wiz-page-1 .wiz-card').forEach(c => c.classList.toggle('picked', c === btn));
  updateWizardNext();
}

// --- page 2: style ---
function wizardRenderStyles() {
  const wrap = document.getElementById('wiz-style-cards');
  if (!wrap) return;
  const sub = document.getElementById('wiz-style-sub');
  const note = document.getElementById('wiz-style-note');
  // v6.7.1: Non-binary CAN reach this page now (its page-1 arrow is
  // enabled) — every style is unbuilt for it, so say so up front; the
  // per-style tap still explains, as before.
  if (sub) sub.textContent = 'Pick how your avatar looks';
  if (note) note.textContent = wizardGender === 'nonbinary'
    ? 'Non-binary isn\'t built yet — no model for this yet, so no style can load. Pick Male or Female to see your avatar.'
    : '';
  wrap.innerHTML = WIZARD_STYLES.map(s => {
    const modelKey = wizardGender ? WIZARD_MODELS[wizardGender][s.key] : null;
    const built = !!modelKey;
    // Plain labels only — no model names, no "ready now" subtitles.
    return '<button class="wiz-card' + (built ? '' : ' unbuilt') + (wizardStyle === s.key ? ' picked' : '') +
      '" data-style="' + s.key + '" onclick="wizardPickStyle(\'' + s.key + '\', this)">' +
      '<span class="ico">' + s.icon + '</span><span class="nm">' + s.name + '</span></button>';
  }).join('');
}
function wizardPickStyle(s, btn) {
  const modelKey = wizardGender ? WIZARD_MODELS[wizardGender][s] : null;
  const note = document.getElementById('wiz-style-note');
  if (!modelKey) {
    // Honest dead end, never a wrong model: explain, do not pick, do not load.
    if (note) {
      note.textContent = (s === '2d' ? '2D' : s === 'realistic' ? 'Realistic' : 'Anime') +
        ' for ' + (wizardGender === 'nonbinary' ? 'Non-binary' : wizardGender === 'male' ? 'Male' : 'Female') +
        ' isn\'t built yet — pick a style that\'s ready, or go back and pick Male or Female for now.';
    }
    return;
  }
  wizardStyle = s;
  if (note) note.textContent = '';
  document.querySelectorAll('#wiz-style-cards .wiz-card').forEach(c => c.classList.toggle('picked', c === btn));
  // Load the real model now, behind the opaque wizard — it pops up when
  // the wizard closes, never before.
  loadModel(modelKey);
  updateWizardNext();
}

// --- page 3: style the character ---
function wizardPickSkin(key, btn) {
  wizardSkin = key;
  document.querySelectorAll('#wiz-skin-swatches .wiz-swatch').forEach(s => s.classList.toggle('picked', s === btn));
  applySkinToneTo(currentVrm, key);
}
function wizardSetHeight(val) {
  wizardHeight = parseFloat(val);
  updateHeightLabel();
  applyHeightTo(currentVrm, wizardHeight);
}

// --- page 3: wardrobe (v6.7.3) ---
function syncWizardKatana() {
  const btn = document.getElementById('wiz-katana-toggle');
  const state = document.getElementById('wiz-katana-state');
  if (!btn || !state) return;
  // v8.0: the katana does not apply to the true-2D paper-doll girl — her
  // wardrobe row dims and shows '-' instead of On/Off, and the toggle is
  // a no-op while she is active. Every 3D model keeps the real On/Off.
  if (activeModel === 'flatGirl') {
    btn.classList.remove('on');
    btn.style.opacity = '0.35';
    btn.style.pointerEvents = 'none';
    state.textContent = '—';
    return;
  }
  btn.style.opacity = '';
  btn.style.pointerEvents = '';
  btn.classList.toggle('on', katanaVisible);
  state.textContent = katanaVisible ? 'On' : 'Off';
}
function wizardToggleKatana() {
  // The katana is the ONE wardrobe piece that really exists — call the
  // studio's own toggle, so the model-switch re-attach and the visible
  // avatar all stay in step. (v6.7.5: there is no sidebar katana toggle
  // any more — the wardrobe toggle is the only one.)
  // v8.0: no-op for the true-2D girl — she has no katana (her wardrobe
  // row is dimmed by syncWizardKatana, so this is belt-and-braces).
  if (activeModel === 'flatGirl') return;
  toggleKatana();
  syncWizardKatana();
}


// --- log in / sign up + age + kid mode (v6.8) ---
// Niecee approved the visual outline (Nov 30, 22:56 ET): after the
// 40-second logo opening comes LOG IN / SIGN UP, then (sign-up only)
// HOW OLD ARE YOU?, then (under 18 only) KID MODE, then (sign-up
// only) USERNAME + LOCATION, then Create your avatar (the 3-step
// wizard). Log-in skips the age screen — the age is already known
// from the account. The wizard NO LONGER auto-opens after the splash;
// it opens only when the auth flow completes. FRONT-END ONLY: no
// network calls, no real account storage, no password checking — the
// fields collect the info and the flow proceeds. Real accounts (a
// login that actually saves) need the Stage 3 backend. The Parent
// Portal comes after the screens; the social part is NOT yet. Kid
// mode (Niecee's rule, Nov 30, 22:47 ET): younger kids CANNOT use
// the social or livestream part — just the avatar and the gaming
// part. The studio has no social or livestream parts to lock yet, so
// the lock is recorded in the flow state (kidMode) and shown on the
// Kid Mode screen; when those parts are built (Stages 3-4), kid mode
// keeps younger kids out of them.
let authMode = null;      // 'login' | 'signup'
let authAgeBand = null;   // '7-9' | '10-12' | '13-17' | '18+'
let authKidMode = false;
let authEmailOrPhone = '', authPassword = '';
let authUsername = '', authLocation = '';
let authDone = false, authIsOpen = false, authAutoOpened = false;
let authPage = 'login';   // 'login' | 'age' | 'kid' | 'profile'

function openAuth() {
  const a = document.getElementById('omnia-auth');
  if (!a) return;
  authIsOpen = true;
  // Full-screen, no avatar — same stage-hiding rule as the wizard's
  // page 1 (visibility, not display — the renderer measures
  // stageWrap.clientWidth/Height).
  document.body.classList.add('auth-open');
  a.classList.remove('hidden');
  authGo('login');
}
function closeAuth() {
  const a = document.getElementById('omnia-auth');
  if (!a) return;
  authIsOpen = false;
  document.body.classList.remove('auth-open');
  a.classList.add('hidden');
}
function authGo(page) {
  authPage = page;
  document.querySelectorAll('.auth-page').forEach(p => p.classList.remove('active'));
  const el = document.getElementById('auth-page-' + page);
  if (el) el.classList.add('active');
  if (page === 'age') {
    document.querySelectorAll('#auth-page-age .wiz-card').forEach(c => {
      c.classList.toggle('picked', c.dataset.age === authAgeBand);
    });
  }
}
// Read the fields into the flow state. Called on every advance —
// nothing is checked, nothing is sent anywhere (front-end only).
function authReadFields() {
  const e = document.getElementById('auth-email');
  if (e) authEmailOrPhone = e.value;
  const p = document.getElementById('auth-password');
  if (p) authPassword = p.value;
  const u = document.getElementById('auth-username');
  if (u) authUsername = u.value;
  const l = document.getElementById('auth-location');
  if (l) authLocation = l.value;
}
function authLogin() {
  authReadFields();
  authMode = 'login';
  // Log-in skips the age screen — the age is already known from the
  // account, so there is nothing to ask.
  authKidMode = false;
  authDone = true;
  closeAuth();
  openWizard();
}
function authSignup() {
  authReadFields();
  authMode = 'signup';
  authGo('age');
}
function authPickAge(band, btn) {
  authAgeBand = band;
  authKidMode = (band !== '18+');
  // v7.0 kid-size: the age pick sets the default height (7–9 → 0.80x,
  // 10–12 → 0.90x, older → 1.00x); the slider still works after that.
  applyAgeHeightDefault();
  document.querySelectorAll('#auth-page-age .wiz-card').forEach(c => c.classList.toggle('picked', c === btn));
  // Under 18 sees the Kid Mode screen first; 18+ goes straight to
  // the username + location screen.
  if (authKidMode) authGo('kid');
  else authGo('profile');
}
function authKidContinue() {
  authGo('profile');
}
function authProfileBack() {
  // Back from the profile screen returns to the Kid Mode screen for
  // under-18s, or to the age screen for 18+.
  authGo(authKidMode ? 'kid' : 'age');
}
function authProfileContinue() {
  authReadFields();
  authDone = true;
  closeAuth();
  openWizard();
}

// --- build the wizard DOM (runs at module load, after the sidebar exists) ---
(function injectWizard() {
  const el = document.createElement('div');
  el.id = 'omnia-wizard';
  el.className = 'hidden';
  const skinSwatches = WIZARD_SKINS.map(s =>
    '<button class="wiz-swatch' + (s.key === wizardSkin ? ' picked' : '') + '" data-skin="' + s.key + '"' +
    ' style="background:' + s.swatch + '" title="' + s.name + '" aria-label="Skin tone: ' + s.name + '"' +
    ' onclick="wizardPickSkin(\'' + s.key + '\', this)"></button>').join('');
  const comingNext = WIZARD_COMING_NEXT.map(f => '<span class="wiz-next-chip">' + f + '</span>').join('');
  const accessoryNext = WIZARD_ACCESSORY_NEXT.map(f => '<span class="wiz-next-chip">' + f + '</span>').join('');
  el.innerHTML =
    '<div id="wiz-nomodel"><div class="wiz-nomodel-inner">' +
      '<div class="wiz-nomodel-title">No model for this yet</div>' +
      '<div class="wiz-nomodel-text">Non-binary doesn\'t have an avatar model yet, so there\'s nothing to show here. Pick Male or Female to see your avatar while you style it.</div>' +
    '</div></div>' +
    '<div class="wiz-panel">' +
    '<div class="wiz-steps" id="wiz-steps">Step 1 of 3</div>' +
    '<div class="wiz-page active" id="wiz-page-1">' +
      '<div class="wiz-title">Choose gender</div>' +
      '<div class="wiz-cards">' +
        '<button class="wiz-card" data-gender="male" onclick="wizardPickGender(\'male\', this)"><span class="ico">♂️</span><span class="nm">Male</span></button>' +
        '<button class="wiz-card" data-gender="female" onclick="wizardPickGender(\'female\', this)"><span class="ico">♀️</span><span class="nm">Female</span></button>' +
        '<button class="wiz-card" data-gender="nonbinary" onclick="wizardPickGender(\'nonbinary\', this)"><span class="ico">⚧️</span><span class="nm">Non-binary</span></button>' +
      '</div>' +
      '<div class="wiz-note" id="wiz-gender-note"></div>' +
      '<button class="wiz-skip" onclick="closeWizard()">Skip for now →</button>' +
    '</div>' +
    '<div class="wiz-page" id="wiz-page-2">' +
      '<button class="wiz-back" onclick="wizardGo(1)">← Back</button>' +
      '<div class="wiz-title">Choose a style</div>' +
      '<div class="wiz-sub" id="wiz-style-sub">Pick how your avatar looks</div>' +
      '<div class="wiz-cards" id="wiz-style-cards"></div>' +
      '<div class="wiz-note" id="wiz-style-note"></div>' +
    '</div>' +
    '<div class="wiz-page" id="wiz-page-3">' +
      '<button class="wiz-back" onclick="wizardGo(2)">← Back</button>' +
      '<div class="wiz-title">Style your character</div>' +
      '<div class="wiz-sub">Skin tone — tap one and watch them change</div>' +
      '<div class="wiz-swatches" id="wiz-skin-swatches">' + skinSwatches + '</div>' +
      '<div class="wiz-sub">Height</div>' +
      '<input type="range" id="wiz-height" min="0.9" max="1.1" step="0.05" value="1" oninput="wizardSetHeight(this.value)" aria-label="Height">' +
      '<div class="wiz-sub" id="wiz-height-label">Height: 1.00× — her height</div>' +
      '<div class="wiz-mini">Wardrobe</div>' +
      '<div class="wiz-mini">Accessories</div>' +
      '<button class="wiz-katana-toggle" id="wiz-katana-toggle" onclick="wizardToggleKatana()">⚔️ Katana <span id="wiz-katana-state">Off</span></button>' +
      '<div>' + accessoryNext + '</div>' +
      '<div class="wiz-mini">Tops</div>' +
      '<div class="wiz-sub">Coming next — no swappable tops yet.</div>' +
      '<div class="wiz-mini">Bottoms</div>' +
      '<div class="wiz-sub">Coming next — no swappable bottoms yet.</div>' +
      '<div class="wiz-mini">Shoes</div>' +
      '<div class="wiz-sub">Coming next — no swappable shoes yet.</div>' +
      '<div class="wiz-sub">Coming next — these need new pieces made for each model</div>' +
      '<div>' + comingNext + '</div>' +
      '<div class="wiz-sub">Hairstyles, eyes, lips, eyebrows, ears and noses are coming in the next build — no fake buttons here.</div>' +
    '</div>' +
    '<button class="wiz-next" id="wiz-next" onclick="wizardNext()" disabled aria-label="Next step">→</button>' +
    '<button class="wiz-done hidden" id="wiz-done" onclick="wizardDone()">Done ✓</button>' +
    '</div>';
  document.body.appendChild(el);
  // Persistent logo mark, top-left, just the Slash — small. Hidden until
  // the splash fades (dismissSplash reveals it); then it stays on every
  // screen after that: all wizard pages and the studio.
  const mark = document.createElement('div');
  mark.id = 'omnia-logo-mark';
  mark.className = 'hidden';
  mark.innerHTML = OMNIA_LOGO_MARK_SVG;
  document.body.appendChild(mark);
  // v6.7.5: the intro hint is GONE — no avatar showcase, so there is
  // nothing to "continue" from. The splash's own "Tap anywhere to
  // enter" line is the tap target now (it opens the log-in screen).
  // v6.8: the log-in / sign-up + age + kid-mode flow. Same full-screen
  // opaque overlay family as the wizard, its own panel — it opens from
  // the 40s deadline / a splash tap (openCreator) and hands the wizard
  // over only when the flow completes. Front-end only: the fields
  // collect the info, nothing is sent or checked.
  const auth = document.createElement('div');
  auth.id = 'omnia-auth';
  auth.className = 'hidden';
  auth.innerHTML =
    '<div class="auth-panel">' +
    '<div class="auth-page active" id="auth-page-login">' +
      '<div class="wiz-title">Welcome back</div>' +
      '<input class="auth-field" id="auth-email" type="text" placeholder="Email or phone" autocomplete="off" aria-label="Email or phone">' +
      '<input class="auth-field" id="auth-password" type="password" placeholder="Password" aria-label="Password">' +
      '<div class="auth-btns">' +
        '<button class="auth-btn primary" onclick="authLogin()">Log in</button>' +
        '<button class="auth-btn outline" onclick="authSignup()">Sign up</button>' +
      '</div>' +
    '</div>' +
    '<div class="auth-page" id="auth-page-age">' +
      '<button class="wiz-back" onclick="authGo(\'login\')">← Back</button>' +
      '<div class="wiz-title">How old are you?</div>' +
      '<div class="wiz-sub">Select the age group to continue</div>' +
      '<div class="auth-age-grid">' +
        '<button class="wiz-card" data-age="7-9" onclick="authPickAge(\'7-9\', this)"><span class="nm">7–9</span></button>' +
        '<button class="wiz-card" data-age="10-12" onclick="authPickAge(\'10-12\', this)"><span class="nm">10–12</span></button>' +
        '<button class="wiz-card" data-age="13-17" onclick="authPickAge(\'13-17\', this)"><span class="nm">13–17</span></button>' +
        '<button class="wiz-card" data-age="18+" onclick="authPickAge(\'18+\', this)"><span class="nm">18+</span></button>' +
      '</div>' +
    '</div>' +
    '<div class="auth-page" id="auth-page-kid">' +
      '<button class="wiz-back" onclick="authGo(\'age\')">← Back</button>' +
      '<div class="wiz-title">Kid Mode</div>' +
      '<div class="auth-rules">' +
        '<div class="auth-rule ok">✅ Avatar</div>' +
        '<div class="auth-rule ok">✅ Games</div>' +
        '<div class="auth-rule locked">🔒 Social — locked</div>' +
        '<div class="auth-rule locked">🔒 Livestream — locked</div>' +
      '</div>' +
      '<div class="wiz-sub">Parental guideline — parents see everything in the Parent Portal</div>' +
      '<button class="auth-btn primary" onclick="authKidContinue()">Continue</button>' +
    '</div>' +
    '<div class="auth-page" id="auth-page-profile">' +
      '<button class="wiz-back" onclick="authProfileBack()">← Back</button>' +
      '<div class="wiz-title">Your username</div>' +
      '<div class="wiz-sub">Pick a username and tell us where you are</div>' +
      '<input class="auth-field" id="auth-username" type="text" placeholder="Username" autocomplete="off" aria-label="Username">' +
      '<input class="auth-field" id="auth-location" type="text" placeholder="Location" autocomplete="off" aria-label="Location">' +
      '<button class="auth-btn primary" onclick="authProfileContinue()">Continue</button>' +
    '</div>' +
    '</div>';
  document.body.appendChild(auth);
})();

window.openWizard = openWizard;
window.closeWizard = closeWizard;
window.wizardGo = wizardGo;
window.wizardNext = wizardNext;
window.wizardDone = wizardDone;
window.wizardPickGender = wizardPickGender;
window.wizardPickStyle = wizardPickStyle;
window.wizardPickSkin = wizardPickSkin;
window.wizardSetHeight = wizardSetHeight;
window.wizardToggleKatana = wizardToggleKatana;
window.openAuth = openAuth;
window.closeAuth = closeAuth;
window.authGo = authGo;
window.authLogin = authLogin;
window.authSignup = authSignup;
window.authPickAge = authPickAge;
window.authKidContinue = authKidContinue;
window.authProfileBack = authProfileBack;
window.authProfileContinue = authProfileContinue;

// v6.7.5 lab probe: the logo-only opening's state and clock, so the
// lab can check the splash is still up until 40s / a tap, and that
// Choose Gender opens — without guessing from pixels.
window.__omniaIntroState = () => ({
  splashUp: !splashDismissed, done: openingDone,
  elapsedMs: Date.now() - INTRO_T0, durationMs: introDurationMs(),
  remainingMs: introRemainingMs()
});

// v6.7.5 lab probe: the wizard's picks, the studio's live hand /
// expression state, and the katana's attach state. The wizard no
// longer picks a gesture or an expression (step 4 is gone — they live
// in the studio's Hand Gestures / Face tabs now), so the probe reports
// the studio's live currentHand / currentExpr instead of wizard picks,
// plus which model is on stage (the sidebar switcher is gone too).
window.__omniaWizardState = () => {
  return {
    page: wizardPage, isOpen: wizardIsOpen,
    gender: wizardGender, style: wizardStyle, skin: wizardSkin, height: wizardHeight,
    activeModel: activeModel,
    // v6.7.5: the SELECTED model (initialises to 'niecee') is not the
    // LOADED one — modelLoaded is the true signal (currentVrm is set
    // in activateModel). The lab waits on this to prove the splash
    // stays up after the model lands.
    modelLoaded: !!currentVrm,
    currentHand: currentHand, currentExpr: currentExpr,
    // v8.2: flat sign pieces — whether the baked pieces exist on the model
    // on stage, and which (if any) is showing. Null when no model is loaded.
    signPiecesPresent: !!(signPiecePeace && signPieceOmnia),
    signPieceShowing: (!currentVrm || !signPiecePeace || !signPieceOmnia) ? null
      : (signPiecePeace.visible && signPiecePeace.scale.x > 0) ? 'peace'
      : (signPieceOmnia.visible && signPieceOmnia.scale.x > 0) ? 'omniaSign' : 'none',
    katanaVisible: katanaVisible,
    katanaAttached: !!(katanaGroup && katanaGroup.parent),
    // v8.0: which accessories apply to the model on stage (the true-2D
    // girl takes neither — crown and katana are 3D-only).
    crownAvailable: activeModel === 'niecee',
    katanaAvailable: activeModel !== 'flatGirl',
    // v8.0 ARM-ANGLE PROBE (the v7.2 suite never measured arm angle and
    // missed v8's ~60 deg splay): the live upper-arm angle from
    // straight-down, in degrees, per side — 0 = hanging straight down,
    // 90 = horizontal. At the studio idle her arms must land bent at her
    // chest holding the fruit (measured lab80: 56.8 deg left / 63.4 deg
    // right, elbows INWARD of the shoulders toward the chest), NOT
    // splayed out/across her body like v8 (~60 deg OUTWARD — the angle
    // magnitude alone cannot tell them apart, so the probe also returns
    // shoulder/elbow x and the suite checks the direction). Null when no
    // model is on stage. Read-only: only recomputes world matrices.
    armAngleDeg: (() => {
      if (!currentVrm) return null;
      try {
        currentVrm.scene.updateMatrixWorld(true);
        const H = currentVrm.humanoid;
        const wp = n => {
          const b = H.getNormalizedBoneNode(n);
          if (!b) return null;
          b.updateWorldMatrix(true, false);
          return new THREE.Vector3().setFromMatrixPosition(b.matrixWorld);
        };
        const out = {};
        const DOWN = new THREE.Vector3(0, -1, 0);
        for (const side of ['left', 'right']) {
          const s = wp(side + 'UpperArm'), e = wp(side + 'LowerArm');
          if (!s || !e) { out[side] = null; continue; }
          const d = e.clone().sub(s);
          const len = d.length();
          const ang = len > 0 ? Math.acos(Math.max(-1, Math.min(1, d.normalize().dot(DOWN)))) * 180 / Math.PI : null;
          out[side] = { angleDeg: ang === null ? null : +ang.toFixed(1), shoulderX: +s.x.toFixed(3), elbowX: +e.x.toFixed(3), elbowY: +e.y.toFixed(3) };
        }
        return out;
      } catch (err) { return { error: String(err && err.message || err) }; }
    })()
  };
};

// v6.8 lab probe: the auth flow's state, so the lab can check the
// flow without guessing from pixels. The password is NEVER reported.
window.__omniaAuthState = () => ({
  isOpen: authIsOpen, page: authPage, done: authDone,
  mode: authMode, ageBand: authAgeBand, kidMode: authKidMode,
  emailOrPhone: authEmailOrPhone, username: authUsername, location: authLocation,
  wizardOpen: wizardIsOpen, wizardPage: wizardPage,
  splashUp: !splashDismissed, openingDone: openingDone
});

// ===== BACKGROUND MUSIC — THE ICEBREAKER (v6.7, legendary swell v6.7.2) =====
// Niecee calls the creator opening "the icebreaker" and wants background
// music with it — a nostalgic feeling while you create your avatar, and
// OMINOUS too: minor-key, slow, dramatic, a little haunting — still
// quiet in volume so it sits under the experience. Nostalgic + ominous.
// It is generated in code with the Web Audio API: a soft music-box
// arpeggio over warm pad chords, slow tempo, quiet volume. NO audio file
// — no mp3, nothing to upload, nothing external.
//   - Starts on her FIRST TAP anywhere (the splash "Tap anywhere to
//     enter" tap, or any later tap): browsers block audio before any
//     interaction, so the music waits for that first tap. If the model
//     loads on its own without a tap, the music simply waits.
//   - Keeps playing through the wizard pages and into the studio; it
//     only stops when muted (the speaker button, top-right).
//   - Gentle and low by design: the music bus sits at 0.16, pads are
//     quiet triangle waves through a lowpass, the music box is a soft
//     sine pluck with a short echo. It sits under the experience.
//   - The music code touches NOTHING else: no pose, finger, mocap,
//     switcher, crown or katana code is called or changed here.
// v6.7.2 — THE LEGENDARY SWELL (her words, Nov 30: "the legendary music
// when the app opens up"): the quiet mysterious start is still there —
// but on that first tap the music now SWELLS EPIC, like a movie opening,
// and lands on one big full chord as the logo lands / the wizard opens,
// then settles back into the quiet moody loop. The swell is layered ON
// the ominous + nostalgic loop, never a replacement: the bus rises from
// the quiet 0.16 to a clear 0.40 over ~3.5s while a low drone climbs an
// octave, the music box runs up the A-minor scale faster and brighter,
// and a big Am chord (with the top octave ringing) hits at the peak —
// then everything eases back to the quiet loop by ~6s. The peak is
// modest by design (no clipping, no distortion) and the mute button
// works through the whole thing. The swell plays ONCE per app open —
// reopening the wizard later does NOT re-trigger it.
// Chords: Am – F – Dm – E in A minor (i–VI–iv–V), one chord every 10
// seconds (slow and dramatic). The E major chord carries G# — the
// harmonic-minor raised 7th, the haunting note that makes the loop feel
// ominous instead of just pretty. A low A drone hums underneath the
// whole loop. The arpeggio cycles the chord tones up and back, one note
// every 0.55s, with the octave on top for the music-box sparkle.
const OMNIA_MUSIC_CHORDS = [
  [220.00, 261.63, 329.63, 440.00], // Am
  [174.61, 220.00, 261.63, 349.23], // F
  [146.83, 174.61, 220.00, 293.66], // Dm
  [164.81, 207.65, 246.94, 329.63]  // E (G# = the haunting note)
];
const OMNIA_MUSIC_ARP = [0, 1, 2, 3, 4, 3, 2, 1]; // chord-tone steps, 4 = octave up
const OMNIA_MUSIC_CHORD_SECS = 10;
const OMNIA_MUSIC_ARP_SECS = 0.55;
// The swell (v6.7.2): the quiet loop sits at 0.16; the opening swell
// lifts the bus to 0.40 — clearly epic, still modest, no clipping.
const OMNIA_MUSIC_LOOP_GAIN = 0.16;
const OMNIA_SWELL_PEAK = 0.40;
const OMNIA_SWELL_HIT_AT = 3.5; // seconds after the first tap: the big chord hit
const OMNIA_SWELL_END = 6.0;    // seconds after the first tap: settled back to the loop
// The swell's rising run: A minor climbing two octaves, one note every
// 0.28s, so it crests right as the big chord hits.
const OMNIA_SWELL_ARP = [220.00, 261.63, 329.63, 440.00, 523.25, 659.25, 880.00, 1046.50, 1318.51, 1760.00, 2093.00, 2637.00];

let omniaAudioCtx = null, omniaMusicBus = null, omniaPadBus = null, omniaArpBus = null, omniaAnalyser = null;
let omniaMusicStarted = false, omniaMusicMuted = false, omniaSwellPlayed = false;
let omniaMusicTimer = null, omniaNextNoteTime = 0, omniaArpStep = 0, omniaChordIdx = 0, omniaChordEndTime = 0;

function omniaMusicPad(freqs, when, dur, gainLevel, cutoff) {
  // Warm pad: one quiet triangle wave per chord tone, slow attack and
  // release, through a lowpass so nothing is harsh. Darker than v6.7's
  // first pass: lower cutoff (700Hz) and a slower 3s swell. The swell
  // (v6.7.2) passes a brighter cutoff + louder gain for its one pad.
  const g = omniaAudioCtx.createGain();
  g.gain.setValueAtTime(0, when);
  g.gain.linearRampToValueAtTime(gainLevel === undefined ? 0.04 : gainLevel, when + 3);
  g.gain.setValueAtTime(gainLevel === undefined ? 0.04 : gainLevel, when + dur - 3);
  g.gain.linearRampToValueAtTime(0, when + dur);
  const lp = omniaAudioCtx.createBiquadFilter();
  lp.type = 'lowpass'; lp.frequency.value = cutoff === undefined ? 700 : cutoff;
  g.connect(lp); lp.connect(omniaPadBus);
  for (const f of freqs) {
    const o = omniaAudioCtx.createOscillator();
    o.type = 'triangle'; o.frequency.value = f; o.detune.value = (Math.random() * 6 - 3);
    o.connect(g); o.start(when); o.stop(when + dur + 0.1);
  }
}
function omniaMusicPluck(freq, when, gainLevel) {
  // Music box: a sine pluck (fast attack, long exponential decay) plus a
  // faint second harmonic for the bell tint, through a short echo. The
  // swell's rising run (v6.7.2) passes a louder gain for its notes.
  const g = omniaAudioCtx.createGain();
  g.gain.setValueAtTime(0, when);
  g.gain.linearRampToValueAtTime(gainLevel === undefined ? 0.5 : gainLevel, when + 0.005);
  g.gain.exponentialRampToValueAtTime(0.0001, when + 2.2);
  const o = omniaAudioCtx.createOscillator();
  o.type = 'sine'; o.frequency.value = freq;
  const o2 = omniaAudioCtx.createOscillator();
  o2.type = 'sine'; o2.frequency.value = freq * 2;
  const g2 = omniaAudioCtx.createGain(); g2.gain.value = 0.12;
  o.connect(g); o2.connect(g2); g2.connect(g);
  g.connect(omniaArpBus);
  o.start(when); o.stop(when + 2);
  o2.start(when); o2.stop(when + 2);
}
function omniaMusicHit(freqs, when) {
  // The big chord hit at the top of the swell (v6.7.2): the whole Am
  // chord at once, loud and long — the note the logo lands on. Same
  // music-box voice as the loop, just bigger and held longer (4s decay).
  for (const f of freqs) {
    const g = omniaAudioCtx.createGain();
    g.gain.setValueAtTime(0, when);
    g.gain.linearRampToValueAtTime(0.9, when + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, when + 4);
    const o = omniaAudioCtx.createOscillator();
    o.type = 'sine'; o.frequency.value = f;
    const o2 = omniaAudioCtx.createOscillator();
    o2.type = 'sine'; o2.frequency.value = f * 2;
    const g2 = omniaAudioCtx.createGain(); g2.gain.value = 0.12;
    o.connect(g); o2.connect(g2); g2.connect(g);
    g.connect(omniaArpBus);
    o.start(when); o.stop(when + 4.2);
    o2.start(when); o2.stop(when + 4.2);
  }
}
// The legendary swell (v6.7.2): runs ONCE, on the first tap that starts
// the music. Everything is scheduled on the audio clock from t0, so the
// shape is the same on any device: the bus lifts 0 -> 0.40 over 3.5s
// while a low drone climbs an octave (55 -> 110Hz) and the music box
// runs up the A-minor scale, then the big Am chord (with the top octave)
// hits at the peak — and the bus eases back to the quiet 0.16 loop by
// 6s. Muting mid-swell cancels the ramp and silences the bus, same as
// the loop; unmuting after returns to the quiet loop level.
function omniaMusicSwell(t0) {
  if (omniaSwellPlayed) return;
  omniaSwellPlayed = true;
  // If she muted before the first tap, the opening stays silent — the
  // bus holds at 0 and unmuting later brings back the quiet loop.
  if (omniaMusicMuted) { omniaMusicBus.gain.setValueAtTime(0, t0); return; }
  // The bus IS the swell: quiet start, crescendo, settle.
  omniaMusicBus.gain.setValueAtTime(0, t0);
  omniaMusicBus.gain.linearRampToValueAtTime(OMNIA_SWELL_PEAK, t0 + OMNIA_SWELL_HIT_AT);
  omniaMusicBus.gain.linearRampToValueAtTime(OMNIA_MUSIC_LOOP_GAIN, t0 + OMNIA_SWELL_END);
  // The rising drone: a low sine climbing an octave under the crescendo,
  // swelling in with it and sinking back to a whisper.
  const drone = omniaAudioCtx.createOscillator();
  drone.type = 'sine';
  drone.frequency.setValueAtTime(55, t0);
  drone.frequency.exponentialRampToValueAtTime(110, t0 + OMNIA_SWELL_HIT_AT);
  const dg = omniaAudioCtx.createGain();
  dg.gain.setValueAtTime(0, t0);
  dg.gain.linearRampToValueAtTime(0.10, t0 + 3);
  dg.gain.linearRampToValueAtTime(0.03, t0 + OMNIA_SWELL_END);
  drone.connect(dg); dg.connect(omniaPadBus);
  drone.start(t0); drone.stop(t0 + 7);
  // One bright pad for the swell — the Am chord, brighter cutoff, so the
  // whole opening lifts as the bus rises.
  omniaMusicPad(OMNIA_MUSIC_CHORDS[0], t0, OMNIA_SWELL_END, 0.07, 1600);
  // The rising run: A minor climbing two octaves, one note every 0.28s,
  // cresting right as the big chord hits.
  for (let i = 0; i < OMNIA_SWELL_ARP.length; i++) {
    omniaMusicPluck(OMNIA_SWELL_ARP[i], t0 + 0.3 + i * 0.28, 0.65);
  }
  // The big chord hit at the peak — Am with the top octave ringing.
  omniaMusicHit([220.00, 261.63, 329.63, 440.00, 880.00], t0 + OMNIA_SWELL_HIT_AT);
}
function omniaMusicSchedule() {
  if (!omniaAudioCtx || omniaAudioCtx.state !== 'running') return;
  const ahead = omniaAudioCtx.currentTime + 0.6;
  while (omniaNextNoteTime < ahead) {
    const t = omniaNextNoteTime;
    if (t >= omniaChordEndTime) {
      omniaChordIdx = (omniaChordIdx + 1) % OMNIA_MUSIC_CHORDS.length;
      omniaChordEndTime = t + OMNIA_MUSIC_CHORD_SECS;
      omniaMusicPad(OMNIA_MUSIC_CHORDS[omniaChordIdx], t, OMNIA_MUSIC_CHORD_SECS + 2);
      omniaArpStep = 0;
    }
    const chord = OMNIA_MUSIC_CHORDS[omniaChordIdx];
    const step = OMNIA_MUSIC_ARP[omniaArpStep % OMNIA_MUSIC_ARP.length];
    const f = step === 4 ? chord[3] * 2 : chord[step];
    omniaMusicPluck(f, t);
    omniaArpStep++;
    omniaNextNoteTime += OMNIA_MUSIC_ARP_SECS;
  }
}
function startOmniaMusic() {
  if (omniaMusicStarted) return;
  try {
    omniaAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
  } catch (e) { return; } // no WebAudio here — the studio still works, just silent
  // Buses: pad + arpeggio into one quiet music bus (0.16), then out.
  omniaMusicBus = omniaAudioCtx.createGain();
  omniaMusicBus.gain.value = 0;
  omniaMusicBus.connect(omniaAudioCtx.destination);
  omniaPadBus = omniaAudioCtx.createGain(); omniaPadBus.gain.value = 0.5;
  omniaPadBus.connect(omniaMusicBus);
  omniaArpBus = omniaAudioCtx.createGain(); omniaArpBus.gain.value = 0.5;
  omniaArpBus.connect(omniaMusicBus);
  // A little echo on the music box so it feels like a room, not a phone.
  const delay = omniaAudioCtx.createDelay(1);
  delay.delayTime.value = OMNIA_MUSIC_ARP_SECS;
  const fb = omniaAudioCtx.createGain(); fb.gain.value = 0.35;
  const wet = omniaAudioCtx.createGain(); wet.gain.value = 0.3;
  omniaArpBus.connect(delay); delay.connect(fb); fb.connect(delay);
  delay.connect(wet); wet.connect(omniaMusicBus);
  omniaMusicStarted = true;
  omniaNextNoteTime = omniaAudioCtx.currentTime + 0.1;
  omniaChordEndTime = omniaNextNoteTime;
  omniaChordIdx = OMNIA_MUSIC_CHORDS.length - 1; // schedule() advances to chord 0
  // A low A drone hums underneath the whole loop — the ominous bed.
  const drone = omniaAudioCtx.createOscillator();
  drone.type = 'sine'; drone.frequency.value = 110;
  const droneGain = omniaAudioCtx.createGain(); droneGain.gain.value = 0.03;
  drone.connect(droneGain); droneGain.connect(omniaPadBus);
  drone.start();
  // Analyser tap on the music bus (pass-through, changes nothing
  // audible) so the lab can prove the loop is actually sounding.
  omniaAnalyser = omniaAudioCtx.createAnalyser();
  omniaAnalyser.fftSize = 512;
  omniaMusicBus.connect(omniaAnalyser);
  omniaMusicTimer = setInterval(omniaMusicSchedule, 200);
  omniaMusicSchedule();
  // The legendary opening (v6.7.2): the first tap swells the music up
  // from silence — quiet mysterious start, epic crest, big chord hit —
  // then it settles into the quiet loop. Never a sudden start.
  omniaAudioCtx.resume();
  omniaMusicSwell(omniaAudioCtx.currentTime);
}
function omniaMusicToggle() {
  const btn = document.getElementById('omnia-music-btn');
  omniaMusicMuted = !omniaMusicMuted;
  if (btn) {
    btn.textContent = omniaMusicMuted ? '🔇' : '🔊';
    btn.classList.toggle('muted', omniaMusicMuted);
    btn.setAttribute('aria-label', omniaMusicMuted ? 'Unmute music' : 'Mute music');
  }
  if (omniaAudioCtx && omniaMusicBus) {
    omniaMusicBus.gain.cancelScheduledValues(omniaAudioCtx.currentTime);
    omniaMusicBus.gain.setTargetAtTime(omniaMusicMuted ? 0 : OMNIA_MUSIC_LOOP_GAIN, omniaAudioCtx.currentTime, 0.3);
  }
  return omniaMusicMuted;
}
// The first tap anywhere starts the music (browsers need a gesture).
// pointerdown fires before click, so even the splash tap counts.
document.addEventListener('pointerdown', function _omniaMusicFirstTap() {
  startOmniaMusic();
  document.removeEventListener('pointerdown', _omniaMusicFirstTap);
});

// --- the mute button (injected at module load, revealed with the logo) ---
(function injectMusicButton() {
  const btn = document.createElement('button');
  btn.id = 'omnia-music-btn';
  btn.className = 'hidden';
  btn.textContent = '🔊';
  btn.setAttribute('aria-label', 'Mute music');
  btn.onclick = omniaMusicToggle;
  document.body.appendChild(btn);
})();

window.omniaMusicToggle = omniaMusicToggle;
window.__omniaMusicState = function () {
  let level = null;
  if (omniaAnalyser) {
    const d = new Uint8Array(omniaAnalyser.fftSize);
    omniaAnalyser.getByteTimeDomainData(d);
    level = 0;
    for (const v of d) level = Math.max(level, Math.abs(v - 128));
  }
  return {
    started: omniaMusicStarted,
    muted: omniaMusicMuted,
    swellPlayed: omniaSwellPlayed,
    ctxState: omniaAudioCtx ? omniaAudioCtx.state : 'none',
    busGain: omniaMusicBus ? omniaMusicBus.gain.value : null,
    // Exposed so the lab can check the loop's character: minor-key
    // chords (Am–F–Dm–E, with the G# in the E chord) and slow tempo.
    chords: OMNIA_MUSIC_CHORDS,
    tempo: { chordSecs: OMNIA_MUSIC_CHORD_SECS, arpSecs: OMNIA_MUSIC_ARP_SECS },
    level: level
  };
};

// Automatically load your model file on startup (Niecee first, as always)
const loader = new GLTFLoader();
loader.register(parser => new VRMLoaderPlugin(parser));
loadModel('niecee');

function activateBtn(btn) {
  if (!btn) return;
  btn.parentElement.querySelectorAll('.pose-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}


// ===== REAL MOTION v5.0: clips captured from Niecee's own filmed moves =====
// Her real body movement drives the body bones; finger shapes stay code-driven on top.
const MOCAP_BONES = ['hips', 'spine', 'chest', 'neck', 'head', 'leftUpperArm', 'leftLowerArm', 'leftHand', 'rightUpperArm', 'rightLowerArm', 'rightHand', 'leftUpperLeg', 'leftLowerLeg', 'leftFoot', 'rightUpperLeg', 'rightLowerLeg', 'rightFoot'];
let mocapClip = null, mocapClipName = '', mocapTime = 0, mocapWeight = 0, mocapTargetWeight = 0, mocapRestHip = null, mocapFrom = null, mocapFade = 1;
// v6.0: every mocap clip was captured from NIecee, so its hip track is HER metres.
// HER_REST_HIP is her hips bone at rest, measured on her real model (lab55).
// The clip's hip DEVIATION from that rest is scaled by (active model's rest hip
// height / her rest hip height) — 1.0 for her (behaviour unchanged, exactly),
// ~1.19 for Ren — so his longer legs get proportionally bigger hip travel and
// his feet stay on the floor instead of sinking through it (lab56: -0.055m).
const MOCAP_FADE = 0.22;
const _mocapQ = {}; MOCAP_BONES.forEach(n => _mocapQ[n] = new THREE.Quaternion());
const _mocapHip = new THREE.Vector3();
const _mqTmp = new THREE.Quaternion();
const _mqTmp2 = new THREE.Quaternion();
const _mocapSnap = {};
function mocapPlay(name) {
  const c = window.MOCAP_CLIPS && window.MOCAP_CLIPS[name];
  if (!c) return;
  if (currentVrm) {
    const from = { q: {}, hip: null };
    for (const bn of MOCAP_BONES) { const b = currentVrm.humanoid.getNormalizedBoneNode(bn); if (b) from.q[bn] = b.quaternion.clone(); }
    const hb = currentVrm.humanoid.getNormalizedBoneNode('hips');
    if (hb) from.hip = hb.position.clone();
    mocapFrom = from; mocapFade = 0;
  }
  mocapClip = c; mocapClipName = name; mocapTime = 0; mocapTargetWeight = 1;
}
function mocapStop() { mocapTargetWeight = 0; }
function mocapSample(clip, time) {
  const frames = clip.frames, n = frames.length, fps = clip.fps;
  let f = time * fps;
  if (clip.kind === 'loop') f = ((f % n) + n) % n; else f = Math.min(f, n - 1);
  const i0 = Math.floor(f), fr = f - i0;
  const i1 = clip.kind === 'loop' ? (i0 + 1) % n : Math.min(i0 + 1, n - 1);
  const A = frames[i0], Bf = frames[i1];
  for (const bn of MOCAP_BONES) {
    const qa = A.q[bn], qb = Bf.q[bn];
    _mocapQ[bn].set(qa[0], qa[1], qa[2], qa[3]);
    _mqTmp.set(qb[0], qb[1], qb[2], qb[3]);
    _mocapQ[bn].slerp(_mqTmp, fr);
  }
  _mocapHip.set(A.hip[0] + (Bf.hip[0] - A.hip[0]) * fr, A.hip[1] + (Bf.hip[1] - A.hip[1]) * fr, A.hip[2] + (Bf.hip[2] - A.hip[2]) * fr);
}
function applyMocap(dt) {
  if (!currentVrm) return;
  mocapWeight += (mocapTargetWeight - mocapWeight) * (1 - Math.exp(-dt / 0.05));
  if (mocapWeight < 0.01) { if (mocapTargetWeight === 0) { mocapClip = null; mocapClipName = ''; } return; }
  if (!mocapClip) return;
  mocapTime += dt; mocapFade += dt;
  mocapSample(mocapClip, mocapTime);
  for (const bn of MOCAP_BONES) { const b0 = currentVrm.humanoid.getNormalizedBoneNode(bn); if (b0) _mocapSnap[bn] = _mocapSnap[bn] ? _mocapSnap[bn].copy(b0.quaternion) : b0.quaternion.clone(); }
  const fadeK = mocapFrom ? THREE.MathUtils.smoothstep(Math.min(1, mocapFade / MOCAP_FADE), 0, 1) : 1;
  if (mocapFrom && fadeK >= 1) mocapFrom = null;
  for (const bn of MOCAP_BONES) {
    const bone = currentVrm.humanoid.getNormalizedBoneNode(bn);
    if (!bone) continue;
    const ampW = Math.min(1.35, mocapWeight * 1.22); // EXCITEMENT: overshoot the source swing by 22%
    if (mocapFrom && mocapFrom.q[bn]) { _mqTmp.copy(mocapFrom.q[bn]).slerp(_mocapQ[bn], fadeK); bone.quaternion.copy(_mocapSnap[bn]).slerp(_mqTmp, ampW); }
    else bone.quaternion.copy(_mocapSnap[bn]).slerp(_mocapQ[bn], ampW);
  }
  const hipsBone = currentVrm.humanoid.getNormalizedBoneNode('hips');
  if (hipsBone) {
    if (!mocapRestHip) mocapRestHip = hipsBone.position.clone();
    const dx = _mocapHip.x, dy = _mocapHip.y, dz = _mocapHip.z;
    // v6.0 per-model hip scale (see decl above): deviation from HER rest hip,
    // scaled to the active model's size. The crossfade reference r0 is chosen
    // so the hips are continuous at clip start (no snap) and land on the
    // scaled clip deviation at full fade — for Niecee (scale 1.0) this reduces
    // to the exact v5.9 formula.
    const HER_REST_HIP = { x: 0, y: 0.9392, z: 0.0036 };
    const hipScale = mocapRestHip.y / HER_REST_HIP.y;
    let tx = dx, ty = dy, tz = dz;
    let rx = HER_REST_HIP.x, ry = HER_REST_HIP.y, rz = HER_REST_HIP.z;
    if (mocapFrom && mocapFrom.hip) {
      const fh = mocapFrom.hip;
      tx = fh.x + (dx - fh.x) * fadeK; ty = fh.y + (dy - fh.y) * fadeK; tz = fh.z + (dz - fh.z) * fadeK;
      const r0x = fh.x - (fh.x - mocapRestHip.x) / hipScale, r0y = fh.y - (fh.y - mocapRestHip.y) / hipScale, r0z = fh.z - (fh.z - mocapRestHip.z) / hipScale;
      rx = r0x + (HER_REST_HIP.x - r0x) * fadeK; ry = r0y + (HER_REST_HIP.y - r0y) * fadeK; rz = r0z + (HER_REST_HIP.z - r0z) * fadeK;
    }
    hipsBone.position.set(
      mocapRestHip.x + (tx - rx) * hipScale * mocapWeight,
      mocapRestHip.y + (ty - ry) * hipScale * mocapWeight * 1.25,
      mocapRestHip.z + (tz - rz) * hipScale * mocapWeight);
  }
}

window.setHand = (gesture, btn) => {
  currentHand = gesture;
  // v5.9: the 7 measured signs are PURE code poses — no mocap clip. The clips used
  // to override the code arms and morph the sign (Korean Heart showed three looks
  // in seconds), so they are decoupled. v8.8: crossedArms (Arms Folded stance)
  // is pure code too — its 'folded' clip overrode the approved gripping-hands
  // pose, so mocapFor is empty and it clears any active stance like the signs.
  // Tapping a sign also clears any active stance, so the avatar STANDS STILL
  // while holding the sign instead of grooving underneath it.
  const SIGN_POSES = ['kheart', 'peace', 'shaka', 'rock', 'bird', 'rebel2', 'omniaSign', 'westside', 'vulcan', 'crossedArms'];
  const mocapFor = {};
  if (mocapFor[gesture]) mocapPlay(mocapFor[gesture]); else mocapStop();
  if (SIGN_POSES.includes(gesture)) {
    currentStance = 'none';
    document.querySelectorAll('#stance-grid .pose-btn:not(#crown-toggle), #action-grid .pose-btn').forEach(b => b.classList.remove('active'));
  }
  document.querySelectorAll('#hand-grid .pose-btn, #attitude-grid .pose-btn, #action-grid .pose-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
};

window.setExpr = (expr, btn) => { currentExpr = expr; activateBtn(btn); };

window.setStance = (stance, btn) => {
  const stanceMocap = { dance: 'dance', dj: 'dj', stargazer: 'stargazer', airguitar: 'airguitar', arcade: 'arcade', dab: 'dab', carlton: 'carlton', dougie: 'dougie', bboy: 'bboy', chickennoodle: 'chickennoodle' };
  if (stanceMocap[stance]) { mocapPlay(stanceMocap[stance]); currentStance = 'none'; }
  else { mocapStop(); currentStance = stance; }
  document.querySelectorAll('#stance-grid .pose-btn:not(#crown-toggle), #action-grid .pose-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
};

window.toggleCrown = () => {
  // v8.0: the crown is Niecee's ONLY — on Ren, either realistic model,
  // or the true-2D girl the button is dimmed and this is a no-op. (The
  // v7/v8 3D flat girl wore it; the paper-doll girl does not.)
  if (activeModel !== 'niecee') return;
  crownVisible = !crownVisible;
  if (crownVisible) mocapPlay('crown'); else if (mocapClipName === 'crown') mocapStop();
  if (crownGroup) crownGroup.visible = crownVisible;
  const toggleBtn = document.getElementById('crown-toggle');
  if (toggleBtn) toggleBtn.classList.toggle('active', crownVisible);
};

window.toggleKatana = () => {
  // v6.2: the katana works on every 3D model, and the crown + katana can be on
  // at the same time. Turning it on attaches it to the active model's chest;
  // turning it off takes it off the stage entirely.
  // v8.0: no-op for the true-2D girl — she never carries the katana, so
  // katanaVisible (the 3D models' setting) is left untouched while she is
  // active; switching back to a 3D model re-attaches it if it was on.
  if (activeModel === 'flatGirl') return;
  katanaVisible = !katanaVisible;
  if (katanaVisible && currentVrm) attachKatana(currentVrm, activeModel);
  else if (katanaGroup && katanaGroup.parent) katanaGroup.parent.remove(katanaGroup);
  const btn = document.getElementById('katana-toggle');
  if (btn) btn.classList.toggle('active', katanaVisible);
};

// v6.7.5: the sidebar katana toggle is GONE — Niecee's correction
// (Nov 30): the final studio page shows ONLY the 7 dropdown rows.
// The katana is toggled in wizard step 3's wardrobe now, and
// toggleKatana() itself is untouched (null-safe for the missing
// sidebar button). The katana still rides every model.

window.togglePause = () => {
  isPaused = !isPaused;
  const btn = document.getElementById('pause-btn');
  if (btn) {
    btn.textContent = isPaused ? '▶ Stand Still (Paused)' : '⏸ Stand Still (Playing)';
    btn.classList.toggle('active', isPaused);
  }
};

window.flipModel = () => {
  modelFlipped = !modelFlipped;
  if (currentVrm) currentVrm.scene.rotation.y = modelFlipped ? Math.PI : 0;
};

window.zoomCam = (delta) => {
  camera.position.z = Math.max(0.55, Math.min(4.5, camera.position.z + delta));
};

window.faceCam = () => {
  // v6.0: Face Cam frames the ACTIVE model's face — Ren's head sits higher.
  const f = CAMERA_FACE[activeModel] || CAMERA_FACE.niecee;
  camera.position.set(f.cam[0], f.cam[1], f.cam[2]);
  controls.target.set(f.target[0], f.target[1], f.target[2]);
  controls.update();
};

window.setBg = (bg, btn) => {
  activateBtn(btn);
  const gradients = {
    cyber: 'radial-gradient(circle at 50% 35%, #12263a 0%, #090d16 100%)',
    sakura: 'radial-gradient(circle at 50% 45%, #26223d 0%, #141522 100%)',
    skylounge: 'radial-gradient(circle at 50% 35%, #1e293b 0%, #0f172a 100%)',
    omnialobby: 'radial-gradient(circle at 50% 40%, #1d1b4b 0%, #090a1a 100%)',
    nebula: 'radial-gradient(circle at 50% 45%, #2e1065 0%, #090514 100%)',
    miami: 'radial-gradient(circle at 50% 40%, #4c1d95 0%, #1f1135 100%)',
    crimson: 'radial-gradient(circle at 50% 45%, #381822 0%, #14090d 100%)',
    winter: 'radial-gradient(circle at 50% 45%, #1e3a5f 0%, #0a1626 100%)',
    fairy: 'radial-gradient(circle at 50% 45%, #14352b 0%, #0a1a14 100%)',
    island: 'radial-gradient(circle at 50% 35%, #2b5ea7 0%, #122a4d 100%)',
    battlerealm: 'radial-gradient(circle at 50% 40%, #3d2b57 0%, #170f29 100%)',
    studio: 'radial-gradient(circle at 50% 45%, #1c1236 0%, #090d12 100%)'
  };
  const file = bg;
  // Real drawn scene from the backgrounds folder; the color stays as a fallback underneath.
  stageWrap.style.background = `url('./${file}.jpg') center / cover no-repeat, ${gradients[bg] || gradients.studio}`;
};

window.setFx = (fx, btn) => {
  activateBtn(btn);
  currentFx = fx;
  buildParticles(fx);
};

function setFingerTarget(side, finger, curl, spread = 0, t = 0, motionAmp = 0.06) {
  const dir = side === 'Left' ? 1 : -1;
  const idx = FINGERS.indexOf(finger);
  const wave = Math.sin(t * 1.1 + idx * 0.15) * motionAmp * 0.25;
  const splayWave = Math.cos(t * 0.9 + idx * 0.10) * (motionAmp * 0.10);
  const c = curl + wave;
  const s = spread + splayWave;

  if (finger === 'Thumb') {
    // Human thumb fold = opposition: the metacarpal swings the thumb ACROSS the palm (Y axis).
    // The old recipe folded on Z only, which measured FARTHER from the palm than rest — thumb stuck out.
    setTarget(`${side}ThumbProximal`, 0.46 * c, dir * s, dir * (c * 0.31));
    setTarget(`${side}ThumbMetacarpal`, -0.23 * c, dir * (c * 0.62), dir * (c * 0.31));
    setTarget(`${side}ThumbDistal`, 0.08 * c, 0, dir * (c * 0.38));
  } else {
    setTarget(`${side}${finger}Proximal`, 0, dir * s, -dir * (c * 1.104));
    setTarget(`${side}${finger}Intermediate`, 0, 0, -dir * (c * 1.14));
    setTarget(`${side}${finger}Distal`, 0, 0, -dir * (c * 0.744));
  }
}

// Set all five fingers of one hand at once. curls/spreads order: [Thumb, Index, Middle, Ring, Little]
function poseFingers(side, curls, spreads, t, amp = 0.012) {
  FINGERS.forEach((f, i) => setFingerTarget(side, f, curls[i], spreads ? spreads[i] : 0, t, amp));
}

// Thumb hold (v5.8, measured from her close-up hand video): when the thumb holds
// folded fingers down (Peace / Rock / Bird / Double), the stock opposition recipe
// leaves its tip ~8cm from the ring fingertip — it rests near the index instead.
// The hold pose folds the metacarpal down harder (X) and swings it further across
// the palm (Y), so the tip lands on the held fingers (sim: Peace 3.6cm from the
// ring tip, Bird 5.0cm from the index tip; her video: 1.3cm / 2.4cm).
// Hold A (peace, bird, rebel2): strong swing. Hold B (rock): gentler, so the tip
// stays clear of the extended pinky. Call AFTER poseFingers so it overrides the thumb.
function poseThumbHold(side, curl, hold, t, amp = 0.012) {
  const dir = side === 'Left' ? 1 : -1;
  const wave = Math.sin(t * 1.1) * amp * 0.25;
  const c = curl + wave;
  const mx = hold === 'A' ? -0.80 : -0.50;
  const my = hold === 'A' ? 1.00 : 0.75;
  const px = hold === 'A' ? 0.65 : 0.50;
  setTarget(`${side}ThumbMetacarpal`, mx * c, dir * (my * c), dir * (c * 0.31));
  setTarget(`${side}ThumbProximal`, px * c, 0, dir * (c * 0.31));
  setTarget(`${side}ThumbDistal`, 0.08 * c, 0, dir * (c * 0.38));
}

// v8.2 — FLAT HAND-SIGN PIECES (flat-girl-2d.vrm v3, Niecee's yes Dec 4):
// the Peace V and the Omnia triangle are flat meshes baked into her model
// (Piece_signPeace / Piece_signOmnia), parented to her head bone, hidden by
// default (scale 0 in the file). They show ONLY while she is holding the
// sign with nothing else going on: flatGirl active, currentHand is peace or
// omniaSign, no stance, no mocap clip playing. Tapping another gesture, a
// pose/stance, or a dance hides the piece (the gate below closes), and
// switching models removes the pieces with the model. Niecee/Ren/realistic
// never have the nodes, so they are untouched.
function flatGirlSignActive() {
  return activeModel === 'flatGirl' && signPiecePeace && signPieceOmnia &&
    (currentHand === 'peace' || currentHand === 'omniaSign') &&
    currentStance === 'none' && !mocapClip && mocapTargetWeight === 0;
}
function setSignPieceVisible(node, show) {
  if (!node) return;
  // Scale 0 + invisible hides it completely (the file already bakes scale 0;
  // visible=false is the belt-and-braces so a model that ships them at
  // scale 1 never flashes them). Only touch the node when the state changes.
  const s = show ? 1 : 0;
  if (node.visible !== show || node.scale.x !== s) {
    node.visible = show;
    node.scale.set(s, s, s);
  }
}
function updateFlatSignPieces() {
  if (!signPiecePeace || !signPieceOmnia) return;
  const active = flatGirlSignActive();
  setSignPieceVisible(signPiecePeace, active && currentHand === 'peace');
  setSignPieceVisible(signPieceOmnia, active && currentHand === 'omniaSign');
}

function updateTargets(t) {
  const breathe = (Math.sin(t * 1.9) * 0.65 + Math.sin(t * 1.31 + 1.7) * 0.35) * 0.045;
  const armSway = (Math.cos(t * 1.5) * 0.6 + Math.cos(t * 1.13 + 0.6) * 0.4) * 0.04;
  const wristRock = Math.sin(t * 2.4) * 0.08;

  ['Left', 'Right'].forEach(side => {
    const dir = side === 'Left' ? 1 : -1;
    setFingerTarget(side, 'Thumb', 0.14, -0.10, t, 0.03);
    setFingerTarget(side, 'Index', 0.14, -0.03, t, 0.03);
    setFingerTarget(side, 'Middle', 0.13, 0.00, t, 0.03);
    setFingerTarget(side, 'Ring', 0.12, 0.03, t, 0.03);
    setFingerTarget(side, 'Little', 0.12, 0.06, t, 0.03);

    setTarget(`${side}Shoulder`, 0, 0, dir * (0.04 + breathe * 0.4));
    setTarget(`${side}UpperArm`, 0.06 + breathe, armSway, dir * (-1.18 + breathe));
    setTarget(`${side}LowerArm`, 0, dir * (0.24 + breathe), dir * (-0.18 - armSway));
    setTarget(`${side}Hand`, wristRock * 0.4, 0, dir * (0.06 + wristRock * 0.5));
  });

  setTarget('Spine', breathe * 0.35, 0, 0);
  setTarget('Head', Math.sin(t * 1.1) * 0.03, Math.cos(t * 0.9) * 0.04, 0);

  // v5.9: the mocap player drives chest/neck/hips/legs/feet, but nothing in the
  // code pose ever reset them — after a clip stopped, the torso stayed twisted
  // and the legs stayed frozen mid-dance, so a sign landed ~8cm off its pose
  // (lab54: chest stuck at (-0.07, 0.11, 0.07) after the kheart clip). The idle
  // defaults now re-drive every mocap bone to rest, so the avatar always comes
  // back to standing when no stance or clip is active. Stance branches run
  // after this and override the ones they need.
  setTarget('Chest', 0, 0, 0);
  setTarget('Neck', 0, 0, 0);
  setTarget('Hips', 0, 0, 0);
  ['Left', 'Right'].forEach(side => {
    setTarget(`${side}UpperLeg`, 0, 0, 0);
    setTarget(`${side}LowerLeg`, 0, 0, 0);
    setTarget(`${side}Foot`, 0, 0, 0);
  });

  if (currentStance === 'sprint') {
    const run = Math.sin(t * 8.0);
    setTarget('Spine', 0.18, run * 0.12, 0);
    setTarget('LeftUpperLeg', run * 0.75, 0, 0);
    setTarget('RightUpperLeg', -run * 0.75, 0, 0);
    setTarget('LeftLowerLeg', Math.max(0, run) * 0.95, 0, 0);
    setTarget('RightLowerLeg', Math.max(0, -run) * 0.95, 0, 0);
    poseFingers('Left', [1.10, 1.15, 1.17, 1.19, 1.21], [0, 0, 0, 0, 0], t);
    poseFingers('Right', [1.10, 1.15, 1.17, 1.19, 1.21], [0, 0, 0, 0, 0], t);
    setTarget('LeftUpperArm', -run * 0.65, 0, -0.95);
    setTarget('RightUpperArm', run * 0.65, 0, 0.95);
    setTarget('LeftLowerArm', 0, -0.95, 0);
    setTarget('RightLowerArm', 0, 0.95, 0);
  } else if (currentStance === 'arcade') {
    poseFingers('Left', [1.10, 1.15, 1.17, 1.19, 1.21], [0, 0, 0, 0, 0], t);
    setTarget('LeftUpperArm', -0.10, 0.20, 1.55);
    setTarget('LeftLowerArm', 0, -0.35, 0.10);
    setTarget('Head', -0.10, 0, 0);
  } else if (currentStance === 'vortex') {
    // Vortex spin: ramrod straight — upright spine, arms out in one clean line, legs together
    setTarget('Spine', 0, 0, 0);
    setTarget('Chest', 0, 0, 0);
    setTarget('Head', 0, 0, 0);
    setTarget('LeftUpperArm', 0, 0, -0.30);
    setTarget('RightUpperArm', 0, 0, 0.30);
    setTarget('LeftLowerArm', 0, 0, 0);
    setTarget('RightLowerArm', 0, 0, 0);
    setTarget('LeftUpperLeg', 0, 0, 0.01);
    setTarget('RightUpperLeg', 0, 0, -0.01);
    setTarget('LeftLowerLeg', 0, 0, 0);
    setTarget('RightLowerLeg', 0, 0, 0);
  } else if (currentStance === 'dash') {
    // Cyber-dash: pitched hard into the run, arms trailing behind, legs driving
    const run = Math.sin(t * 10.5);
    setTarget('Spine', 0.52, run * 0.05, 0);
    setTarget('Chest', 0.18, 0, 0);
    setTarget('Head', -0.38, 0, 0);
    setTarget('LeftUpperLeg', -0.10 + run * 0.85, 0, 0);
    setTarget('RightUpperLeg', -0.10 - run * 0.85, 0, 0);
    setTarget('LeftLowerLeg', 0.12 + Math.max(0, run) * 1.30, 0, 0);
    setTarget('RightLowerLeg', 0.12 + Math.max(0, -run) * 1.30, 0, 0);
    poseFingers('Left', [1.10, 1.15, 1.17, 1.19, 1.21], [0, 0, 0, 0, 0], t);
    poseFingers('Right', [1.10, 1.15, 1.17, 1.19, 1.21], [0, 0, 0, 0, 0], t);
    setTarget('LeftUpperArm', 0.80, 0, -0.55);
    setTarget('RightUpperArm', 0.80, 0, 0.55);
    setTarget('LeftLowerArm', 0, -0.30, -0.10);
    setTarget('RightLowerArm', 0, 0.30, 0.10);
  } else if (currentStance === 'dj') {
    // Beat-drop DJ: one hand on the headphones, the other pumping the air, whole body grooving
    const pump = Math.pow(Math.max(0, Math.sin(t * 1.15 + 1.2)), 4);
    ['Left', 'Right'].forEach(side => {
      const dir = side === 'Left' ? 1 : -1;
      poseFingers(side, [0.90, 0.93, 0.95, 0.97, 0.99], [0, 0, 0, 0, 0], t);
      if (side === 'Right' && pump > 0.03) {
        setTarget(`${side}UpperArm`, -0.30 - pump * 0.25, dir * (0.45 - pump * 0.15), dir * (-1.35 + pump * 0.80));
        setTarget(`${side}LowerArm`, 0, dir * (-2.60 + pump * 1.70), dir * (-0.10 + pump * 0.05));
      } else {
        setTarget(`${side}UpperArm`, -0.30, dir * 0.45, dir * -1.35);
        setTarget(`${side}LowerArm`, 0, dir * -2.60, dir * -0.10);
      }
      setTarget(`${side}Hand`, 0, 0, 0);
    });
    setTarget('Spine', 0.10, Math.sin(t * 2.3) * 0.08, Math.sin(t * 2.3) * 0.06);
    setTarget('Head', 0.12, Math.sin(t * 2.3) * 0.15, Math.sin(t * 2.3) * 0.08);
  } else if (currentStance === 'stargazer') {
    // Star-gazer: arms resting at her sides, head tipped back, lost in the sky
    const sway = Math.sin(t * 0.8) * 0.03;
    setTarget('Head', -0.55, Math.sin(t * 0.5) * 0.05, 0);
    setTarget('Spine', -0.10, sway, 0);
    setTarget('LeftUpperArm', 0.06 + breathe, 0, -1.16);
    setTarget('RightUpperArm', 0.06 + breathe, 0, 1.16);
    setTarget('LeftLowerArm', 0, 0.24, -0.18);
    setTarget('RightLowerArm', 0, -0.24, 0.18);
    poseFingers('Left', [0.14, 0.14, 0.13, 0.12, 0.12], [-0.14, -0.03, 0, 0.03, 0.06], t);
    poseFingers('Right', [0.14, 0.14, 0.13, 0.12, 0.12], [-0.14, -0.03, 0, 0.03, 0.06], t);
  } else if (currentStance === 'domain') {
    // Domain seal: forearms crossed in front of her chest, fingers curled into the seal
    ['Left', 'Right'].forEach(side => {
      const dir = side === 'Left' ? 1 : -1;
      poseFingers(side, [0.75, 0.80, 0.82, 0.84, 0.86], [0, 0, 0, 0, 0], t);
      setTarget(`${side}UpperArm`, -0.15, dir * -0.60, dir * -0.50);
      setTarget(`${side}LowerArm`, 0, dir * -1.85, dir * -1.05);
    });
    setTarget('Head', 0.10, 0, 0);
  } else if (currentStance === 'float') {
    // Zero-G float: limbs drift loose and weightless while she hovers
    setTarget('Head', -0.06, Math.sin(t * 0.7) * 0.05, 0);
    setTarget('LeftUpperLeg', -0.08, 0, 0.04);
    setTarget('RightUpperLeg', -0.02, 0, -0.04);
    setTarget('LeftLowerLeg', 0.38, 0, 0);
    setTarget('RightLowerLeg', 0.30, 0, 0);
    if (currentHand === 'relaxed') {
      setTarget('LeftUpperArm', 0.05, 0, -0.55);
      setTarget('RightUpperArm', 0.05, 0, 0.55);
      setTarget('LeftLowerArm', 0, -0.35, -0.10);
      setTarget('RightLowerArm', 0, 0.35, 0.10);
    }
  } else if (currentStance === 'holo') {
    // Holo-stream: slow dreamy sway while she floats
    setTarget('Spine', breathe * 0.5, Math.sin(t * 0.8) * 0.10, 0);
    setTarget('Head', Math.sin(t * 0.9) * 0.04, Math.sin(t * 0.6) * 0.12, 0);
  } else if (currentStance === 'dance') {
    // Idol dance: FULL energy — arms seesaw overhead, hips pop side to side, torso twists, knees bounce hard
    const w = Math.sin(t * 5.6);
    setTarget('Spine', 0.10, w * 0.12, w * 0.14);
    setTarget('Chest', 0.04, -w * 0.08, -w * 0.06);
    setTarget('Head', 0.08, w * 0.12, w * 0.16);
    setTarget('LeftUpperArm', -0.15, 0, 0.45 + w * 1.15);
    setTarget('RightUpperArm', -0.15, 0, -0.45 + w * 1.15);
    setTarget('LeftLowerArm', 0, -0.45 - w * 0.35, -0.10);
    setTarget('RightLowerArm', 0, 0.45 - w * 0.35, 0.10);
    setTarget('LeftUpperLeg', -0.06 - w * 0.08, 0, 0.05 + w * 0.05);
    setTarget('RightUpperLeg', -0.06 + w * 0.08, 0, -0.05 + w * 0.05);
    setTarget('LeftLowerLeg', 0.14 + Math.max(0, w) * 0.22, 0, 0);
    setTarget('RightLowerLeg', 0.14 + Math.max(0, -w) * 0.22, 0, 0);
    poseFingers('Left', [0.45, 0.17, 0.17, 0.17, 0.17], [-0.25, -0.20, -0.08, 0.12, 0.25], t);
    poseFingers('Right', [0.45, 0.17, 0.17, 0.17, 0.17], [-0.25, -0.20, -0.08, 0.12, 0.25], t);
  } else if (currentStance === 'powerup') {
    // Power-up charge: squats low, fists clenched at her sides, body trembling with energy
    const shake = Math.sin(t * 42) * 0.012;
    setTarget('Spine', 0.30 + shake, 0, 0);
    setTarget('Head', 0.22, 0, 0);
    setTarget('LeftUpperLeg', -0.38, 0, 0.06);
    setTarget('RightUpperLeg', -0.38, 0, -0.06);
    setTarget('LeftLowerLeg', 0.55, 0, 0);
    setTarget('RightLowerLeg', 0.55, 0, 0);
    ['Left', 'Right'].forEach(side => {
      const dir = side === 'Left' ? 1 : -1;
      poseFingers(side, [1.20, 1.50, 1.52, 1.54, 1.56], [0, 0, 0, 0, 0], t);
      setTarget(`${side}UpperArm`, 0.32, 0, dir * -1.32);
      setTarget(`${side}LowerArm`, 0, dir * -0.55, dir * -0.30);
      setTarget(`${side}Hand`, 0, 0, 0);
    });
  } else if (currentStance === 'dab') {
    // The dab: one arm slashes across her face, the other flings out, head tucked in
    setTarget('RightUpperArm', -0.65, -0.30, 0.25);
    setTarget('RightLowerArm', 0, 2.90, 0);
    setTarget('RightHand', 0, 0, 0);
    setTarget('LeftUpperArm', 0.05, 0, 0.45);
    setTarget('LeftLowerArm', 0, -0.10, -0.05);
    setTarget('Head', 0.38, -0.25, 0.20);
    setTarget('Spine', 0.10, 0, 0.06);
    poseFingers('Right', [0.60, 0.17, 0.17, 0.17, 0.17], [0, -0.10, 0, 0, 0.10], t);
    poseFingers('Left', [0.60, 0.17, 0.17, 0.17, 0.17], [0, -0.10, 0, 0, 0.10], t);
  } else if (currentStance === 'airguitar') {
    // Air guitar: legs planted wide, one hand on the neck, the other strumming wild
    const strum = Math.sin(t * 9.0);
    setTarget('Spine', 0.14, 0, Math.sin(t * 4.5) * 0.05);
    setTarget('Head', -0.12 + Math.sin(t * 4.5) * 0.10, 0, 0);
    setTarget('LeftUpperLeg', -0.05, 0, 0.20);
    setTarget('RightUpperLeg', -0.05, 0, -0.20);
    setTarget('LeftUpperArm', -1.05, 0.45, -0.40);
    setTarget('LeftLowerArm', 0, -0.85, -0.30);
    setTarget('RightUpperArm', -0.25, -0.30, 0.85);
    setTarget('RightLowerArm', 0, 1.05 + strum * 0.38, 0.55);
    poseFingers('Left', [0.85, 0.55, 0.65, 0.75, 0.85], [0, 0, 0, 0, 0], t);
    poseFingers('Right', [0.70, 0.04, 0.00, 0.05, 0.10], [0, 0, 0, 0, 0], t);
  } else if (currentStance === 'blowkiss') {
    // Blow a kiss: her hand floats to her lips, then opens toward you as she blows
    const k = (Math.sin(t * 1.7) + 1) / 2;
    setTarget('Head', 0.06, 0, 0.06);
    setTarget('RightUpperArm', -0.85 - k * 0.20, -0.05, 0.40 - k * 0.15);
    setTarget('RightLowerArm', 0, 2.55 - k * 1.35, 0.50 - k * 0.30);
    setTarget('RightHand', 0, 0.40, 0);
    poseFingers('Right', [0.85 - k * 0.67, 0.70 - k * 0.52, 0.90 - k * 0.72, 1.00 - k * 0.82, 1.10 - k * 0.92], [-0.15, 0.10, 0, 0, 0.10], t);
    setTarget('LeftUpperArm', 0.06, 0, -1.18);
    setTarget('LeftLowerArm', 0, 0.24, -0.18);
  } else if (currentStance === 'moonwalk') {
    // Moonwalk glide: legs scissor-slide smooth, body leaned back cool
    const s = Math.sin(t * 2.3);
    setTarget('Spine', -0.10, 0, 0);
    setTarget('Head', 0.18, 0, 0.12);
    setTarget('LeftUpperLeg', s * 0.44, 0, 0.02);
    setTarget('RightUpperLeg', -s * 0.44, 0, -0.02);
    setTarget('LeftLowerLeg', Math.max(0, -s) * 0.45, 0, 0);
    setTarget('RightLowerLeg', Math.max(0, s) * 0.45, 0, 0);
    setTarget('LeftFoot', Math.max(0, -s) * 0.75, 0, 0);
    setTarget('RightFoot', Math.max(0, s) * 0.75, 0, 0);
    setTarget('LeftUpperArm', 0.06 - s * 0.15, 0, -1.12);
    setTarget('RightUpperArm', 0.06, 0, 1.14);
    setTarget('LeftLowerArm', 0, 0.30, -0.15);
    setTarget('RightLowerArm', 0, -0.35, 0.25);
  }

  const g = currentHand;
  if (g === 'crossedArms') {
    // v8.8 Arms Folded-perfect v3 (approved by Niecee Dec 12, 2026,
    // matched to her reference photo): forearms crossed at chest level,
    // hands gripping opposite upper arms, fingers spread wrapping the
    // arm, both thumbs pointing up. Pure code pose (no folded mocap).
    poseFingers('Left',  [0.05, 0.42, 0.44, 0.46, 0.48], [-0.55, -0.16, -0.053, 0.053, 0.16], t);
    setTarget('LeftShoulder', 0.05, -0.10, 0.05);
    setTarget('LeftUpperArm', -0.48 + breathe * 0.5, -1.00, -0.95);
    setTarget('LeftLowerArm', 0, -1.95, -0.30);
    setTarget('LeftHand', -0.5, 0, 0.3);

    poseFingers('Right', [0.05, 0.42, 0.44, 0.46, 0.48], [-0.55, -0.16, -0.053, 0.053, 0.16], t);
    setTarget('RightShoulder', 0.05, 0.10, -0.05);
    setTarget('RightUpperArm', -0.38 + breathe * 0.5, 1.00, 0.95);
    setTarget('RightLowerArm', 0, 1.60, 0.30);
    setTarget('RightHand', -0.85, 0, -0.3);
    setTarget('Head', 0, 0, 0);
  } else if (g === 'peace') {
    // v8.2: flatGirl — the Peace V is a flat piece at her face (Piece_signPeace,
    // baked into flat-girl-2d.vrm v3). When the pieces exist, this branch sets
    // NO arm/finger targets for her: her real arms stay at the idle rest (bent
    // at chest, holding the fruit) while the piece shows, and when a stance or
    // a mocap clip is active the piece hides and the stance/mocap arms stand
    // (this branch sets nothing either way). Without the pieces (pre-v3 model)
    // the shared targets + the v8.1 retune below still apply.
    if (activeModel === 'flatGirl' && signPiecePeace && signPieceOmnia) {
      // no targets — arms stay where the idle defaults / stance chain put them
    } else {
      // v5.8: measured from her close-up hand video (0-2s). Ring/little fold only
      // partway (she holds them with the thumb, tips tucked not pressed flat);
      // index/middle stay straight. Thumb uses the hold pose so its tip lands
      // on the folded ring finger (sim: 3.6cm away; her video: 1.3cm).
      // v5.9: RIGHT hand now — her video hand. Pure code pose: she stands still,
      // hand up beside her face, palm to the camera, V clear (lab53: palm 1.00).
      const scissor = 0;
      setFingerTarget('Right', 'Ring', 1.42, 0, t, 0.012);
      setFingerTarget('Right', 'Little', 1.44, 0, t, 0.012);
      // v8.5 Peace-perfect thumb: direct joint targets so the thumb lies
      // visibly across the FRONT of the folded ring/pinky, tip pointing
      // outward over them, like her reference picture (searched on her
      // actual model Dec 12, approved by Niecee).
      setTarget('RightThumbMetacarpal', -0.506, -1.278, 0.443);
      setTarget('RightThumbProximal', -0.392, -0.898, -0.827);
      setTarget('RightThumbDistal', 0.358, 0.182, -0.357);
      // v8.4: spread signs flipped from v8.3 — the old signs crossed the
      // index over the middle in the settled render instead of opening a V.
      setFingerTarget('Right', 'Index', 0.15, -0.27 + scissor, t, 0.012);
      setFingerTarget('Right', 'Middle', 0.15, 0.21 - scissor, t, 0.012);
      // v8.5 Peace-perfect arm: elbow tucked DOWN by her side, forearm
      // vertical, hand beside cheek, palm front (reference-picture match).
      setTarget('RightUpperArm', -0.285 + breathe * 0.5, -0.549, 1.208);
      setTarget('RightLowerArm', -0.107, 2.575 + breathe, -0.012);
      setTarget('RightHand', 0.770, -0.063, -0.512);
      // v8.1 flat-plane-safe Peace (flatGirl only, lab81/lab81e/lab81f/
      // lab81g): the shared values lift the forearm with LA y 2.010 rad,
      // which turns the flat forearm quad edge-on into a thin blade. This
      // retune keeps the quads facing forward (Y-twists capped at +-0.35
      // rad — see the Omnia note above for why y=0 alone cannot lift the
      // hand). Measured on her real model: hand (0.010, 1.047, 0.046) —
      // under her chin, centred, in front of it — palmZ 0.86, quad facing
      // UA 0.86 / LA 0.81, index-middle spread 28 deg, fingers pointing
      // up steeply (extY 0.80). The hand cannot reach beside her face at
      // eye level (y 1.25) with the quads forward — that is the flat-plane
      // limit; it reads as a Peace held under her chin, the V clear in
      // front of her face.
      if (activeModel === 'flatGirl') {
        setTarget('RightUpperArm', -0.465 + breathe, -0.280, 0.920);
        setTarget('RightLowerArm', -0.040, -0.310, 0.580);
        setTarget('RightHand', -0.680 + wristRock * 0.8, -0.550, -0.285 + armSway * 1.5);
      }
    }
  } else if (g === 'hips') {
    ['Left', 'Right'].forEach(side => {
      const dir = side === 'Left' ? 1 : -1;
      poseFingers(side, [0.80, 0.95, 0.97, 0.99, 1.01], [-0.15, -0.08, 0, 0.08, 0.15], t);
      setTarget(`${side}UpperArm`, 0.10 + breathe, dir * 0.30, dir * -1.10);
      setTarget(`${side}LowerArm`, 0, dir * -0.55, dir * -1.05);
      setTarget(`${side}Hand`, 0, 0, 0);
    });
  } else if (g === 'kheart') {
    // Korean finger heart: right hand up by her chin, thumb + index tips crossed, rest curled.
    // v8.4: the generic curl/spread recipe could not make the pinch — settled
    // thumb/index tips were 0.0735 m apart, so it read as one finger up. These
    // direct normalized joint targets were searched on Niecee's actual model
    // through the live update path and bring the tips to ~0.01 m with the
    // thumb and index visibly crossing; middle/ring/little stay fully folded.
    setTarget('RightThumbMetacarpal', -1.01, -1.03, -0.08);
    setTarget('RightThumbProximal', 0.27, 0.01, -0.38);
    setTarget('RightThumbDistal', 0.42, 0, 0);
    setTarget('RightIndexProximal', 0.41, -0.25, 0.44);
    setTarget('RightIndexIntermediate', 0, 0, 0.78);
    setTarget('RightIndexDistal', 0, 0, 0.09);
    setFingerTarget('Right', 'Middle', 1.39, 0, t);
    setFingerTarget('Right', 'Ring', 1.40, 0, t);
    setFingerTarget('Right', 'Little', 1.39, 0, t);
    // v5.9: wrist flipped — v5.8 had the hand upside down (palm to the floor,
    // fingers pointing down), which read as a small edge-on claw. Now the hand
    // is upright by her cheek, palm to the camera, pinch facing you (lab53b:
    // palm 1.00, hand axis 1.00).
    setTarget('RightUpperArm', -0.735 + breathe, -0.245, 1.030);
    setTarget('RightLowerArm', -0.220, 2.010, 0.640);
    setTarget('RightHand', 0.790, -0.380, -0.745);
  } else if (g === 'rock') {
    // Rock on: both hands up beside her cheeks, index + pinky out,
    // middle + ring held down by the thumb pressing across the front.
    // v8.6 Rock-perfect (approved by Niecee Dec 12, 2026): right hand is
    // the exact approved lab pose on the Peace-perfect arm (elbow tucked
    // down, forearm vertical, hand beside cheek, palm front); left hand
    // mirrors it (mirror rule: x stays, y/z flip — finger spreads mirror
    // through setFingerTarget's dir, thumb/arm y/z negated). Direct thumb
    // joints (same searched joints as Peace-perfect) lie flat across the
    // FRONT of the folded middle/ring; poseThumbHold 'B' poked the tip up
    // between the folded fingers like a third small finger.
    ['Left', 'Right'].forEach(side => {
      const dir = side === 'Left' ? 1 : -1;
      setFingerTarget(side, 'Index', 0.15, -0.18, t, 0.012);
      setFingerTarget(side, 'Middle', 1.40, 0, t, 0.012);
      setFingerTarget(side, 'Ring', 1.42, 0, t, 0.012);
      setFingerTarget(side, 'Little', 0.15, 0.28, t, 0.012);
      setTarget(`${side}ThumbMetacarpal`, -0.506, dir * 1.278, dir * -0.443);
      setTarget(`${side}ThumbProximal`, -0.392, dir * 0.898, dir * 0.827);
      setTarget(`${side}ThumbDistal`, 0.358, dir * -0.182, dir * 0.357);
      setTarget(`${side}UpperArm`, -0.285 + breathe * 0.5, dir * 0.549, dir * -1.208);
      setTarget(`${side}LowerArm`, -0.107, dir * -2.575 - dir * breathe, dir * 0.012);
      setTarget(`${side}Hand`, 0.770, dir * 0.063, dir * 0.512);
    });
  } else if (g === 'omniaSign') {
    // v8.2: flatGirl — the Omnia triangle is a flat piece at her face
    // (Piece_signOmnia, baked into flat-girl-2d.vrm v3). Same rule as Peace:
    // when the pieces exist this branch sets NO arm/finger targets for her —
    // her real arms stay at the idle rest while the piece shows, and the
    // stance/mocap arms stand when one is active. Without the pieces (pre-v3
    // model) the shared targets + the v8.1 retune below still apply.
    if (activeModel === 'flatGirl' && signPiecePeace && signPieceOmnia) {
      // no targets — arms stay where the idle defaults / stance chain put them
    } else {
      // Omnia Prism: both hands up in front of her face, index + thumb tips meeting into a triangle
      // v5.8: measured from her close-up hand video (25.5-38.5s). Her fingers are pressed
      // TOGETHER (index-middle 5-9 deg) — the old code fanned them OUT. Spreads flattened.
      ['Left', 'Right'].forEach(side => {
        const dir = side === 'Left' ? 1 : -1;
        const idxCurl = side === 'Left' ? 0.20 : 0.22;
        poseFingers(side, [0.18, idxCurl, 0.12, 0.12, 0.12], [-0.30, 0, 0, 0, 0], t);
        // v5.9: hands FORWARD at upper-chest height, palms to the camera, triangle
        // held out from the body — v5.8 had them on her face, palms sideways, the
        // triangle plastered over her mouth. Index tips meet at the top, thumbs
        // meet at the bottom, her face fully visible above and through it (lab53b:
        // palms 1.00, index tips 1.7cm apart, thumb tips 0.2cm apart).
        setTarget(`${side}UpperArm`, -0.360 + breathe, dir * -0.710, dir * -0.520);
        setTarget(`${side}LowerArm`, -0.175, dir * -1.490, dir * -0.370);
        setTarget(`${side}Hand`, 1.195, dir * 0.435, dir * 0.960);
        // v8.1 FLAT-GIRL-2D ONLY (lab81c joint tuner, lab81d readability,
        // lab81g Y-capped): her arms are short and asymmetric (L 0.30 /
        // R 0.38 extended vs Niecee's 0.435, left forearm 0.074 vs right
        // 0.154, so the shared targets leave her index tips 0.410 m apart
        // and the triangle never closes). The v8.0 retune closed the
        // triangle by measurement (idxTipsMeet 0.002, thumbTipsMeet 0.023)
        // but turned the flat arm quads edge-on (LA y -1.490 / +1.340 rad)
        // — the arms read as blades and the hands sat at chest height
        // (y 0.81). This retune keeps the quads facing the camera and
        // moves the palm-squaring the twists were doing onto the HAND's
        // own Y rotation. The Y-twists are CAPPED at +-0.35 rad (20 deg):
        // the model's bind pose tilts the arm bones' local Z axes ~67 deg
        // off the world Z, so a pure y=0 retune cannot lift the hands to
        // her face at all (it stalls at chin height, or sweeps the arm
        // across her face — lab81d's UA z -2.79 put a beam across her
        // mouth). A 0.35 rad twist costs almost nothing in facing
        // (cos 20 deg = 0.94) and is nothing like the v8.0 blades (1.5
        // rad, facing ~0.05). Measured on her real model: idxTipsMeet
        // 0.016, thumbTipsMeet 0.039, hands L(0.037, 1.047, 0.065) R(0.022,
        // 1.082, 0.079) — chin height, 0.07 in front of the face — palms
        // forward (0.87/0.85), quad facing UA 0.93/0.86, LA 0.96/0.95,
        // fingers pointing up (extY 0.77/0.21). The hands meet at her chin
        // rather than at face height — that is the flat-plane limit; the
        // triangle is closed and the arms stay forward.
        if (activeModel === 'flatGirl') {
          if (side === 'Left') {
            setTarget('LeftUpperArm', -0.060 + breathe, 0.340, -1.640);
            setTarget('LeftLowerArm', 0.065, 0.250, -0.020);
            setTarget('LeftHand', -0.745, -0.835, 0.090);
          } else {
            setTarget('RightUpperArm', 0.530 + breathe, -0.250, 1.520);
            setTarget('RightLowerArm', 0.135, 0, 0.370);
            setTarget('RightHand', 0.045, 1.965, -0.810);
          }
        }
      });
    }
  } else if (g === 'bird' || g === 'rebel2') {
    // Middle finger: one hand, or both for Double.
    // v8.4: the middle finger is straight on both hands (0.18) and every
    // neighbour folds fully; v8.3's part-folded neighbours and bent left
    // middle made Double read as an index finger in the live recording.
    const sides = g === 'bird' ? ['Right'] : ['Left', 'Right'];
    sides.forEach(side => {
      const dir = side === 'Left' ? 1 : -1;
      const curls = [1.20, 1.28, 0.18, 1.30, 1.28];
      poseFingers(side, curls, [0, 0, 0, 0, 0], t);
      poseThumbHold(side, 1.20, 'A', t);
      // v5.9: palms squared to the camera, middle finger vertical. Bird and
      // Double now have their own arm values (they shared one block before).
      if (g === 'bird') {
        setTarget(`${side}UpperArm`, -0.650 + breathe, dir * -0.155, dir * -0.730);
        setTarget(`${side}LowerArm`, -0.080, dir * -1.620, dir * -0.300);
        setTarget(`${side}Hand`, 0.635, dir * 0.360, dir * 1.125);
      } else { // rebel2: both hands up, middle fingers vertical
        setTarget(`${side}UpperArm`, -0.795 + breathe, dir * 0.005, dir * -0.770);
        setTarget(`${side}LowerArm`, -0.120, dir * -1.460, dir * -0.275);
        setTarget(`${side}Hand`, 0.745, dir * 0.060, dir * 1.050);
      }
    });
  } else if (g === 'westside') {
    // West Coast W (her reference photo): thumb out, index+middle+ring+pinky up, ring crossed over middle, palm forward
    poseFingers('Right', [0.15, 0.18, 0.18, 0.18, 0.18], [-0.40, -0.15, 0, -0.60, 0.30], t);
    setTarget('RightUpperArm', -0.55 + breathe, -0.10, 0.60);
    setTarget('RightLowerArm', 0, 1.95, 2.0);
    setTarget('RightHand', 0, 1.35, -0.6);
  } else if (g === 'vulcan') {
    // Vulcan salute: both palms to the camera, fingers up, split down the middle.
    // v8.4: v8.3 mirrored LowerArm X (dir * -0.8), which broke the mirror rule
    // (x stays the same, y/z flip) and left the right hand down/back while the
    // left waved. The arm/hand pose now reuses the proven Rock On orientation
    // (both hands up, palms forward) and the spreads widen the middle/ring gap.
    ['Left', 'Right'].forEach(side => {
      const dir = side === 'Left' ? 1 : -1;
      poseFingers(side, [0.18, 0.18, 0.18, 0.18, 0.18], [-0.34, -0.30, -0.22, 0.24, 0.32], t);
      setTarget(`${side}UpperArm`, -0.465 + breathe, dir * -0.255, dir * -0.830);
      setTarget(`${side}LowerArm`, -0.090, dir * -1.640, dir * 0.555);
      setTarget(`${side}Hand`, 0.610, dir * -0.200, dir * 0.610);
    });
  } else if (g === 'shaka') {
    // Shaka: thumb + pinky wide opposite, middle three curled, palm flat
    // to the viewer, hand beside her cheek, elbow tucked, left arm relaxed.
    // v8.7 Shaka-perfect v4 (approved by Niecee Dec 12, 2026, matched to
    // her Shaka_Hand_Gesture.jpg reference): pinky diagonal up-left, thumb
    // ELEVATED up-out opposite (spread -0.25; she had it raised twice from
    // the slanted v2 -0.92), index/middle/ring curled looser (1.12/1.15/
    // 1.12) so fingertips show in a row at the bottom of the curl. Hand
    // moved out from cheek on the Peace-perfect arm so the thumb extends
    // clear of the hood. Right-hand-only, as before.
    setFingerTarget('Right', 'Thumb', 0.15, -0.25, t, 0.012);
    setFingerTarget('Right', 'Index', 1.12, 0, t, 0.012);
    setFingerTarget('Right', 'Middle', 1.15, 0, t, 0.012);
    setFingerTarget('Right', 'Ring', 1.12, 0, t, 0.012);
    setFingerTarget('Right', 'Little', 0.15, 0.40, t, 0.012);
    setTarget('RightUpperArm', -0.285 + breathe * 0.5, -0.549, 1.02);
    setTarget('RightLowerArm', -0.107, 2.45 + breathe, -0.012);
    setTarget('RightHand', 0.770, -0.063, -0.512);
  } else if (g === 'gangster') {
    // Gangster lean: hard side lean, chin down, arms crossed low in front, one knee soft
    setTarget('Spine', -0.08, 0, 0.10);
    setTarget('Head', -0.20, 0.12, 0.10);
    setTarget('LeftUpperArm', -0.05 + breathe, -0.60, -0.50);
    setTarget('LeftLowerArm', 0, -1.85, -0.80);
    setTarget('LeftHand', 0.9, 0, 0.4);
    setTarget('RightUpperArm', -0.05 + breathe, 0.60, 0.50);
    setTarget('RightLowerArm', 0, 1.85, 0.80);
    setTarget('RightHand', 0.9, 0, -0.4);
    setTarget('LeftUpperLeg', 0, 0, 0.04);
    setTarget('RightUpperLeg', 0, -0.42, -0.16);
    setTarget('RightLowerLeg', 0.05, 0, 0);
    poseFingers('Left', [0.30, 0.38, 0.40, 0.42, 0.44], [0, 0, 0, 0, 0], t);
    poseFingers('Right', [0.30, 0.38, 0.40, 0.42, 0.44], [0, 0, 0, 0, 0], t);
  } else if (g === 'worldFlex') {
    // Royal flex: both arms flexed up like a champion, chin high, fists clenched
    ['Left', 'Right'].forEach(side => {
      const dir = side === 'Left' ? 1 : -1;
      poseFingers(side, [1.15, 1.20, 1.22, 1.24, 1.26], [0, 0, 0, 0, 0], t);
      setTarget(`${side}UpperArm`, -0.25, dir * 0.30, dir * -0.15);
      setTarget(`${side}LowerArm`, 0, dir * -2.00, dir * -0.20);
      setTarget(`${side}Hand`, 0, 0, 0);
    });
    setTarget('Head', -0.14, 0, 0);
  } else if (g === 'wave') {
    // Hero wave: right hand high overhead, waving side to side
    const waveSway = Math.sin(t * 5.0) * 0.35;
    poseFingers('Right', [0.15, 0.18, 0.18, 0.18, 0.18], [-0.35, -0.03, 0, 0.03, 0.06], t);
    setTarget('RightUpperArm', 0.10, -0.10, -1.95);
    setTarget('RightLowerArm', 1.2, 0.35, waveSway);
    setTarget('RightHand', -0.4, 0.2, -0.2 + waveSway * 0.8);
  } else if (g === 'clap') {
    // Hyper clap: both hands in front, opening and closing together
    const clapOpen = Math.sin(t * 6.0) * 0.5 + 0.5;
    ['Left', 'Right'].forEach(side => {
      const dir = side === 'Left' ? 1 : -1;
      poseFingers(side, [0.22, 0.17, 0.17, 0.17, 0.17], [dir * -0.10, 0, 0, 0, 0], t, 0.02);
      setTarget(`${side}UpperArm`, -0.55 + breathe, dir * -(0.60 - clapOpen * 0.40), dir * -0.30);
      setTarget(`${side}LowerArm`, 0, dir * -(1.40 - clapOpen * 0.30), dir * -(0.90 - clapOpen * 0.40));
      setTarget(`${side}Hand`, 0, 0, 0);
    });
  }

  // v8.2: flat sign pieces — show/hide every frame (cheap: two flag sets).
  // The gate (flatGirl + peace/omniaSign + no stance + no clip) closes the
  // moment another gesture, a pose, or a dance is tapped.
  updateFlatSignPieces();
}

// Human motion: every bone rides a spring toward its target — it speeds up, eases in and
// settles, instead of sliding at one robotic constant speed. Each body part gets its own
// timing: finger joints cascade knuckle-to-tip like a real finger closing, the hand trails
// the arm with a little weight and lag, and left/right are a hair off-mirror (humans are).
const boneVel = {};
function smoothTimeFor(boneName) {
  if (/Distal/.test(boneName)) return 0.12;
  if (/Intermediate/.test(boneName)) return 0.09;
  if (/Thumb|Index|Middle|Ring|Little/.test(boneName)) return 0.06;
  if (/Hand$/.test(boneName)) return 0.26;
  if (/LowerArm/.test(boneName)) return 0.16;
  if (/LeftUpperArm/.test(boneName)) return 0.21;
  if (/UpperArm/.test(boneName)) return 0.19;
  if (/Head/.test(boneName)) return 0.22;
  if (/Spine|Chest/.test(boneName)) return 0.24;
  if (/Leg/.test(boneName)) return 0.17;
  return 0.18;
}
function springAxis(boneName, axis, current, target, dt) {
  const key = boneName + '.' + axis;
  let vel = boneVel[key] || 0;
  const smoothTime = Math.max(0.01, smoothTimeFor(boneName));
  const omega = 2 / smoothTime;
  const x = omega * dt;
  const exp = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x);
  const change = current - target;
  const temp = (vel + omega * change) * dt;
  vel = (vel - omega * temp) * exp;
  let out = target + (change + temp) * exp;
  if ((target - current > 0) === (out > target)) { out = target; vel = 0; }
  boneVel[key] = vel;
  return out;
}

function applyPoseAndExpressions(dt, t) {
  if (!currentVrm) return;
  const speed = Math.min(1, dt * 10);
  const sdt = Math.min(dt, 0.033);

  for (const [boneName, rot] of Object.entries(targetRot)) {
    const formattedName = boneName.charAt(0).toLowerCase() + boneName.slice(1);
    const bone = currentVrm.humanoid.getNormalizedBoneNode(formattedName) || currentVrm.humanoid.getNormalizedBoneNode(boneName);

    if (!bone) continue;
    bone.rotation.x = springAxis(boneName, 'x', bone.rotation.x, rot.x, sdt);
    bone.rotation.y = springAxis(boneName, 'y', bone.rotation.y, rot.y, sdt);
    bone.rotation.z = springAxis(boneName, 'z', bone.rotation.z, rot.z, sdt);
  }

  if (currentVrm.expressionManager) {
    ['happy', 'angry', 'sad', 'relaxed', 'surprised', 'oh', 'blink', 'blinkLeft', 'blinkRight'].forEach(k => {
      currentVrm.expressionManager.setValue(k, 0);
    });

    if (currentExpr === 'happy' || currentExpr === 'smug') {
      currentVrm.expressionManager.setValue('happy', currentExpr === 'smug' ? 0.55 : 1.0);
    }
    if (currentExpr === 'oh') currentVrm.expressionManager.setValue('oh', 0.85);
    if (currentExpr === 'sad' || currentExpr === 'sorrow') currentVrm.expressionManager.setValue('sad', 1.0);
    if (currentExpr === 'angry' || currentExpr === 'furious') currentVrm.expressionManager.setValue('angry', 1.0);
    if (currentExpr === 'surprised' || currentExpr === 'shocked') currentVrm.expressionManager.setValue('surprised', 1.0);
    if (currentExpr === 'relaxed') currentVrm.expressionManager.setValue('relaxed', 1.0);
    if (currentExpr === 'wink') currentVrm.expressionManager.setValue('blinkLeft', 1.0);
  }

  if (currentStance === 'float' || currentStance === 'holo' || currentStance === 'domain') {
    const targetY = 0.22 + Math.sin(t * 2.4) * 0.05;
    currentVrm.scene.position.y = THREE.MathUtils.lerp(currentVrm.scene.position.y, targetY, speed);
  } else if (currentStance === 'skyleap') {
    const targetY = 0.40 + Math.sin(t * 2.4) * 0.06;
    currentVrm.scene.position.y = THREE.MathUtils.lerp(currentVrm.scene.position.y, targetY, speed);
  } else if (currentStance === 'dj') {
    const targetY = Math.pow(Math.sin(t * 4.6), 2) * 0.085;
    currentVrm.scene.position.y = THREE.MathUtils.lerp(currentVrm.scene.position.y, targetY, speed);
  } else if (currentStance === 'dash') {
    const targetY = Math.pow(Math.sin(t * 10.0), 2) * 0.03;
    currentVrm.scene.position.y = THREE.MathUtils.lerp(currentVrm.scene.position.y, targetY, speed);
  } else if (currentStance === 'dance') {
    const targetY = Math.pow(Math.sin(t * 5.6), 2) * 0.095;
    currentVrm.scene.position.y = THREE.MathUtils.lerp(currentVrm.scene.position.y, targetY, speed);
  } else if (currentStance === 'airguitar') {
    const targetY = Math.pow(Math.sin(t * 4.5), 2) * 0.035;
    currentVrm.scene.position.y = THREE.MathUtils.lerp(currentVrm.scene.position.y, targetY, speed);
  } else if (currentStance === 'powerup') {
    currentVrm.scene.position.y = THREE.MathUtils.lerp(currentVrm.scene.position.y, -0.07, speed);
  } else if (currentStance === 'vortex') {
    currentVrm.scene.rotation.y += dt * 3.2;
    currentVrm.scene.position.y = THREE.MathUtils.lerp(currentVrm.scene.position.y, 0, speed);
  } else {
    currentVrm.scene.position.y = THREE.MathUtils.lerp(currentVrm.scene.position.y, 0, speed);
  }

  if (currentStance !== 'vortex') {
    const targetRotY = modelFlipped ? Math.PI : 0;
    let ry = currentVrm.scene.rotation.y % (Math.PI * 2);
    if (ry > Math.PI) ry -= Math.PI * 2;
    if (ry < -Math.PI) ry += Math.PI * 2;
    currentVrm.scene.rotation.y = THREE.MathUtils.lerp(ry, targetRotY, speed);
  }
}

function animate() {
  requestAnimationFrame(animate);
  const dt = clock.getDelta();
  const t = clock.elapsedTime;

  if (!isPaused) {
    updateParticles(dt, t);
    if (currentVrm) {
      updateTargets(t);
      applyPoseAndExpressions(dt, t);
      applyMocap(dt);
    }
  }

  if (crownOrbit && crownVisible) crownOrbit.rotation.y += dt * 0.9;
  if (currentVrm) currentVrm.update(dt);
  renderer.render(scene, camera);
}

animate();

window.addEventListener('resize', () => {
  camera.aspect = stageWrap.clientWidth / stageWrap.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(stageWrap.clientWidth, stageWrap.clientHeight);
});
