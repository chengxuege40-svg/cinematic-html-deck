/* ============================================================================
 * BESPOKE 8-ARCHITECTURE INTERACTIVE & TRANSITION ENGINE (src/bespoke.js)
 * Zero cookie-cutter mold:
 *   Theme 0 (金翎)     -> Radial Fan-Arc Hub + Opening Fan Gauge + Burned-Gold Dissolve
 *   Theme 1 (朱墨)     -> Right Die-Cut Folder Tabs + Peelable Stickers + 3D Book-Spine Flip
 *   Theme 2 (错版)     -> Left 192px Brutalist Poster Rail + 16x9 Pixel-Grid Riso Dissolve
 *   Theme 3 (紫晶光室) -> Constellation Node HUD + Fluted Glass + Magnetize & 3D Holo Cards + RGB Chromatic Split
 *   Theme 4 (青绿山河) -> Far-Left Ink Scroll-Spine + Draggable Jade Pull-Cord Switcher + Organic Ink-Bleed Burn
 *   Theme 5 (磁力构成) -> Braun Recessed Keycap Bezel (synced to real keyboard!) + Draggable Rotary Dial + Light-Line Breaker Split
 *   Theme 6 (晴海放映) -> Timecode + 35mm Perforated Filmstrip Scrubber + Hold-to-Fill Tide CTA + 8-Blade Camera Aperture Shutter
 *   Theme 7 (朱雀)     -> Asymmetric Corner Lacquer Floats + 3D Molten Gold Tilt + Curl-Wind Ember Scatter + Wing Trace
 * ============================================================================ */

const BS_SEAL = [
  ['卷首','扇韵','金翎','典藏','终章'],
  ['卷壹','纸墨','套印','手记','封卷'],
  ['01 / PRESS','02 / INK','03 / RISO','04 / PROOF','05 / PRINT'],
  ['380 nm','486 nm','532 nm','589 nm','656 nm'],
  ['青绿','山河','金碧','长卷','归隐'],
  ['CAL · 01','CAL · 02','CAL · 03','CAL · 04','CAL · 05'],
  ['NOON 12:00','TIDE 14:30','CAPE 16:40','DUSK 17:50','FERRY 18:20'],
  ['朱雀','赤羽','玄漆','素绢','归巢'],
  ['出处核查','现状对照','核心方法','实证检验','复盘计划']
]
const BS_SWITCH = [
  'GILT CLASP · 扇骨锁扣','WOODBLOCK · 套印版面','PRESS PLATE · 孔版切换','OPTICAL IRIS · 光闸通道',
  'SCROLL SEAL · 卷轴开关','INSTRUMENT · 精密拨杆','LIGHTHOUSE · 潮汐灯标','VERMILION EYE · 朱雀灵瞳',
  'RISO AUDIT · 蓝手电对照开关'
]
const BS_FINALE = ['✦ 展扇流金','✦ 钤印封卷','✦ 盖印归档','✦ 发射光脉冲','✦ 挥墨撒金','✦ 触发冲击波','✦ 长按掀浪','✦ 唤起朱羽','✦ 蓝光扫幕']

// ---------------- 0. THEME 8 (蓝手电) INTERACTIVE COVER FLASHLIGHT ----------------
function beamControls() {
  return `<div class="sceneTools"><span>移动手电光束</span><button data-act="beamPulse">⚡ 光束闪烁</button><button data-act="variant" title="切换深蓝夜照/素纸蓝铅 T">◐ ${hasAlt(8) ? '深蓝夜照' : '素纸蓝铅'}</button></div>`
}
function beamLight(el, print) {
  if (print) return
  const poster = $('.poster', el), cv = $('.optics', el), ctx = cv.getContext('2d')
  cv.width = 1440; cv.height = 810
  let tx = 560, ty = 430, cx = 560, cy = 430, pulse = 0, raf = 0
  const dust = Array.from({ length: 34 }, (_, k) => ({ x: 240 + (k * 97) % 940, y: 120 + (k * 67) % 620, r: 1.2 + (k % 3) * 0.9, p: k * 0.8 }))
  function draw() {
    raf = 0
    if (!el.isConnected || (stage.contains && !stage.contains(el))) return
    cx += (tx - cx) * 0.14; cy += (ty - cy) * 0.14
    pulse *= 0.91
    ctx.clearRect(0, 0, 1440, 810)
    const ox = 1040, oy = 264
    const ang = Math.atan2(cy - oy, cx - ox)
    const spread = 0.25 + pulse * 0.12
    const len = 1120
    ctx.save()
    const g = ctx.createRadialGradient(ox, oy, 16, ox + Math.cos(ang) * 440, oy + Math.sin(ang) * 440, 740)
    g.addColorStop(0, `rgba(255,255,255,${(0.46 + pulse * 0.34).toFixed(2)})`)
    g.addColorStop(0.35, `rgba(205,204,255,${(0.20 + pulse * 0.18).toFixed(2)})`)
    g.addColorStop(1, 'rgba(35,28,203,0)')
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.moveTo(ox, oy)
    ctx.lineTo(ox + Math.cos(ang - spread) * len, oy + Math.sin(ang - spread) * len)
    ctx.lineTo(ox + Math.cos(ang + spread) * len, oy + Math.sin(ang + spread) * len)
    ctx.closePath(); ctx.fill()
    const sg = ctx.createRadialGradient(cx, cy, 4, cx, cy, 130 + pulse * 55)
    sg.addColorStop(0, `rgba(255,255,255,${(0.24 + pulse * 0.28).toFixed(2)})`)
    sg.addColorStop(1, 'rgba(197,196,241,0)')
    ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(cx, cy, 130 + pulse * 55, 0, Math.PI * 2); ctx.fill()
    const t = performance.now() * 0.002
    for (const d of dust) {
      const dist = Math.hypot(d.x - cx, d.y - cy)
      const lit = Math.max(0.08, 1 - dist / 340)
      ctx.fillStyle = `rgba(255,255,255,${(lit * (0.38 + 0.25 * Math.sin(t + d.p))).toFixed(2)})`
      ctx.beginPath(); ctx.arc(d.x, d.y + Math.sin(t + d.p) * 5, d.r, 0, Math.PI * 2); ctx.fill()
    }
    ctx.restore()
    if (!reduced()) raf = requestAnimationFrame(draw)
  }
  draw()
  poster.onpointermove = e => {
    if (e.target.closest?.('button,.sceneTools')) return
    const r = poster.getBoundingClientRect()
    tx = (e.clientX - r.left) * 1440 / Math.max(1, r.width)
    ty = (e.clientY - r.top) * 810 / Math.max(1, r.height)
    if (!raf) raf = requestAnimationFrame(draw)
  }
  const firePulse = () => { pulse = 1; if (!raf) raf = requestAnimationFrame(draw) }
  poster.onpointerdown = e => { if (!e.target.closest?.('button,.sceneTools')) firePulse() }
  const btn = $('[data-act=beamPulse]', el)
  if (btn) btn.onclick = () => { firePulse(); spark(btn) }
}

