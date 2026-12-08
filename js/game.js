// เกมเก็บเหรียญ: แก้ค่าตรงนี้เพื่อปรับความยาก
(function () {
  var TIME = 20;        // เวลาเล่น (วินาที)
  var COIN = 1;         // คะแนนต่อเหรียญ
  var BUG = -2;         // โดนบั๊กแล้วเสียกี่คะแนน
  var BUG_CHANCE = .28; // โอกาสที่ของตกลงมาเป็นบั๊ก

  var box = document.querySelector(".game");
  var canvas = box.querySelector("canvas"), ctx = canvas.getContext("2d");
  var scoreEl = box.querySelector("[data-score]"), timeEl = box.querySelector("[data-time]");
  var cover = box.querySelector(".game-over"), msg = cover.querySelector("p"), btn = cover.querySelector("button");
  var W = 800, H = 600, playing = false, left, score, x, items, wait, last, pop = [], keys = {};
  canvas.width = W; canvas.height = H;

  function begin() {
    if (playing) return;
    playing = true; left = TIME; score = 0; x = W / 2; items = []; pop = []; wait = 0; keys = {};
    last = performance.now();
    box.classList.add("on"); cover.hidden = true; canvas.focus({ preventScroll: true }); box.scrollIntoView({ block: "nearest" });
    requestAnimationFrame(loop);
  }
  function end() {
    playing = false; box.classList.remove("on");
    var best = score;
    try { best = Math.max(score, +localStorage.getItem("dbt-best") || 0); localStorage.setItem("dbt-best", best); } catch (e) {}
    msg.textContent = "ได้ " + score + " คะแนน! สถิติของคุณคือ " + best;
    btn.textContent = "เล่นอีกครั้ง";
    cover.hidden = false; btn.focus({ preventScroll: true });
  }
  function loop(now) {
    var dt = Math.min((now - last) / 1000, .05); last = now;
    left -= dt;
    var dir = (keys.ArrowRight ? 1 : 0) - (keys.ArrowLeft ? 1 : 0);
    x = Math.max(60, Math.min(W - 60, x + dir * 720 * dt));
    wait -= dt;
    if (wait <= 0) {
      items.push({ x: 40 + Math.random() * (W - 80), y: -30, v: 250 + (TIME - left) * 11 + Math.random() * 90, bug: Math.random() < BUG_CHANCE });
      wait = .42;
    }
    items = items.filter(function (it) {
      it.y += it.v * dt;
      if (it.y > H - 92 && it.y < H - 30 && Math.abs(it.x - x) < 82) {
        var got = it.bug ? BUG : COIN;
        score = Math.max(0, score + got);
        pop.push({ x: it.x, y: H - 110, t: .6, s: (got > 0 ? "+" : "") + got, c: it.bug ? "#ff8078" : "#ffd02e" });
        return false;
      }
      return it.y < H + 40;
    });
    pop = pop.filter(function (p) { p.t -= dt; p.y -= 70 * dt; return p.t > 0; });
    scoreEl.textContent = score; timeEl.textContent = Math.max(0, Math.ceil(left));
    draw();
    if (left > 0) requestAnimationFrame(loop); else end();
  }
  function draw() {
    ctx.fillStyle = "#07182b"; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#123252";
    for (var gx = 40; gx < W; gx += 80) for (var gy = 40; gy < H; gy += 80) ctx.fillRect(gx, gy, 4, 4);
    items.forEach(function (it) { it.bug ? bug(it.x, it.y) : coin(it.x, it.y); });
    // ตะกร้า
    ctx.fillStyle = "#0090ff"; ctx.fillRect(x - 60, H - 64, 120, 40);
    ctx.fillStyle = "#fff"; ctx.fillRect(x - 70, H - 76, 140, 14);
    ctx.textAlign = "center"; ctx.font = "700 28px Kanit, sans-serif"; ctx.fillText("DBT", x, H - 34);
    pop.forEach(function (p) { ctx.fillStyle = p.c; ctx.font = "700 40px Kanit, sans-serif"; ctx.fillText(p.s, p.x, p.y); });
  }
  function coin(a, b) {
    ctx.fillStyle = "#ffd02e"; ctx.beginPath(); ctx.arc(a, b, 24, 0, 7); ctx.fill();
    ctx.fillStyle = "#b98200"; ctx.fillRect(a - 4, b - 12, 8, 24);
  }
  function bug(a, b) {
    ctx.strokeStyle = ctx.fillStyle = "#ff5a50"; ctx.lineWidth = 5;
    [-12, 0, 12].forEach(function (d) { ctx.beginPath(); ctx.moveTo(a - 32, b + d); ctx.lineTo(a + 32, b + d); ctx.stroke(); });
    ctx.beginPath(); ctx.ellipse(a, b, 19, 25, 0, 0, 7); ctx.fill();
    ctx.fillStyle = "#07182b"; ctx.fillRect(a - 10, b - 14, 6, 6); ctx.fillRect(a + 4, b - 14, 6, 6);
  }

  btn.addEventListener("click", begin);
  function follow(e) {
    if (!playing) return;
    var r = canvas.getBoundingClientRect();
    x = Math.max(60, Math.min(W - 60, (e.clientX - r.left) / r.width * W));
  }
  canvas.addEventListener("pointermove", follow);
  canvas.addEventListener("pointerdown", follow);
  canvas.addEventListener("keydown", function (e) {
    if (playing && (e.key === "ArrowLeft" || e.key === "ArrowRight")) { e.preventDefault(); keys[e.key] = true; }
  });
  addEventListener("keyup", function (e) { keys[e.key] = false; });
  addEventListener("blur", function () { keys = {}; });

  // ภาพนิ่งก่อนเริ่มเกม
  x = W / 2; items = [{ x: 150, y: 130 }, { x: 640, y: 210 }, { x: 290, y: 360 }, { x: 520, y: 90, bug: true }];
  draw();
  if (document.fonts) document.fonts.ready.then(function () { if (!playing) draw(); });
})();
