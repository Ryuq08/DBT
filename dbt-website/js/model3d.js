// โมเดล 3D แบบบล็อก วาดด้วย WebGL โดยไม่ใช้ไลบรารี
// ยกเว้นโมเดล "มนุษย์" ที่มาจากไฟล์ man-model.js
// อยากแก้รูปร่าง: แก้ตัวอักษรใน MODELS ได้เลย 1 ตัวอักษร = 1 บล็อก
// M = สีฟ้า, K = ดำ, W = ขาว, Y = เหลือง, G = เทา, R = แดง, จุด = ว่าง
// ตัวเลขใน depth คือบล็อกเริ่มและจบที่ความลึกเท่าไร (หลัง, หน้า)
(function () {
  var MODELS = {
    pad: {
      rows: [
        "..MMM.....MMM..",
        ".MMMMMMMMMMMMM.",
        "MMMKMMMMMMMYMMM",
        "MMKKKMMGMMRMWMM",
        "MMMKMMMMMMMYMMM",
        "MMMMMMMMMMMMMMM",
        "MMMMM.....MMMMM",
        "MMMM.......MMMM",
        ".MM.........MM."
      ],
      depth: { M: [-1.5, 1.5], K: [-1, 2], Y: [-1, 2.2], R: [-1, 2.2], W: [-1, 2.2], G: [-1, 1.9] }
    },
    dbt: {
      rows: [
        "MMMM..MMMM..MMMMM",
        "M...M.M...M...M..",
        "M...M.M...M...M..",
        "M...M.MMMM....M..",
        "M...M.M...M...M..",
        "M...M.M...M...M..",
        "MMMM..MMMM....M.."
      ],
      depth: { M: [-1.5, 1.5] }
    }
  };
  var COLORS = { M: [0, .565, 1], K: [.06, .09, .14], W: [1, 1, 1], Y: [1, .8, .15], G: [.58, .66, .73], R: [1, .3, .28] };

  // ด้านทั้ง 6 ของกล่อง: ทิศทาง และมุมทั้งสี่
  var FACES = [
    [[0, 0, 1], [0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]],
    [[0, 0, -1], [1, 0, 0], [0, 0, 0], [0, 1, 0], [1, 1, 0]],
    [[1, 0, 0], [1, 0, 1], [1, 0, 0], [1, 1, 0], [1, 1, 1]],
    [[-1, 0, 0], [0, 0, 0], [0, 0, 1], [0, 1, 1], [0, 1, 0]],
    [[0, 1, 0], [0, 1, 1], [1, 1, 1], [1, 1, 0], [0, 1, 0]],
    [[0, -1, 0], [0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]]
  ];
  var UV = [[0, 0], [1, 0], [1, 1], [0, 1]];

  function build(model) {
    var out = [], h = model.rows.length, w = model.rows[0].length;
    model.rows.forEach(function (row, r) {
      row.split("").forEach(function (ch, c) {
        if (ch === ".") return;
        var d = model.depth[ch], col = COLORS[ch];
        FACES.forEach(function (f) {
          [1, 2, 3, 1, 3, 4].forEach(function (i) {
            var p = f[i], uv = UV[i - 1];
            out.push(c + p[0] - w / 2, h - r - 1 + p[1] - h / 2, p[2] ? d[1] : d[0],
              f[0][0], f[0][1], f[0][2], col[0], col[1], col[2], uv[0], uv[1]);
          });
        });
      });
    });
    return { data: new Float32Array(out), w: w, h: h };
  }

  // โมเดล "มนุษย์": แกะข้อมูลจากไฟล์ man-model.js
  var man;
  function buildMan() {
    if (man) return man;
    function bytes(s) { return Uint8Array.from(atob(s), function (c) { return c.charCodeAt(0); }); }
    var v = new DataView(bytes(window.MAN_MODEL.v).buffer), index = new Uint32Array(bytes(window.MAN_MODEL.i).buffer);
    var out = new Float32Array(index.length * 11);
    for (var k = 0; k < index.length; k++) {
      var at = index[k] * 14;
      out.set([v.getInt16(at, true) / 3000, v.getInt16(at + 2, true) / 3000, v.getInt16(at + 4, true) / 3000,
        v.getInt8(at + 6) / 120, v.getInt8(at + 7) / 120, v.getInt8(at + 8) / 120,
        1, 1, 1, v.getUint16(at + 10, true) / 65535, v.getUint16(at + 12, true) / 65535], k * 11);
    }
    return (man = { data: out, w: 10, h: 15, textured: true });
  }

  var VS = "attribute vec3 p,n,c;attribute vec2 u;uniform vec2 r,s;varying vec3 vc;varying vec2 vu;varying float l;" +
    "vec3 t(vec3 v){float a=cos(r.x),b=sin(r.x),e=cos(r.y),f=sin(r.y);v=vec3(a*v.x+b*v.z,v.y,a*v.z-b*v.x);return vec3(v.x,e*v.y-f*v.z,f*v.y+e*v.z);}" +
    "void main(){vec3 q=t(p),m=t(n);l=.76+.34*max(0.,dot(m,normalize(vec3(-.4,.7,.75))));vc=c;vu=u;" +
    "gl_Position=vec4(q.xy*s*4.,-q.z*.05,4.-q.z*.07);}";
  var FS = "precision mediump float;varying vec3 vc;varying vec2 vu;varying float l;uniform sampler2D img;uniform float x;" +
    "void main(){if(x>.5){gl_FragColor=vec4(texture2D(img,vu).rgb*(l+.08),1.);return;}" +
    "vec2 e=min(vu,1.-vu);float k=mix(.82,1.,smoothstep(.0,.07,min(e.x,e.y)));gl_FragColor=vec4(vc*l*k,1.);}";

  function start(canvas) {
    var gl = canvas.getContext("webgl", { antialias: true, alpha: true });
    if (!gl) {
      var msg = document.createElement("p");
      msg.textContent = "เครื่องนี้แสดงโมเดล 3D ไม่ได้ ลองเปิดด้วยเบราว์เซอร์อื่นนะ";
      canvas.replaceWith(msg);
      return null;
    }
    var prog = gl.createProgram();
    [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]].forEach(function (x) {
      var sh = gl.createShader(x[0]);
      gl.shaderSource(sh, x[1]); gl.compileShader(sh); gl.attachShader(prog, sh);
    });
    gl.linkProgram(prog); gl.useProgram(prog); gl.enable(gl.DEPTH_TEST);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    [["p", 3, 0], ["n", 3, 12], ["c", 3, 24], ["u", 2, 36]].forEach(function (a) {
      var at = gl.getAttribLocation(prog, a[0]);
      gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, a[1], gl.FLOAT, false, 44, a[2]);
    });
    var uR = gl.getUniformLocation(prog, "r"), uS = gl.getUniformLocation(prog, "s"), uX = gl.getUniformLocation(prog, "x");

    // โหลดลายพื้นผิวของโมเดลมนุษย์ (ฝังอยู่ในไฟล์ จึงใช้ได้แม้เปิดจากเครื่องโดยตรง)
    var skinReady = false;
    if (window.MAN_MODEL) {
      var skin = new Image();
      skin.onload = function () {
        gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, skin);
        gl.generateMipmap(gl.TEXTURE_2D);
        skinReady = true;
        ask();
      };
      skin.src = window.MAN_MODEL.tex;
    }

    var name = canvas.dataset.model, mesh;
    var yaw = -.5, pitch = .22, touched = false, drag = null, visible = true, queued = false, clock = 0, last = 0;
    function calm() { return !document.documentElement.classList.contains("move"); }

    function ask() { if (!queued) { queued = true; requestAnimationFrame(draw); } }
    function load() {
      mesh = name === "man" ? buildMan() : build(MODELS[name]);
      gl.bufferData(gl.ARRAY_BUFFER, mesh.data, gl.STATIC_DRAW);
      ask();
    }
    function draw(now) {
      queued = false;
      var ratio = Math.min(devicePixelRatio || 1, 2);
      var w = Math.round(canvas.clientWidth * ratio), h = Math.round(canvas.clientHeight * ratio);
      if (!w || !h) return;
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      // แกว่งซ้ายขวาเองจนกว่าผู้ชมจะจับหมุน
      if (!touched && !calm()) { clock += Math.min(now - last, 50); last = now; yaw = -.5 * Math.cos(clock / 1400); }
      var k = Math.min(w / (mesh.w + 3), h / (mesh.h + 3)) * 1.75;
      gl.viewport(0, 0, w, h);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform2f(uR, yaw, pitch); gl.uniform2f(uS, k / w, k / h);
      if (mesh.textured && !skinReady) return; // รอลายพื้นผิวโหลดก่อน
      gl.uniform1f(uX, mesh.textured ? 1 : 0);
      gl.drawArrays(gl.TRIANGLES, 0, mesh.data.length / 11);
      if (!touched && !calm() && visible) ask();
    }
    function turn(dx, dy) {
      touched = true; yaw += dx; pitch = Math.max(-1.2, Math.min(1.2, pitch + dy)); ask();
    }
    canvas.addEventListener("pointerdown", function (e) { drag = [e.clientX, e.clientY]; canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener("pointermove", function (e) {
      if (!drag) return;
      turn((e.clientX - drag[0]) * .01, (e.clientY - drag[1]) * .01);
      drag = [e.clientX, e.clientY];
    });
    ["pointerup", "pointercancel"].forEach(function (t) { canvas.addEventListener(t, function () { drag = null; }); });
    canvas.addEventListener("keydown", function (e) {
      var m = { ArrowLeft: [-.2, 0], ArrowRight: [.2, 0], ArrowUp: [0, -.2], ArrowDown: [0, .2] }[e.key];
      if (m) { e.preventDefault(); turn(m[0], m[1]); }
    });
    addEventListener("resize", ask);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (x) { visible = x[0].isIntersecting; if (visible) ask(); }).observe(canvas);
    }
    load();
    return { model: function (m) { name = m; load(); } };
  }

  document.querySelectorAll("canvas[data-model]").forEach(function (canvas) {
    var view = start(canvas), box = canvas.closest(".play");
    if (!view || !box) return;
    box.querySelectorAll("[data-pick]").forEach(function (group) {
      group.addEventListener("pick", function (e) { view[group.dataset.pick](e.detail); });
    });
  });
})();