// ---------------- 1. 8 DISTINCT BESPOKE CHROME ARCHITECTURES ----------------
function mountBespokeChrome(el, s, i, print) {
  if (print || s.type === 'cover' || s.type === 'end') return
  const chs = parts()
  const idx = i + 1, total = doc.slides.length

  if (theme === 0) {
    // 0 金翎: Bottom-Right Quarter-Circle Radial Fan-Arc Hub (21st.dev Circular Dock)
    const wrap = document.createElement('div')
    wrap.className = 'fanHubWrap bespokeChrome'
    wrap.innerHTML = `
      <div class="fanMiniBar">
        <button data-act="prev" title="上一拍">‹</button>
        <span>${num(idx)} / ${num(total)}</span>
        <button data-act="next" title="下一拍">›</button>
        <button data-act="runFilm" title="自动放映 A">▶</button>
      </div>
      <div class="fanArc">${chs.map((n, k) =>
        `<button class="fanRibBtn ${s.sec===n?'active':''}" style="--i:${k}" data-go="${firstSec(n)}">${num(n)} · ${esc(doc.chapters[n].name)}</button>`
      ).join('')}</div>
      <button class="fanHubBtn" type="button" title="展开金扇章节菜单"><span>金扇</span><small style="font-size:10px;opacity:.75">${num(s.sec)}</small></button>`
    el.append(wrap)
    const hub = $('.fanHubBtn', wrap)
    hub.onclick = () => wrap.classList.toggle('open')
    wrap.onpointerleave = () => wrap.classList.remove('open')
  } else if (theme === 1) {
    // 1 朱墨: Right-Edge Protruding Die-Cut Book-Spine Folder Tabs (Awwwards Folder Tabs!)
    const tabsEl = document.createElement('nav')
    tabsEl.className = 'bookTabs bespokeChrome'
    tabsEl.innerHTML = chs.map(n =>
      `<button class="bookTab ${s.sec===n?'active':''}" data-go="${firstSec(n)}">${esc(doc.chapters[n].name)}</button>`
    ).join('')
    const footEl = document.createElement('div')
    footEl.className = 'bookFolioFoot bespokeChrome'
    footEl.innerHTML = `<span>卷次 ${num(idx)} / ${num(total)}</span>
      <button data-act="prev">← 上页</button><button data-act="next">下页 →</button><button data-act="runFilm">放映</button>`
    el.append(tabsEl, footEl)
  } else if (theme === 2) {
    // 2 错版: Left-Edge 192px Brutalist Poster Index Rail + 4 Corner Crop Marks!
    const rail = document.createElement('aside')
    rail.className = 'risoRail bespokeChrome'
    rail.innerHTML = `
      <div class="risoLogo">OFFSET PRESS<br><span style="color:var(--accent)">EDITION ${num(idx)}/${num(total)}</span></div>
      <div class="risoList">${chs.map(n =>
        `<button class="risoItem ${s.sec===n?'active':''}" data-go="${firstSec(n)}"><b>${esc(doc.chapters[n].name)}</b><span>${num(n)}</span></button>`
      ).join('')}</div>
      <div class="risoFoot">
        <div class="row"><button data-act="prev">← PREV</button><button data-act="next">NEXT →</button></div>
        <div class="row"><button data-act="runFilm" style="flex:1">▶ AUTO PLAY</button><button data-act="menu">G</button></div>
      </div>`
    el.append(rail)
    for (const c of ['tl','tr','bl','br']) {
      const m = document.createElement('span'); m.className = 'cropPlus ' + c; m.textContent = '+'; el.append(m)
    }
  } else if (theme === 3) {
    // 3 紫晶光室: Constellation Node-Graph Nav + Fluted Liquid Glass Edge + Wavelength Dock
    const edge = document.createElement('div')
    edge.className = 'flutedEdge'
    edge.setAttribute('aria-hidden', 'true')
    edge.innerHTML = repeatMark(12, () => '<i></i>')
    const cnav = document.createElement('nav')
    cnav.className = 'constellationNav bespokeChrome'
    cnav.innerHTML = chs.map((n, k) =>
      `${k?'<span class="cStarLine"></span>':''}<button class="cStarNode ${s.sec===n?'active':''}" data-go="${firstSec(n)}"><i></i><span>${esc(doc.chapters[n].name)}</span></button>`
    ).join('')
    const dock = document.createElement('div')
    dock.className = 'prismDock bespokeChrome'
    dock.innerHTML = `<span>λ ${380 + i * 24} nm</span><span>·</span><span>${num(idx)}/${num(total)}</span>
      <button data-act="prev">‹</button><button data-act="next">›</button><button data-act="variant" title="切换白室/暗室 T">◐</button>`
    el.append(edge, cnav, dock)
  } else if (theme === 4) {
    // 4 青绿山河: Far-Left Vertical Calligraphy Scroll-Spine + Draggable Jade Pull-Cord!
    const spine = document.createElement('nav')
    spine.className = 'inkSpine bespokeChrome'
    const pct = Math.round(((idx - 1) / Math.max(1, total - 1)) * 100)
    spine.innerHTML = `<div class="inkSpineTrack"><div class="inkSpineFill" style="--pct:${pct}%"></div></div>` +
      chs.map(n => `<button class="inkNode ${s.sec===n?'active':''}" data-go="${firstSec(n)}" title="${esc(doc.chapters[n].name)}">${esc(doc.chapters[n].name.slice(0,1))}</button>`).join('')
    const cord = document.createElement('div')
    cord.className = 'pullCordWrap bespokeChrome'
    cord.title = '向下拉动玉坠切换「青绿宣纸 / 乌金夜卷」'
    cord.innerHTML = `<div class="pullString"></div><div class="pullBead">墨</div><div class="pullTip">下拉切夜卷</div>`
    el.append(spine, cord)
    // Interactive Light-Pull Cord Physics (21st.dev Light Pull Switcher!)
    let sy = 0, maxDy = 0, pulled = false
    const str = $('.pullString', cord)
    cord.onpointerdown = e => {
      sy = e.clientY; maxDy = 0; pulled = false; cord.setPointerCapture(e.pointerId)
    }
    cord.onpointermove = e => {
      if (!cord.hasPointerCapture(e.pointerId)) return
      const dy = Math.max(0, Math.min(82, e.clientY - sy))
      if (dy > maxDy) maxDy = dy
      str.style.height = (52 + dy) + 'px'
      if (dy > 40 && !pulled) { pulled = true; spark(cord) }
    }
    cord.onpointerup = () => {
      str.style.height = '52px'
      cord.animate([{ transform: 'rotate(-7deg)' }, { transform: 'rotate(5deg)' }, { transform: 'rotate(-2deg)' }, { transform: 'rotate(0)' }], { duration: 540, easing: 'ease-out' })
      if (pulled || maxDy < 8) variant()
    }
  } else if (theme === 5) {
    // 5 磁力构成: Braun Recessed Bottom Hardware Keycap Bezel + 4 Machined Screws!
    const bezel = document.createElement('div')
    bezel.className = 'hwBezel bespokeChrome'
    bezel.innerHTML = `
      <div class="hwLcd"><span class="hwLed"></span>SLIDE ${num(idx)}/${num(total)} · SEC ${num(s.sec)}</div>
      <div class="hwKeys">${chs.map((n, k) =>
        `<button class="hwKey ${s.sec===n?'active':''}" data-go="${firstSec(n)}" data-hwkey="${k+1}">${num(k+1)} ${esc(doc.chapters[n].name)}</button>`
      ).join('')}</div>
      <div class="hwKeys">
        <button class="hwKey" data-act="prev" data-hwkey="arrowleft">←</button>
        <button class="hwKey" data-act="next" data-hwkey="arrowright">→</button>
        <button class="hwKey" data-act="variant" data-hwkey="t" title="切换铝材配色 T">T 材质</button>
        <button class="hwKey" data-act="runFilm" data-hwkey="a">A 放映</button>
      </div>`
    el.append(bezel)
    for (const c of ['tl','tr','bl','br']) {
      const sc = document.createElement('span'); sc.className = 'hwScrew ' + c; el.append(sc)
    }
  } else if (theme === 6) {
    // 6 晴海放映: Top Monospace Projector Timecode + Bottom Perforated 35mm Filmstrip Scrubber!
    const tc = document.createElement('div')
    tc.className = 'solarTimecode bespokeChrome'
    const mm = num(Math.floor(i * 25 / 60)), ss = num((i * 25) % 60)
    tc.innerHTML = `<i></i><span>REEL ${num(s.sec)} · 00:${mm}:${ss} · FR ${num(idx)}</span>`
    const dock = document.createElement('div')
    dock.className = 'filmStripDock bespokeChrome'
    const ph = ((i + 0.5) / total) * 100
    dock.innerHTML = `
      <div class="filmNavBtns"><button data-act="prev">‹</button><button data-act="next">›</button></div>
      <div class="filmTrack" style="--ph:${ph}%">
        ${doc.slides.map((sl, k) => `<button class="filmFrame ${k===i?'active':''}" data-go="${first(k)}" title="${esc(pageTitle(sl))}">${num(k+1)}</button>`).join('')}
        <div class="filmPlayhead"></div>
      </div>
      <div class="filmNavBtns"><button data-act="variant" title="切换晴昼/日落 T">◐</button><button data-act="runFilm">▶</button></div>`
    el.append(tc, dock)
    const track = $('.filmTrack', dock)
    track.onpointermove = e => {
      const r = track.getBoundingClientRect()
      track.style.setProperty('--ph', sq((e.clientX - r.left) / r.width * 100) + '%')
    }
    track.onpointerleave = () => track.style.setProperty('--ph', ph + '%')
  } else if (theme === 7) {
    // 7 朱雀: Opposing Asymmetric Corner Lacquer Dock (92% Unobstructed Stage!)
    const dock = document.createElement('nav')
    dock.className = 'zhuqueDock bespokeChrome'
    dock.innerHTML = chs.map(n =>
      `<button class="zqNode ${s.sec===n?'active':''}" data-go="${firstSec(n)}">${esc(doc.chapters[n].name)}</button>`
    ).join('') + `<span class="zqSep"></span><button class="zqMini" data-act="prev">‹</button><span class="zqMini">${num(idx)}/${num(total)}</span><button class="zqMini" data-act="next">›</button>`
    el.append(dock)
  } else if (theme === 8) {
    // 8 蓝手电: Top Floating Electric-Cobalt Pill Bar + Interactive Live Torch Spotlight + Sketchbook Page Stub!
    const bar = document.createElement('nav')
    bar.className = 'beamBar bespokeChrome'
    bar.innerHTML = chs.map(n =>
      `<button class="beamPill ${s.sec===n?'active':''}" data-go="${firstSec(n)}">${esc(doc.chapters[n].name)}</button>`
    ).join('') + `<button class="beamTorchBtn" type="button" aria-pressed="false" title="开启手电聚光灯照亮页面">🔦 聚光</button>`
    const stub = document.createElement('div')
    stub.className = 'beamStub bespokeChrome'
    stub.innerHTML = `<span>${num(idx)} / ${num(total)}</span><button data-act="prev" title="上一拍">‹</button><button data-act="next" title="下一拍">›</button><button data-act="runFilm" title="自动放映 A">▶</button>`
    const spot = document.createElement('div')
    spot.className = 'beamSpotLayer'; spot.setAttribute('aria-hidden', 'true')
    el.append(bar, stub, spot)
    const torchBtn = $('.beamTorchBtn', bar)
    if (torchBtn) {
      torchBtn.onclick = () => {
        const on = !el.classList.contains('torchOn')
        el.classList.toggle('torchOn', on)
        torchBtn.setAttribute('aria-pressed', String(on))
        spark(torchBtn)
      }
    }
    el.addEventListener('pointermove', e => {
      if (!el.classList.contains('torchOn')) return
      const r = el.getBoundingClientRect()
      spot.style.setProperty('--bx', ((e.clientX - r.left) / Math.max(1, r.width) * 100).toFixed(1) + '%')
      spot.style.setProperty('--by', ((e.clientY - r.top) / Math.max(1, r.height) * 100).toFixed(1) + '%')
    })
  }
}

