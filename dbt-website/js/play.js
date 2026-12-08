// ปุ่มตัวเลือก + ของลองเล่น 3 ชิ้น: เว็บจิ๋ว, โฆษณา, สร้างรูปด้วย AI
(function () {
  // กลุ่มปุ่มที่เลือกได้ทีละ 1 ปุ่ม
  document.querySelectorAll(".chips").forEach(function (group) {
    group.addEventListener("click", function (e) {
      var chip = e.target.closest(".chip");
      if (!chip) return;
      group.querySelectorAll(".chip").forEach(function (c) { c.setAttribute("aria-pressed", c === chip); });
      group.dispatchEvent(new CustomEvent("pick", { detail: chip.value }));
    });
  });
  function value(box, name) { return box.querySelector('[data-pick="' + name + '"] [aria-pressed=true]').value; }
  function watch(box, fn) {
    box.querySelectorAll(".chips").forEach(function (g) { g.addEventListener("pick", fn); });
    box.querySelectorAll("input").forEach(function (i) { i.addEventListener("input", fn); });
    fn();
  }

  // ---------- 1. เว็บจิ๋ว ----------
  var web = document.getElementById("web");
  watch(web, function () {
    var text = web.querySelector("input").value || "ร้านของฉัน", color = value(web, "bg"), align = value(web, "align");
    var mini = web.querySelector(".mini"), ink = color === "#0b1420" ? "#ffffff" : "#0b1420";
    mini.style.setProperty("--c", color); mini.style.setProperty("--t", ink);
    mini.classList.toggle("center", align === "center");
    mini.querySelector("b").textContent = text;
    web.querySelector(".code").textContent = "<h1>" + text + "</h1>\n\nbody {\n  background: " + color + ";\n  color: " + ink + ";\n  text-align: " + align + ";\n}";
  });

  // ---------- 2. โฆษณา (ร้านชาสมมติ) ----------
  var CUP = function (x, y, s) {
    return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')"><path d="M0 0h60l-8 84H8z" fill="#b5713c"/><path d="M0 0h60l-2 20H2z" fill="#fff3df"/><path d="M-5-8h70v10H-5z" fill="#0b1420"/><path d="M34-40h8v34h-8z" fill="#0090ff"/><g fill="#3d2110"><circle cx="18" cy="72" r="6"/><circle cx="32" cy="74" r="6"/><circle cx="43" cy="68" r="6"/></g></g>';
  };
  var PICTURES = {
    friends: CUP(28, 88, .9) + CUP(100, 78, 1) + CUP(178, 78, 1) + CUP(254, 88, .9),
    desk: '<path d="M0 170h350v50H0z" fill="#8a5a33"/><path d="M50 70h150v94H50z" fill="#0b1420"/><path d="M60 80h130v74H60z" fill="#8fcfff"/><path d="M34 162h182v10H34z" fill="#5a6878"/>' + CUP(250, 86, 1),
    fresh: '<circle cx="175" cy="112" r="90" fill="#cdeccb"/><g fill="#2f9e4f"><path d="M92 150q-50-50 4-92 44 50-4 92"/><path d="M262 150q50-50-4-92-44 50 4 92"/></g>' + CUP(143, 76, 1.05)
  };
  var COPY = { share: "มากัน 4 คน จ่ายแค่ 3 แก้ว", office: "สั่งก่อนเที่ยง ส่งถึงโต๊ะทำงาน", sugar: "เลือกความหวานได้ตั้งแต่ 0%" };
  var MATCH = {
    student: { picture: "friends", copy: "share", why: "นักเรียนมักมากันเป็นกลุ่มและมองหาราคาที่คุ้ม" },
    worker: { picture: "desk", copy: "office", why: "คนทำงานมีเวลาพักน้อย ความสะดวกจึงสำคัญ" },
    health: { picture: "fresh", copy: "sugar", why: "คนดูแลสุขภาพอยากรู้ว่าปรับความหวานได้ไหม" }
  };
  var ad = document.getElementById("marketing");
  watch(ad, function () {
    var pic = value(ad, "picture"), copy = value(ad, "copy"), m = MATCH[value(ad, "who")];
    ad.querySelector(".ad-card svg").innerHTML = PICTURES[pic];
    ad.querySelector(".ad-card p").textContent = COPY[copy];
    var okPic = pic === m.picture, okCopy = copy === m.copy;
    ad.querySelector(".feedback b").textContent = okPic && okCopy ? "เข้ากันทั้งภาพและคำ!" :
      okPic ? "ภาพใช่แล้ว ลองเปลี่ยนคำโฆษณา" : okCopy ? "คำใช่แล้ว ลองเปลี่ยนภาพ" : "ยังไม่ตรงกลุ่ม ลองเปลี่ยนดู";
    ad.querySelector(".feedback span").textContent = m.why;
  });

  // ---------- 3. สร้างรูปด้วย AI (บริการ Pollinations.ai) ----------
  // เลือกจากปุ่มเท่านั้น ผู้ชมพิมพ์เองไม่ได้ จะได้ไม่มีรูปไม่เหมาะสม
  // อยากเพิ่มตัวเลือก: เพิ่มปุ่มใน about.html แล้วใส่คำภาษาอังกฤษของปุ่มนั้นตรงนี้
  var WORDS = {
    robot: "a cute friendly robot", cat: "a cute cat", astronaut: "a cheerful astronaut",
    lab: "in a computer classroom", city: "in a neon city at night", space: "floating in colorful outer space",
    cartoon: "bright cartoon illustration", pixel: "pixel art", "3d": "3D render, soft lighting"
  };
  var art = document.getElementById("graphic");
  var btn = art.querySelector("[data-make]"), img = art.querySelector(".ai img"), status = art.querySelector(".ai-status");
  btn.addEventListener("click", function () {
    var picks = ["who", "place", "style"].map(function (n) { return value(art, n); });
    var label = Array.prototype.map.call(art.querySelectorAll("[aria-pressed=true]"), function (c) { return c.textContent; }).join(", ");
    var prompt = picks.map(function (p) { return WORDS[p]; }).join(", ");
    var next = new Image(), timer;
    function done(message) {
      clearTimeout(timer);
      next.onload = next.onerror = null;
      btn.disabled = false;
      btn.textContent = "สร้างรูปใหม่";
      status.textContent = message;
      status.hidden = !message;
    }
    btn.disabled = true;
    btn.textContent = "กำลังสร้าง...";
    img.hidden = true;
    status.hidden = false;
    status.textContent = "AI กำลังวาด รอสักครู่...";
    next.onload = function () { img.src = next.src; img.alt = "รูปที่ AI สร้าง: " + label; img.hidden = false; done(""); };
    next.onerror = function () { done("สร้างรูปไม่สำเร็จ บริการฟรีให้ 1 รูปทุก 45 วินาที รอสักครู่แล้วลองใหม่ หรือเช็กอินเทอร์เน็ต"); };
    timer = setTimeout(next.onerror, 60000);
    next.src = "https://image.pollinations.ai/prompt/" + encodeURIComponent(prompt) +
      "?width=768&height=768&safe=true&seed=" + Math.floor(Math.random() * 1e6);
  });
})();
