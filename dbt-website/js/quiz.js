// ควิซหาสายที่ใช่: แก้คำถามและคำตอบได้ตรงนี้
// คำตอบเรียงตามลำดับ: เว็บไซต์, เกม, โมเดล 3D, การตลาด, กราฟิก
(function () {
  var QUESTIONS = [
    ["วันหยุดว่างๆ อยากทำอะไรที่สุด", ["จัดระเบียบไฟล์หรือห้องให้หาของง่าย", "คิดกติกาเกมเล่นกับเพื่อน", "ต่อโมเดลหรือตัวต่อ", "ตามดูว่าตอนนี้คนกำลังฮิตอะไร", "แต่งรูปหรือวาดรูป"]],
    ["เจอแอปใหม่ คุณสนใจอะไรก่อน", ["กดตรงไหนแล้วไปไหนต่อ", "มีอะไรสนุกให้เล่นบ้าง", "ตัวละครและฉากมีมิติแค่ไหน", "ทำไมคนถึงโหลดกันเยอะ", "สีและตัวหนังสือสวยไหม"]],
    ["ห้องเรียนจัดงานขายของ คุณขอทำหน้าที่", ["ทำหน้าเว็บรับออเดอร์", "คิดมินิเกมชิงรางวัล", "ออกแบบและสร้างหน้าร้าน", "คิดโปรและชวนคนมาซื้อ", "ทำป้ายและโลโก้ร้าน"]],
    ["งานแบบไหนทำแล้วลืมเวลา", ["แก้ทีละจุดจนมันใช้งานได้", "ลองเล่นซ้ำๆ จนสนุกพอดี", "ปั้นรายละเอียดจากทุกมุม", "คุยกับคนแล้วเข้าใจว่าเขาอยากได้อะไร", "ขยับองค์ประกอบจนลงตัว"]],
    ["อยากให้คนพูดถึงงานของคุณว่า", ["ใช้ง่ายมาก", "ขอเล่นอีกรอบ", "เหมือนจับต้องได้เลย", "เห็นแล้วอยากซื้อ", "สวยจนต้องหยุดดู"]]
  ];
  var RESULTS = [
    ["web", "สายเว็บไซต์", "คุณชอบทำให้ของซับซ้อนกลายเป็นเรื่องง่าย ลองแต่งเว็บจิ๋วของตัวเองดู"],
    ["game", "สายเกม", "คุณเข้าใจว่าอะไรทำให้คนสนุก ลองเล่นเกมเก็บเหรียญแล้วคิดดูว่าจะปรับกติกายังไง"],
    ["model", "สายโมเดล 3D", "คุณมองของเป็นรูปทรงและมีมิติ ลองหมุนโมเดลดูให้ครบทุกมุม"],
    ["marketing", "สายการตลาดดิจิทัล", "คุณอ่านคนเก่งและรู้ว่าควรพูดอะไรกับใคร ลองจับคู่โฆษณาให้ตรงกลุ่ม"],
    ["graphic", "สายกราฟิก", "คุณสังเกตสีและการจัดวางก่อนคนอื่น ลองให้ AI วาดรูปจากสิ่งที่คุณเลือก"]
  ];
  var box = document.querySelector(".quiz"), answers = [];

  function add(tag, text, cls, parent) {
    var el = document.createElement(tag);
    if (text) el.textContent = text;
    if (cls) el.className = cls;
    (parent || box).appendChild(el);
    return el;
  }
  function button(text, cls, fn, parent) {
    var b = add("button", text, cls, parent); b.type = "button"; b.addEventListener("click", fn); return b;
  }
  function heading(text, focus) {
    var h = add("h2", text); h.tabIndex = -1;
    if (!focus) return;
    h.focus({ preventScroll: true });
    if (box.getBoundingClientRect().top < 73) box.scrollIntoView(); // 73 = ความสูงแถบเมนู กันหัวข้อโดนบังบนจอเล็ก
  }
  function show(focus) {
    var n = answers.length;
    box.textContent = "";
    if (n === QUESTIONS.length) return result();
    add("span", "ข้อ " + (n + 1) + " จาก " + QUESTIONS.length, "label");
    var bar = add("progress"); bar.max = QUESTIONS.length; bar.value = n + 1; bar.setAttribute("aria-label", "ความคืบหน้า");
    heading(QUESTIONS[n][0], focus);
    var list = add("div", "", "answers");
    QUESTIONS[n][1].forEach(function (text, i) {
      button(text, "chip", function () { answers.push(i); show(true); }, list);
    });
    if (n) button("ย้อนกลับ", "btn", function () { answers.pop(); show(true); });
  }
  function result() {
    // นับคะแนน ถ้าเท่ากันให้ยึดคำตอบที่เลือกล่าสุด
    var count = [0, 0, 0, 0, 0], win = answers[0];
    answers.forEach(function (a) { count[a]++; if (count[a] >= count[win]) win = a; });
    var r = RESULTS[win];
    add("span", "คุณน่าจะเหมาะกับ", "label");
    heading(r[1], true);
    add("p", r[2], "lead");
    add("p", "ควิซนี้ทำไว้เล่นสนุกๆ ที่ DBT คุณได้ลองครบทั้ง 5 ด้าน", "note");
    var row = add("div", "", "actions");
    var go = add("a", "ไปลองเล่น", "btn main", row); go.href = "about.html#" + r[0];
    button("ทำใหม่", "btn", function () { answers = []; show(true); }, row);
    shareCard(win, r[1]);
    if (document.documentElement.classList.contains("move")) confetti();
  }
  // รูปไว้ลงสตอรี่ (วาดใน card.js)
  function shareCard(n, name) {
    var part = add("div", "", "share"); part.hidden = true;
    var img = add("img", "", "", part); img.width = 1080; img.height = 1920; img.alt = "การ์ดผลควิซ ฉันคือ" + name + " พร้อมตัวละครพิกเซล";
    var side = add("div", "", "", part);
    add("h3", "เอาไปลงสตอรี่", "", side);
    add("p", "ถ้ากดบันทึกไม่ได้ ให้แตะรูปค้างไว้แล้วเลือกบันทึก", "note", side);
    var row = add("div", "", "actions", side), save = add("a", "บันทึกรูป", "btn main", row);
    window.quizCard(n, name, function (blob) {
      if (!blob) return;
      var file = new File([blob], "dbt-quiz.png", { type: "image/png" });
      img.src = save.href = URL.createObjectURL(blob); save.download = file.name;
      // ปุ่มแชร์มีเฉพาะเครื่องที่รองรับ และใช้ได้เมื่อเว็บอยู่ออนไลน์
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        button("แชร์", "btn", function () { navigator.share({ files: [file] }).catch(function () {}); }, row);
      }
      part.hidden = false;
    });
  }
  // พลุกระดาษตอนรู้ผล
  function confetti() {
    var party = add("div", "", "confetti", document.body);
    for (var i = 0; i < 50; i++) {
      add("i", "", "", party).style.cssText = "left:" + Math.random() * 100 + "%;animation-delay:" + Math.random() * .8 + "s;background:" + ["#0090ff", "#ffd02e", "#ff5a50", "#0b1420"][i % 4];
    }
    setTimeout(function () { party.remove(); }, 3400);
  }
  show(false);
})();