// Sync all autoplay triggers cleanly across bespoke chrome without blowing button widths
const _origSyncFilm = typeof syncFilm === 'function' ? syncFilm : () => {}
syncFilm = function bespokeSyncFilm() {
  _origSyncFilm()
  all('.bespokeChrome [data-act="runFilm"]', stage).forEach(b => {
    b.setAttribute('aria-pressed', String(playing))
    b.title = playing ? '暂停放映 A' : '自动放映 A'
    if (theme === 0 || theme === 6 || theme === 8) b.textContent = playing ? '⏸' : '▶'
    else if (theme === 2) b.textContent = playing ? '⏸ PAUSE' : '▶ AUTO PLAY'
    else if (theme === 5) b.textContent = playing ? 'A 暂停' : 'A 放映'
    else b.textContent = playing ? '暂停' : '放映'
  })
}

// Optional deep-link jump (?slide=N) for direct slide inspection & sharing
window.addEventListener('load', () => {
  if (prints) return
  const q = new URLSearchParams(location.search).get('slide')
  if (q == null) return
  const idx = Number(q)
  if (Number.isInteger(idx) && idx >= 0 && idx < doc.slides.length) show(first(idx), true)
})
document.addEventListener('keydown', e => {
  if (theme !== 5) return
  const key = $('[data-hwkey="' + e.key.toLowerCase() + '"]', stage)
  if (key) { key.classList.add('depressed'); setTimeout(() => key.classList.remove('depressed'), 180) }
})

// ---------------- 2. BESPOKE INTERACTIVE WIDGETS PER THEME ----------------
function attachHoloTilt(node) {
  if (!node || reduced()) return
  node.classList.add('holoCard')
  node.onpointermove = e => {
    const r = node.getBoundingClientRect()
    const nx = (e.clientX - r.left) / Math.max(1, r.width) * 2 - 1
    const ny = (e.clientY - r.top) / Math.max(1, r.height) * 2 - 1
    node.style.setProperty('--hx', ((nx + 1) * 50) + '%')
    node.style.setProperty('--hy', ((ny + 1) * 50) + '%')
    node.style.transform = `perspective(900px) rotateX(${(-ny * 6).toFixed(2)}deg) rotateY(${(nx * 7).toFixed(2)}deg)`
  }
  node.onpointerleave = () => { node.style.transform = '' }
}

function attachMagnetize(btn) {
  if (!btn || reduced() || !btn.parentNode?.insertBefore || btn.parentElement?.classList?.contains('magWrap')) return
  const wrap = document.createElement('span')
  wrap.className = 'magWrap'
  btn.parentNode.insertBefore(wrap, btn)
  wrap.append(btn)
  for (let k = 0; k < 10; k++) {
    const a = (k * 36) * Math.PI / 180, d = 46 + (k % 3) * 16
    const dot = document.createElement('i')
    dot.className = 'magDot'
    dot.style.setProperty('--ox', Math.round(Math.cos(a) * d) + 'px')
    dot.style.setProperty('--oy', Math.round(Math.sin(a) * (d * 0.65)) + 'px')
    wrap.append(dot)
  }
}

function attachHoldTide(btn, onComplete) {
  if (!btn || reduced()) return
  btn.classList.add('holdTideBtn')
  btn.insertAdjacentHTML('afterbegin', '<span class="tideFill" aria-hidden="true"></span>')
  let raf = 0, t0 = 0, done = false
  const reset = () => { cancelAnimationFrame(raf); btn.style.setProperty('--hold', '0'); done = false }
  btn.onpointerdown = () => {
    t0 = performance.now(); done = false
    const loop = now => {
      const p = Math.min(1, (now - t0) / 520)
      btn.style.setProperty('--hold', p.toFixed(3))
      if (p < 1) raf = requestAnimationFrame(loop)
      else { done = true; spark(btn); onComplete(); setTimeout(reset, 240) }
    }
    raf = requestAnimationFrame(loop)
  }
  btn.onpointerup = btn.onpointerleave = () => { if (!done) reset() }
}

function mountSwissRotary(el, s, print) {
  if (theme !== 5 || print || !['metric','switch'].includes(s.type)) return
  const copy = $('.xTitle', el) || $('.copy', el)
  if (!copy) return
  const box = document.createElement('div')
  box.className = 'rotaryWidget'
  box.innerHTML = `<div class="rotaryKnob" role="slider" tabindex="0" aria-label="滚花铝制调校旋钮"></div>
    <div class="rotaryMeta"><strong>ROTARY DETENT · 拖拽或点击切换</strong><span>拨动旋钮切换两组条件</span></div>`
  copy.append(box)
  const knob = $('.rotaryKnob', box)
  let deg = -60
  const flip = () => {
    const curStep = Number(el.dataset.step) || 0
    const nextStep = (curStep + 1) % Math.max(1, s.items.length)
    deg = nextStep ? 68 : -68
    knob.style.transform = `rotate(${deg}deg)`
    go(first(Number(el.dataset.i)) + nextStep, true)
    spark(knob)
  }
  let dragged=false
  knob.onclick = ()=>{if(!dragged)flip();dragged=false}
  knob.onkeydown=e=>{
    if(!['ArrowLeft','ArrowRight','Enter',' '].includes(e.key))return
    e.preventDefault();e.stopPropagation()
    if(e.key.startsWith('Arrow'))go(first(+el.dataset.i)+(e.key==='ArrowRight'?1:0),true)
    else flip()
  }
  knob.onpointerdown = e => {
    dragged=false
    const r = knob.getBoundingClientRect()
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2
    knob.setPointerCapture(e.pointerId)
    const mv = ev => {
      dragged=true
      const a = Math.atan2(ev.clientY - cy, ev.clientX - cx) * 180 / Math.PI + 90
      const q = Math.round(a / 15) * 15
      knob.style.transform = `rotate(${q}deg)`
      const targetStep = q > 0 ? Math.min(1, s.items.length - 1) : 0
      if (targetStep !== (Number(el.dataset.step) || 0)) go(first(Number(el.dataset.i)) + targetStep, true)
    }
    knob.onpointermove = mv
    knob.onpointerup = () => { knob.onpointermove = null }
  }
}

// ---------------- 3. 8 AWWWARDS-GRADE TRANSITION MECHANICS ----------------
const _origPremiere = typeof premiere === 'function' ? premiere : () => {}
premiere = function bespokePremiere() {
  if (theme === 7) return _origPremiere()
  const el = stage.firstElementChild
  if (!el || prints || reduced() || !el.classList.contains('cover') || locked || !panel.hidden) return
  all('.bespokeFx', el).forEach(n => n.remove())
  const ov = transient(el, 'bespokeFx')
  const ease = 'cubic-bezier(.18,.82,.22,1)'

  if (theme === 0) {
    // 金翎: 12-rib radial golden fan unfurls
    ov.innerHTML = `<svg viewBox="0 0 1440 810" preserveAspectRatio="none">${repeatMark(12, i =>
      `<path class="bRib" style="transform-origin:1160px 860px" d="M1160 860 L-220 ${640-i*14} L-220 ${1060-i*14} Z" fill="#d9a653" opacity="${0.88-i*0.03}" stroke="#fff0c2" stroke-width="1.2"/>`)}</svg>`
    all('.bRib', ov).forEach((p, i) => p.animate([
      { transform: 'rotate(-18deg)', opacity: .96 },
      { transform: `rotate(${i*12-16}deg)`, opacity: .82, offset: .45 },
      { transform: `rotate(${i*15+52}deg)`, opacity: 0 }
    ], { duration: 1280, delay: i * 22, easing: ease, fill: 'both' }))
  } else if (theme === 1) {
    // 朱墨: 3D Folio Cover Hinge Open (rotateY(-96deg) around left book spine!)
    ov.innerHTML = `<div class="bLeaf" style="position:absolute;inset:0;transform-origin:left center;background:linear-gradient(90deg,#162238,#b52c14 95%,#faf0dc)"></div>`
    $('.bLeaf', ov).animate([
      { transform: 'perspective(1600px) rotateY(0deg)', opacity: .96 },
      { transform: 'perspective(1600px) rotateY(-102deg)', opacity: 0 }
    ], { duration: 1120, delay: 90, easing: ease, fill: 'both' })
  } else if (theme === 2) {
    // 错版: 16x9 Dithered Pixel-Grid Risograph Dissolve!
    ov.innerHTML = `<div class="pxGrid">${repeatMark(144, k => `<div class="pxCell" style="background:${['#081cc4','#eefc12','#0a0b12'][(k + (k>>4)) % 3]}"></div>`)}</div>`
    all('.pxCell', ov).forEach((c, k) => {
      const col = k % 16, row = Math.floor(k / 16)
      c.animate([{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(0)', opacity: 0 }],
        { duration: 480, delay: (col + row) * 26 + ((k * 19) % 120), easing: ease, fill: 'both' })
    })
  } else if (theme === 3) {
    // 紫晶光室: Laser Split + Fluted Refraction Dissolve
    ov.innerHTML = `<div class="bDark" style="position:absolute;inset:0;background:#070512"></div>
      <svg viewBox="0 0 1440 810" preserveAspectRatio="none">
        <line class="bBeam" x1="0" y1="360" x2="900" y2="300" stroke="#fff" stroke-width="5"/>
        ${['#ff8872','#ffd07a','#7ef5dc','#7cb8ff','#c792ff'].map((c,i)=>`<polygon class="bRay" points="900,300 1540,${60+i*155} 1540,${220+i*155}" fill="${c}" opacity="0.68"/>`).join('')}
      </svg>`
    $('.bDark', ov).animate([{ opacity: .96 }, { opacity: .88, offset: .35 }, { opacity: 0 }], { duration: 1240, easing: ease, fill: 'both' })
    $('.bBeam', ov).animate([{ strokeDasharray: 1000, strokeDashoffset: 1000 }, { strokeDasharray: 1000, strokeDashoffset: 0, offset: .45 }, { opacity: 0 }], { duration: 1120, easing: ease, fill: 'both' })
    all('.bRay', ov).forEach((r, i) => r.animate([{ opacity: 0, transform: 'scaleX(0)', transformOrigin: '900px 300px' }, { opacity: .75, transform: 'scaleX(1)', offset: .52 }, { opacity: 0 }], { duration: 1200, delay: 140 + i * 32, easing: ease, fill: 'both' }))
  } else if (theme === 4) {
    // 青绿山河: Organic Canvas Ink-Bleed Perforated Page Reveal (Awwwards Burning through the page!)
    const cv = document.createElement('canvas'); cv.width = 1440; cv.height = 810; ov.append(cv)
    const c = cv.getContext('2d'), t0 = performance.now()
    function burn(now) {
      const p = Math.min(1, (now - t0) / 1180)
      c.clearRect(0, 0, 1440, 810)
      c.fillStyle = '#0e2824'; c.fillRect(0, 0, 1440, 810)
      c.save(); c.globalCompositeOperation = 'destination-out'
      for (let k = 0; k < 5; k++) {
        const cx = 720 + Math.cos(k * 1.25) * 260 * p, cy = 405 + Math.sin(k * 1.4) * 180 * p
        const r = Math.pow(p, 1.35) * (960 + k * 90)
        c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.fill()
      }
      c.restore()
      c.strokeStyle = `rgba(239,196,114,${(1 - p).toFixed(2)})`; c.lineWidth = 4
      c.beginPath(); c.arc(720, 405, Math.pow(p, 1.35) * 960, 0, Math.PI * 2); c.stroke()
      if (p < 1 && ov.isConnected) requestAnimationFrame(burn)
      else ov.remove()
    }
    requestAnimationFrame(burn); return
  } else if (theme === 5) {
    // 磁力构成: Light-Line Architectural Reveal + Breaker Voltage Flicker!
    ov.innerHTML = `<div class="bTop" style="position:absolute;inset:0 0 50% 0;background:#141619"></div>
      <div class="bBot" style="position:absolute;inset:50% 0 0 0;background:#141619"></div>
      <div class="bLine" style="position:absolute;left:0;right:0;top:50%;height:2px;background:#ff5424;box-shadow:0 0 22px #ff5424"></div>`
    $('.bLine', ov).animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)', offset: .36 }, { opacity: 0 }], { duration: 1050, easing: ease, fill: 'both' })
    $('.bTop', ov).animate([{ transform: 'translateY(0)' }, { transform: 'translateY(0)', offset: .34 }, { transform: 'translateY(-104%)' }], { duration: 1080, easing: ease, fill: 'both' })
    $('.bBot', ov).animate([{ transform: 'translateY(0)' }, { transform: 'translateY(0)', offset: .34 }, { transform: 'translateY(104%)' }], { duration: 1080, easing: ease, fill: 'both' })
  } else if (theme === 6) {
    // 晴海放映: 8-Blade 35mm Camera Aperture Iris Shutter (Awwwards Aperture Transition!)
    ov.innerHTML = `<svg viewBox="0 0 1440 810" preserveAspectRatio="xMidYMid slice">${repeatMark(8, k =>
      `<g class="apBlade" style="transform-origin:720px 405px"><polygon points="720,405 1620,100 1620,860" fill="#101824" stroke="#ffd57a" stroke-width="1.5" transform="rotate(${k*45} 720 405)"/></g>`)}</svg>`
    all('.apBlade', ov).forEach(b => b.animate([
      { transform: 'rotate(0deg) scale(1)', opacity: 1 },
      { transform: 'rotate(38deg) translateX(480px) scale(1.1)', opacity: 0 }
    ], { duration: 1120, delay: 120, easing: ease, fill: 'both' }))
  } else if (theme === 8) {
    // 8 蓝手电: Flashlight Exposure Sweep Beam across Electric Cobalt Night!
    ov.innerHTML = `<div class="bBeamSweep" style="position:absolute;top:-15%;bottom:-15%;left:-45%;width:52%;background:linear-gradient(90deg,transparent,rgba(197,196,241,.28) 28%,rgba(255,255,255,.88) 50%,rgba(197,196,241,.28) 72%,transparent);transform:skewX(-12deg)"></div>`
    $('.bBeamSweep', ov).animate([
      { transform: 'translateX(0) skewX(-12deg)', opacity: 0 },
      { transform: 'translateX(140%) skewX(-12deg)', opacity: .95, offset: .45 },
      { transform: 'translateX(310%) skewX(-12deg)', opacity: 0 }
    ], { duration: 1180, easing: ease, fill: 'both' })
  }
  setTimeout(() => { if (ov.isConnected) ov.remove() }, 1500)
}

// Per-slide Page-Turn Highlights (8 distinct Awwwards-grade micro-transitions!)
const _origPageTurn = typeof pageTurn === 'function' ? pageTurn : () => {}
pageTurn = function bespokePageTurn(el, i, dir) {
  const s = doc.slides[i]
  if (prints || reduced() || s.type === 'cover') return
  const d = dir || 1, ease = 'cubic-bezier(.18,.82,.22,1)'

  if (theme === 7) {
    _origPageTurn(el, i, dir)
    // Add Curl-Wind Particle Ember Scatter across transition seam!
    const cv = document.createElement('canvas'); cv.className = 'bespokeFx'; cv.width = 1440; cv.height = 810; el.append(cv)
    const c = cv.getContext('2d'), t0 = performance.now()
    const ps = Array.from({ length: 48 }, (_, k) => ({ x: d > 0 ? 120 : 1320, y: (k * 37) % 810, vx: d * (18 + (k % 9) * 3), vy: ((k % 7) - 3) * 1.4, r: 1.5 + (k % 3) }))
    function scatter(now) {
      const p = (now - t0) / 620; if (p >= 1 || !cv.isConnected) { cv.remove(); return }
      c.clearRect(0, 0, 1440, 810)
      for (const q of ps) {
        q.x += q.vx; q.y += q.vy + Math.sin(q.x * 0.01) * 1.6
        c.fillStyle = q.r > 2.5 ? '#ffdf92' : '#e63a18'; c.globalAlpha = 1 - p
        c.fillRect(q.x, q.y, q.r * 2.5, q.r)
      }
      requestAnimationFrame(scatter)
    }
    requestAnimationFrame(scatter); return
  }

  const fxEl = transient(el, 'bespokeFx')
  if (theme === 0) {
    // 0 金翎: Gilded folding fan arc flash
    fxEl.innerHTML = `<svg viewBox="0 0 1440 810" preserveAspectRatio="none">${repeatMark(7, k =>
      `<path class="pRib" style="transform-origin:1240px 860px" d="M1240 860 L${-100+k*180} -60 L${40+k*180} -60 Z" fill="#f5cc7d" opacity=".24" stroke="#fff0c6" stroke-width="1"/>`)}</svg>`
    all('.pRib', fxEl).forEach((p, k) => p.animate([{ transform: `rotate(${-32*d}deg)`, opacity: 0 }, { transform: 'rotate(0deg)', opacity: .48, offset: .36 }, { transform: `rotate(${28*d}deg)`, opacity: 0 }], { duration: 600, delay: k * 18, easing: ease, fill: 'both' }))
  } else if (theme === 1) {
    // 1 朱墨: 3D Folio Spine Page Turn (Right half swings around center gutter!)
    fxEl.innerHTML = `<div class="pFlip" style="position:absolute;top:0;bottom:0;left:50%;right:0;transform-origin:left center;background:linear-gradient(90deg,rgba(22,34,56,.26),rgba(181,44,20,.14),transparent);border-left:2px solid var(--accent)"></div>`
    $('.pFlip', fxEl).animate([{ transform: `perspective(1400px) rotateY(${d>0?0:-175}deg)`, opacity: .9 }, { transform: `perspective(1400px) rotateY(${d>0?-175:0}deg)`, opacity: 0 }], { duration: 640, easing: ease, fill: 'both' })
  } else if (theme === 2) {
    // 2 错版: Fast Diagonal Pixel-Grid Dither Sweep
    fxEl.innerHTML = `<div class="pxGrid">${repeatMark(144, k => `<div class="pxCell" style="opacity:0;background:${k%3?'#eefc12':'#081cc4'}"></div>`)}</div>`
    all('.pxCell', fxEl).forEach((c, k) => {
      const col = k % 16, row = Math.floor(k / 16)
      if ((col + row) % 2 === 0) c.animate([{ opacity: .75, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(0)' }], { duration: 320, delay: (d > 0 ? col : 15 - col) * 16, easing: ease, fill: 'both' })
    })
  } else if (theme === 3) {
    // 3 紫晶光室: Chromatic Prism Refraction Beam + Brief RGB Shift
    el.animate([{ filter: 'contrast(1.12) saturate(1.35)' }, { filter: 'none' }], { duration: 420 })
    fxEl.innerHTML = `<div style="position:absolute;inset:-10%;background:linear-gradient(112deg,transparent 41%,#7cb8ff66 45%,#7ef5dc99 47%,#ffffffdd 48.5%,#ffd07a88 50%,#ea85ff55 53%,transparent 57%);mix-blend-mode:screen"></div>`
    fxEl.animate([{ transform: `translateX(${-88*d}%)`, opacity: 0 }, { opacity: .95, offset: .36 }, { transform: `translateX(${92*d}%)`, opacity: 0 }], { duration: 580, easing: ease, fill: 'both' })
  } else if (theme === 4) {
    // 4 青绿山河: Organic Ink-Bleed Wave with 24K Gold Rim
    fxEl.innerHTML = `<svg viewBox="0 0 1440 810" preserveAspectRatio="none"><path d="M-60 810 Q340 540 740 620 T1520 400 L1520 810 Z" fill="#1a635a" opacity=".28"/><path d="M-60 810 Q340 540 740 620 T1520 400" fill="none" stroke="#efc472" stroke-width="2.8"/></svg>`
    fxEl.animate([{ transform: `translateX(${-35*d}%) translateY(60px)`, opacity: 0 }, { opacity: .95, offset: .36 }, { transform: `translateX(${40*d}%) translateY(-24px)`, opacity: 0 }], { duration: 640, easing: ease, fill: 'both' })
  } else if (theme === 5) {
    // 5 磁力构成: Breaker Trip Voltage Micro-Flash + 1px Red Light-Line Split
    el.animate([{ filter: 'brightness(.55)' }, { filter: 'brightness(1.08)', offset: .35 }, { filter: 'none' }], { duration: 220, easing: 'steps(3)' })
    fxEl.innerHTML = `<div style="position:absolute;left:0;right:0;top:50%;height:2px;background:#ff5424;box-shadow:0 0 18px #ff5424"></div>`
    fxEl.animate([{ transform: 'scaleX(0)', opacity: 1 }, { transform: 'scaleX(1)', opacity: .9, offset: .45 }, { transform: 'scaleX(1)', opacity: 0 }], { duration: 480, easing: ease, fill: 'both' })
  } else if (theme === 6) {
    // 6 晴海放映: Camera Shutter Iris Blink + Warm Film Halation Flash
    fxEl.innerHTML = `<svg viewBox="0 0 1440 810" preserveAspectRatio="xMidYMid slice">${repeatMark(8, k =>
      `<polygon class="apMini" style="transform-origin:720px 405px" points="720,405 1540,120 1540,860" fill="#101824" opacity=".68" stroke="#ffd57a" stroke-width="1" transform="rotate(${k*45} 720 405)"/>`)}</svg>`
    all('.apMini', fxEl).forEach(b => b.animate([{ transform: 'rotate(0deg) scale(1)', opacity: .82 }, { transform: 'rotate(36deg) translateX(540px)', opacity: 0 }], { duration: 540, easing: ease, fill: 'both' }))
  } else if (theme === 8) {
    // 8 蓝手电: Diagonal Cobalt Flashlight Cone Exposure Sweep!
    fxEl.innerHTML = `<div style="position:absolute;inset:-10%;background:linear-gradient(106deg,transparent 38%,rgba(197,196,241,.28) 45%,rgba(255,255,255,.78) 49%,rgba(35,28,203,.32) 54%,transparent 62%)"></div>`
    fxEl.animate([{ transform: `translateX(${-85*d}%)`, opacity: 0 }, { opacity: .95, offset: .38 }, { transform: `translateX(${90*d}%)`, opacity: 0 }], { duration: 580, easing: ease, fill: 'both' })
  }
  setTimeout(() => fxEl.remove(), 700)
}

// ---------------- 4. SIGNATURE HERO GAUGES, AMBIENT CANVAS & SPARKS ----------------
function buildGauge(n) {
  if (n === 7) return ''
  if (n === 0) return `<div class="sigGauge" aria-hidden="true"><svg viewBox="0 0 450 450" fill="none">${repeatMark(15, i => `<path class="sigFanBlade" d="M225 380 L213 56 Q225 46 237 56 Z" fill="var(--accent)" opacity="${0.14+(i%2)*0.07}" stroke="var(--accent)" stroke-width=".9"/>`)}<circle cx="225" cy="380" r="8" fill="var(--accent)"/></svg></div>`
  if (n === 1) return `<div class="sigGauge" aria-hidden="true"><svg viewBox="0 0 450 450" fill="none"><circle cx="225" cy="225" r="196" stroke="var(--accent)" stroke-width="1.2" stroke-dasharray="4 6" opacity=".5"/><circle class="sigSunRise" cx="225" cy="225" r="142" fill="var(--accent)" opacity=".16"/><circle class="sigArc" cx="225" cy="225" r="176" stroke="var(--accent)" stroke-width="5" pathLength="100" stroke-dasharray="100" stroke-dashoffset="50" transform="rotate(-90 225 225)"/></svg></div>`
  if (n === 2) return `<div class="sigGauge" aria-hidden="true"><svg viewBox="0 0 450 450" fill="none"><rect x="44" y="44" width="362" height="362" stroke="var(--accent)" stroke-width="2" stroke-dasharray="18 12" opacity=".45"/><path d="M225 14V58 M225 392V436 M14 225H58 M392 225H436" stroke="var(--accent)" stroke-width="3"/><circle class="sigArc" cx="225" cy="225" r="168" stroke="var(--accent)" stroke-width="8" pathLength="100" stroke-dasharray="100" stroke-dashoffset="50" transform="rotate(-90 225 225)"/></svg></div>`
  if (n === 3) return `<div class="sigGauge" aria-hidden="true"><svg viewBox="0 0 450 450" fill="none"><defs><linearGradient id="pArcG" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#7ef5dc"/><stop offset="50%" stop-color="#c994ff"/><stop offset="100%" stop-color="#ff8e72"/></linearGradient></defs><polygon points="225,22 402,124 402,326 225,428 48,326 48,124" stroke="url(#pArcG)" stroke-width="2" opacity=".68"/><circle class="sigArc" cx="225" cy="225" r="172" stroke="url(#pArcG)" stroke-width="5" pathLength="100" stroke-dasharray="100" stroke-dashoffset="50" transform="rotate(-90 225 225)"/></svg></div>`
  if (n === 4) return `<div class="sigGauge" aria-hidden="true"><svg viewBox="0 0 450 450" fill="none"><circle cx="225" cy="225" r="186" stroke="var(--accent)" stroke-width="1.5" opacity=".5"/><circle class="sigSunRise" cx="225" cy="186" r="102" fill="var(--accent)" opacity=".16"/><path d="M56 306 Q130 224 196 264 T330 232 T398 302" stroke="var(--accent)" stroke-width="2.2" opacity=".65"/><circle class="sigArc" cx="225" cy="225" r="196" stroke="var(--accent)" stroke-width="4" pathLength="100" stroke-dasharray="100" stroke-dashoffset="50" transform="rotate(-90 225 225)"/></svg></div>`
  if (n === 5) return `<div class="sigGauge" aria-hidden="true"><svg viewBox="0 0 450 450" fill="none">${repeatMark(60, i => `<line x1="225" y1="22" x2="225" y2="${i%5===0?46:34}" stroke="var(--ink)" stroke-width="${i%5===0?2.6:1.2}" opacity="${i%5===0?.65:.3}" transform="rotate(${i*6} 225 225)"/>`)}<circle class="sigArc" cx="225" cy="225" r="176" stroke="var(--accent)" stroke-width="4" pathLength="100" stroke-dasharray="100" stroke-dashoffset="50" transform="rotate(-90 225 225)"/><g class="sigNeedle"><polygon points="225,52 216,74 234,74" fill="var(--accent)"/><line x1="225" y1="74" x2="225" y2="108" stroke="var(--accent)" stroke-width="3.2" stroke-linecap="round"/></g></svg></div>`
  if (n === 8) return `<div class="sigGauge" aria-hidden="true"><svg viewBox="0 0 450 450" fill="none"><circle cx="225" cy="225" r="196" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="6 6" opacity=".45"/><circle cx="225" cy="225" r="158" stroke="var(--accent)" stroke-width="1" opacity=".28"/><path d="M225 18V46 M225 404V432 M18 225H46 M404 225H432" stroke="var(--accent)" stroke-width="2.2" opacity=".55"/><circle class="sigArc" cx="225" cy="225" r="178" stroke="var(--accent)" stroke-width="5" pathLength="100" stroke-dasharray="100" stroke-dashoffset="50" transform="rotate(-90 225 225)"/></svg></div>`
  return `<div class="sigGauge" aria-hidden="true"><svg viewBox="0 0 450 450" fill="none"><clipPath id="sGClip"><circle cx="225" cy="225" r="186"/></clipPath><g clip-path="url(#sGClip)"><circle class="sigSunRise" cx="225" cy="210" r="96" fill="var(--accent)" opacity=".26"/>${repeatMark(5, i => `<path d="M25 ${276+i*22} q40 -12 80 0 t80 0 t80 0 t80 0 t80 0" stroke="var(--accent)" stroke-width="${2.4-i*0.3}" opacity="${.55-i*0.08}"/>`)}</g><circle cx="225" cy="225" r="186" stroke="var(--accent)" stroke-width="1.6" opacity=".45"/><circle class="sigArc" cx="225" cy="225" r="196" stroke="var(--accent)" stroke-width="4" pathLength="100" stroke-dasharray="100" stroke-dashoffset="50" transform="rotate(-90 225 225)"/></svg></div>`
}

function mountAmbient(el, s, print) {
  if (print || reduced() || s.type === 'cover' || s.type === 'index') return
  const cv = document.createElement('canvas'); cv.className = 'ambientFX'; cv.setAttribute('aria-hidden', 'true'); cv.width = 1440; cv.height = 810
  if (el.prepend) el.prepend(cv); else el.append(cv)
  const ctx = cv.getContext('2d'), n = theme
  const pts = Array.from({ length: n === 5 ? 0 : 24 }, (_, k) => ({ x: (k * 173) % 1440, y: (k * 119) % 810, r: 1.2 + (k % 4) * 0.8, vx: (n === 6 ? 0.34 : 0.14) + (k % 3) * 0.1, vy: n === 7 ? -(0.35 + (k % 4) * 0.15) : ((k % 2 ? 1 : -1) * 0.08), p: k * 0.9 }))
  let ph = 0
  function tick() {
    if (!el.isConnected || (stage.contains && !stage.contains(el))) return
    ph += 0.018; ctx.clearRect(0, 0, 1440, 810)
    const col = ['#f5cf84','#c93a20','#081cc4','#c7a6ff','#d9ae58','#ff5424','#ffd97d','#ffcf78','#3b35dc'][n]
    for (const p of pts) {
      p.x = (p.x + p.vx + 1440) % 1440; p.y = (p.y + p.vy + 810) % 810
      ctx.fillStyle = col; ctx.globalAlpha = 0.14 + 0.22 * Math.abs(Math.sin(ph + p.p))
      if (n === 0 || n === 4) { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(ph * 0.4 + p.p); ctx.fillRect(-p.r, -p.r * 0.7, p.r * 2.2, p.r * 1.4); ctx.restore() }
      else if (n === 6) ctx.fillRect(p.x, 660 + (p.y % 80), p.r * 9, 1.5)
      else { ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill() }
    }
    requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}

spark = function bespokeSpark(el) {
  if (!el || reduced()) return
  const b = el.getBoundingClientRect(), cx = b.left + b.width * .5, cy = b.top + b.height * .5
  const pal = [['#f5cf84','#fff2c8'],['#c9381e','#1d2e4c'],['#eefc12','#081cc4'],['#7ef5dc','#d49cff'],['#efc472','#2d8a7e'],['#ff5424','#141619'],['#ffd97d','#45b8f0'],['#ffcf78','#d9260d'],['#231ccb','#c4372d']][theme]
  for (let i = 0; i < 10; i++) {
    const p = document.createElement('i'); p.className = 'sigSpark'
    const ang = i * 36 + (Math.random() * 14 - 7), dist = 26 + (i % 3) * 14
    p.style.cssText = `left:${cx}px;top:${cy}px;width:${theme===2?7:8}px;height:${theme===2?7:2.5}px;border-radius:${theme===1||theme===6?'50%':'1px'};background:${pal[i%2]}`
    document.body.append(p)
    p.animate([{ transform: `rotate(${ang}deg) translateX(4px) scale(1)`, opacity: .95 }, { transform: `rotate(${ang}deg) translateX(${dist}px) scale(.3)`, opacity: 0 }], { duration: 450, easing: 'cubic-bezier(.16,.84,.3,1)' }).onfinish = () => p.remove()
  }
}

function rollMetric(el, rawVal, print) {
  const numNode = $('.value b', el); if (!numNode) return
  const target = parseFloat(rawVal)
  if (print || reduced() || !Number.isFinite(target)) { numNode.textContent = rawVal; return }
  const dec = (String(rawVal).split('.')[1] || '').length, from = Number(numNode.dataset.lastVal ?? 0)
  numNode.dataset.lastVal = target
  const t0 = performance.now()
  function step(now) {
    if (!numNode.isConnected) return
    const k = Math.min(1, (now - t0) / 560), v = from + (target - from) * (1 - Math.pow(1 - k, 3))
    numNode.textContent = dec ? v.toFixed(dec) : String(Math.round(v))
    if (k < 1) requestAnimationFrame(step); else numNode.textContent = rawVal
  }
  requestAnimationFrame(step)
}

function syncGauge(el, s, j) {
  const g = $('.sigGauge', el); if (!g || s.type !== 'metric') return
  const max = Math.max(1, ...s.items.map(r => Math.abs(+r[1]) || 0))
  const span = s.items.every(r => r[2] === '%') ? Math.max(100, max) : max
  const ratio = Math.min(1, Math.abs(+s.items[j][1] || 0) / span)
  $('.sigArc', g)?.style.setProperty('stroke-dashoffset', String(100 - ratio * 100))
  const needle = $('.sigNeedle', g); if (needle) needle.style.transform = `rotate(${-130 + ratio * 260}deg)`
  const sun = $('.sigSunRise', g); if (sun) sun.style.transform = `translateY(${(1 - ratio) * 46}px) scale(${0.86 + ratio * 0.2})`
  all('.sigFanBlade', g).forEach((b, k) => { const sp = 42 + ratio * 92; b.style.transform = `rotate(${-sp/2 + (k/14)*sp}deg)` })
}

// ---------------- 5. WIRE EVERYTHING CLEANLY INTO RENDER & APPLY ----------------
const _origDecorate = typeof decorate === 'function' ? decorate : () => {}
decorate = function bespokeDecorate(el, s, print) {
  _origDecorate(el, s, print)
  const slideIdx = Number(el.dataset.i) || 0

  mountBespokeChrome(el, s, slideIdx, print)
  mountAmbient(el, s, print)

  if (s.type === 'metric') $('.metricBox', el)?.insertAdjacentHTML('afterbegin', buildGauge(theme))
  if ((s.type === 'statement' || s.type === 'quote') && theme !== 7) {
    const tag = BS_SEAL[theme][Math.max(0, Math.min(4, (s.sec || 1) - 1))]
    $('.manifest', el)?.insertAdjacentHTML('beforeend', `<div class="themeSeal" aria-hidden="true"><span class="sealTag">${esc(tag)}</span></div>`)
  }
  if (s.type === 'switch') {
    const m = $('.machine', el)
    if (m) {
      m.insertAdjacentHTML('afterbegin', `<div class="switchBadge"><i></i><span>${esc(BS_SWITCH[theme])}</span></div>`)
      m.insertAdjacentHTML('beforeend', '<div class="switchArtAccent" aria-hidden="true"></div>')
    }
  }

  // Theme-specific interactive tactile buttons & 3D Holo Cards!
  if (!print) {
    if (theme === 1 || theme === 2) all('.pill,.condition>button', el).forEach(b => b.classList.add('peelBtn'))
    if (theme === 3) {
      if (s.type === 'cover') attachMagnetize($('.pill', el))
      all('.machine,.detail,.item', el).forEach(attachHoloTilt)
    }
    if (theme === 7) all('.machine,.item,.detail', el).forEach(attachHoloTilt)
    mountSwissRotary(el, s, print)

    if (s.type === 'end') {
      const ct = $('.coverText', el)
      if (ct) {
        const trig = document.createElement('button')
        trig.className = 'finaleTrigger'; trig.type = 'button'; trig.textContent = BS_FINALE[theme]
        const fire = () => { spark(trig); if (theme === 7) wingTrace(el, 1, 1); else pageTurn(el, slideIdx, 1) }
        if (theme === 6) attachHoldTide(trig, fire)
        else trig.onclick = fire
        ct.append(trig)
      }
    }
  }
}

const _origApply = typeof apply === 'function' ? apply : () => {}
apply = function bespokeApply(el, i, j, print = false) {
  _origApply(el, i, j, print)
  const s = doc.slides[i]
  if (!isExhibit(s) && s.type === 'metric') { rollMetric(el, s.items[j][1], print); syncGauge(el, s, j) }
}

// Upgrade Chapter Cuts for Themes 0–6 with Awwwards-grade Transitions
const _origChapterCut = typeof chapterCut === 'function' ? chapterCut : null
if (_origChapterCut) {
  chapterCut = function bespokeChapterCut(sec, dir, swap) {
    _origChapterCut(sec, dir, swap)
    if (theme === 7 || reduced() || prints) return
    const ease = 'cubic-bezier(.18,.82,.22,1)', d = dir || 1
    const fg = transient(fx, 'bespokeFx')
    if (theme === 2) {
      fg.innerHTML = `<div class="pxGrid">${repeatMark(144, k => `<div class="pxCell" style="opacity:0;background:${k%3?'#eefc12':'#081cc4'}"></div>`)}</div>`
      all('.pxCell', fg).forEach((c, k) => {
        const col = k % 16, row = Math.floor(k / 16)
        if ((col + row) % 3 === 0) c.animate([{ opacity: 0 }, { opacity: .85, offset: .3 }, { opacity: 0 }], { duration: 1200, delay: 80 + col * 24, easing: ease, fill: 'both' })
      })
    } else if (theme === 6) {
      fg.innerHTML = `<svg viewBox="0 0 1440 810" preserveAspectRatio="xMidYMid slice">${repeatMark(8, k =>
        `<polygon class="apCut" style="transform-origin:720px 405px" points="720,405 1620,120 1620,860" fill="#101824" opacity=".55" stroke="#ffd57a" stroke-width="1.4" transform="rotate(${k*45} 720 405)"/>`)}</svg>`
      all('.apCut', fg).forEach(b => b.animate([{ transform: 'rotate(38deg) translateX(520px)', opacity: 0 }, { transform: 'rotate(0deg)', opacity: .75, offset: .28 }, { transform: 'rotate(38deg) translateX(520px)', opacity: 0 }], { duration: 1680, easing: ease, fill: 'both' }))
    } else if (theme === 3) {
      fg.innerHTML = `<div style="position:absolute;inset:0;background:linear-gradient(115deg,transparent 36%,#7cb8ff55 44%,#7ef5dc88 47%,#ffffffdd 49%,#ffd07a88 51%,#ea85ff55 55%,transparent 63%);mix-blend-mode:screen"></div>`
      fg.animate([{ transform: `translateX(${-90*d}%)`, opacity: 0 }, { opacity: .9, offset: .3 }, { transform: `translateX(${95*d}%)`, opacity: 0 }], { duration: 1580, delay: 110, easing: ease, fill: 'both' })
    } else if (theme === 5) {
      fg.innerHTML = `<div style="position:absolute;left:0;right:0;top:50%;height:2px;background:#ff5424;box-shadow:0 0 22px #ff5424"></div>`
      fg.animate([{ transform: 'scaleX(0)', opacity: 1 }, { transform: 'scaleX(1)', opacity: .95, offset: .3 }, { opacity: 0 }], { duration: 1450, easing: ease, fill: 'both' })
    } else if (theme === 8) {
      // 8 蓝手电: 9x5 Cobalt Isometric Cubes Flip Wave + Flashlight Exposure Beam!
      fg.innerHTML = `<div style="position:absolute;inset:0;display:grid;grid-template-columns:repeat(9,1fr);grid-template-rows:repeat(5,1fr);gap:2px;perspective:1100px">${repeatMark(45, k =>
        `<div class="bCube" style="background:${k%2?'#231ccb':'#18139e'};border:1px solid rgba(197,196,241,.28)"></div>`)}</div>`
      all('.bCube', fg).forEach((c, k) => {
        const col = k % 9, row = Math.floor(k / 9)
        c.animate([
          { transform: `rotateY(${-95*d}deg) scale(.6)`, opacity: 0 },
          { transform: 'rotateY(0deg) scale(1)', opacity: .88, offset: .26 },
          { transform: 'rotateY(0deg) scale(1)', opacity: .88, offset: .72 },
          { transform: `rotateY(${95*d}deg) scale(.6)`, opacity: 0 }
        ], { duration: 1560, delay: (col + row) * 28, easing: ease, fill: 'both' })
      })
    }
  }
}
