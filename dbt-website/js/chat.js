// แชตบอตมุมขวาล่าง: ตอบจากรายการข้างล่างเท่านั้น ไม่ใช่ AI และไม่ส่งข้อความไปไหน
// เช็กจากบนลงล่าง เจอคำตรงอันแรกใช้อันนั้น จึงเรียงเรื่องเฉพาะไว้บน เรื่องกว้างไว้ล่าง
// เพิ่มคำตอบ: เพิ่ม 1 บรรทัด [คำที่ใช้จับ คั่นด้วยเว้นวรรค, คำตอบ, ชื่อลิงก์, ลิงก์]
// ถ้าข้อมูลรับสมัครเปลี่ยน ให้แก้ "ถามตรงๆ" ใน apply.html ด้วย
(function () {
  var FACEBOOK = "https://www.facebook.com/computerbtad/";
  var ANSWERS = [
    ["สมัครวันไหน สมัครเรียนวันไหน สมัครได้ถึง สมัครถึง สมัครเมื่อ เปิดรับ ปิดรับ หมดเขต", "ตอนนี้เว็บวิทยาลัยมีใบสมัครออนไลน์ปี 2570 ส่วนวันปิดรับ โทรถามฝ่ายรับสมัครได้เลย", "โทร 0-2332-0252", "tel:+6623320252"],
    ["ทุนการศึกษา ขอทุน มีทุน กยศ กู้", "เรื่องทุนและ กยศ. เรายังไม่มีข้อมูลที่ยืนยันได้ โทรถามฝ่ายรับสมัครชัวร์กว่า", "โทร 0-2332-0252", "tel:+6623320252"],
    ["โน้ตบุ๊ โน๊ตบุ๊ notebook ซื้อคอม มีคอม ใช้คอม สเปก สเปค ipad ไอแพด", "อย่าเพิ่งรีบซื้อเครื่องใหม่ ถามเพจสาขาก่อนว่าจำเป็นไหมและควรใช้สเปกเท่าไร", "เพจสาขา DBT", FACEBOOK],
    ["วาด ศิลปะ", "วาดรูปไม่เก่งก็สมัครได้ เพราะเงื่อนไขไม่ได้กำหนดไว้ และกราฟิกเป็นแค่ 1 ใน 5 ด้าน", "ลองด้านกราฟิก", "about.html#graphic"],
    ["โค้ด โค๊ด เขียนโปรแกรม พื้นฐาน", "สมัครได้ เงื่อนไขรับสมัครดูแค่วุฒิที่จบ ไม่ได้กำหนดว่าต้องเขียนโค้ดเป็นมาก่อน", "ลองแต่งเว็บจิ๋ว", "about.html#web"],
    ["เรียนต่อ ต่อปริญญา ปริญญา มหาลัย มหาวิทยาลัย ป.ตรี", "ต่อ ปวส. หรือปริญญาตรีได้ แต่ละมหาวิทยาลัยรับวุฒิและเทียบโอนไม่เหมือนกัน ควรเช็กก่อนสมัคร", "ดูเส้นทางเรียนต่อ", "career.html"],
    ["ควิซ เหมาะ สายไหน ไม่รู้ว่าชอบ เลือกไม่ถูก", "ลองทำควิซ 5 ข้อ แล้วดูว่าเหมาะกับสายไหน ได้การ์ดไปลงสตอรี่ด้วย", "ทำควิซ", "quiz.html"],
    ["อาชีพ ทำงาน จบแล้ว จบไป จบมา เงินเดือน ตกงาน", "ไปได้หลายทาง เช่น ดูแลเว็บไซต์ ผู้ช่วยพัฒนาเกม ทำคอนเทนต์ หรือกราฟิก รายได้ขึ้นอยู่กับผลงาน ทักษะ และบริษัท", "ดูอาชีพทั้งหมด", "career.html"],
    ["ค่าเทอม ค่าสมัคร ค่าเรียน ค่าใช้จ่าย ราคา ผ่อน จ่าย กี่บาท เท่าไหร่ เท่าไร แพง", "ยอดค่าเทอมต้องถามฝ่ายรับสมัคร วิทยาลัยแจ้งว่าจ่ายเต็มจำนวนหรือผ่อนขั้นต่ำ 2,000 บาทก็ได้", "โทร 0-2332-0252", "tel:+6623320252"],
    ["ม.3 ม3 ม.6 ม6 ปวช ปวส กศน วุฒิ เกรด คุณสมบัติ สาขาอื่น สายศิลป์ สายวิทย์", "ปวช. รับคนที่จบ ม.3 หรือ กศน. ม.ต้น ส่วน ปวส. รับ ม.6, ปวช. ทุกสาขา หรือ กศน. ม.ปลาย หน้าระเบียบการของวิทยาลัยไม่ได้ระบุเกรดขั้นต่ำ", "ใครสมัครได้บ้าง", "apply.html"],
    ["วันไหน กี่โมง กี่วัน เวลาเรียน ภาคบ่าย ภาคปกติ เสาร์ อาทิตย์", "ใบสมัครปี 2570 มีภาคปกติ (จันทร์ถึงศุกร์) กับภาคบ่าย เวลาเรียนจริงของ DBT ถามฝ่ายรับสมัครอีกทีนะ", "โทร 0-2332-0252", "tel:+6623320252"],
    ["สมัคร ใบสมัคร เอกสาร", "สมัครออนไลน์ปีการศึกษา 2570 ได้ที่เว็บวิทยาลัย ตอนกรอกให้เลือกสาขาเทคโนโลยีธุรกิจดิจิทัล ส่วนเอกสารที่ต้องใช้ โทรถามฝ่ายรับสมัคร 0-2332-0252", "ดูวิธีสมัคร", "apply.html"],
    ["ที่ไหน ตรงไหน ที่อยู่ แผนที่ เดินทาง ไปยังไง ไปไง", "วิทยาลัยอยู่ที่ 88 ซอยสุขุมวิท 73 แขวงพระโขนงเหนือ เขตวัฒนา กรุงเทพฯ 10260", "เปิดแผนที่", "https://www.google.com/maps/search/?api=1&query=วิทยาลัยอาชีวศึกษาเทคนิคบริหารธุรกิจกรุงเทพ"],
    ["ติดต่อ เบอร์ โทร อีเมล เฟส facebook ไลน์ เพจ แอดมิน", "ฝ่ายรับสมัคร 0-2332-0252 อีเมล btad.voc@btad.ac.th หรือทักเพจสาขา", "เพจสาขา DBT", FACEBOOK],
    ["ผลงาน กิจกรรม", "มีทั้งเว็บไซต์ เกม โปสเตอร์ และภาพถ่ายให้ดู", "ดูผลงาน", "works.html"],
    ["เกม เล่น", "เล่นเกมเก็บเหรียญได้เลย หรือไปลอง Soul Drain ในหน้าผลงาน", "เล่นเกมเก็บเหรียญ", "about.html#game"],
    ["dbtคือ คืออะไร เรียนอะไร สาขาไหน เรียนเกี่ยวกับ สาขานี้ วิชา เว็บ โมเดล สามมิติ การตลาด กราฟิก", "DBT คือสาขาเทคโนโลยีธุรกิจดิจิทัล ได้เรียน 5 ด้าน: เว็บไซต์ เกม โมเดล 3D การตลาดดิจิทัล และกราฟิก", "ลองเล่นทั้ง 5 ด้าน", "about.html"],
    ["สวัสดี หวัดดี hello", "สวัสดี! อยากรู้เรื่องไหนของ DBT พิมพ์มาได้เลย"],
    ["ขอบคุณ ขอบใจ thank", "ยินดีเลย มีอะไรถามได้อีกนะ"]
  ];
  var UNKNOWN = ["", "เรื่องนี้เรายังไม่มีคำตอบ ลองพิมพ์อีกแบบ หรือถามเพจสาขาได้เลย", "เพจสาขา DBT", FACEBOOK];
  var QUICK = ["DBT คืออะไร", "ค่าเทอมเท่าไร", "สมัครยังไง", "ใช้วุฒิอะไร", "จบแล้วทำงานอะไร", "อยู่ที่ไหน"];
  var FACE = '<svg viewBox="0 0 15 12" width="38" aria-hidden="true" shape-rendering="crispEdges"><path fill="#0b1420" d="M1 0h13v1H1zM0 1h1v8H0zM14 1h1v8h-1zM1 9h3v1H1zM6 9h8v1H6zM3 10h1v1H3zM3 11h2v1H3zM5 10h1v1H5z"/><path fill="#fff" d="M1 1h13v8H1zM4 9h2v1H4zM4 10h1v1H4z"/><path fill="#0b1420" d="M4 2h1v2H4zM10 2h1v2h-1zM5 5h5v1H5zM5 6h1v1H5zM9 6h1v1H9zM6 7h3v1H6z"/><path fill="#ff5a50" d="M2 5h1v1H2zM12 5h1v1h-1zM6 6h3v1H6z"/></svg>';

  function find(text) {
    var q = text.toLowerCase().replace(/\s/g, "").replace(/3d/g, "สามมิติ"); // กัน "เกม 3D" ไปตรงกับ "ม3"
    return ANSWERS.find(function (a) {
      return a[0].split(" ").some(function (w) { return q.includes(w); });
    }) || UNKNOWN;
  }

  var box = document.createElement("div");
  box.className = "chat";
  box.innerHTML = '<section class="chat-panel" id="chat" role="dialog" aria-label="แชตถามเรื่อง DBT" tabindex="-1" hidden>' +
    '<div class="chat-head"><strong>ถามน้องบับเบิล</strong><span>บอตตอบอัตโนมัติ ไม่ใช่เจ้าหน้าที่</span></div>' +
    '<div class="chat-log" role="log" tabindex="0" aria-label="ข้อความ"></div><div class="chat-quick"></div>' +
    '<form><input type="text" maxlength="120" placeholder="พิมพ์คำถาม" aria-label="พิมพ์คำถาม" autocomplete="off"><button class="btn main">ส่ง</button></form></section>' +
    '<button class="chat-btn" type="button" aria-controls="chat" aria-expanded="false" aria-label="เปิดแชตถามเรื่อง DBT">' + FACE + "</button>";
  var panel = box.querySelector(".chat-panel"), log = box.querySelector(".chat-log"), btn = box.querySelector(".chat-btn");
  var form = box.querySelector("form"), input = box.querySelector("input"), quick = box.querySelector(".chat-quick");

  function say(text, who, link, href) {
    var p = document.createElement("p");
    p.className = who;
    p.textContent = text;
    if (link) {
      var a = document.createElement("a");
      a.textContent = link; a.href = href;
      p.appendChild(a);
    }
    log.appendChild(p);
    log.scrollTop = log.scrollHeight;
  }
  function ask(text) {
    var a = find(text);
    say(text, "me");
    say(a[1], "bot", a[2], a[3]);
  }
  function toggle(open) {
    panel.hidden = !open;
    btn.setAttribute("aria-expanded", open);
    btn.setAttribute("aria-label", open ? "ปิดแชต" : "เปิดแชตถามเรื่อง DBT");
    btn.innerHTML = open ? "<span aria-hidden=\"true\">×</span>" : FACE;
    (open ? panel : btn).focus({ preventScroll: true });
  }
  btn.addEventListener("click", function () { toggle(panel.hidden); });
  box.addEventListener("keydown", function (e) { if (e.key === "Escape" && !panel.hidden) { e.stopPropagation(); toggle(false); } });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var text = input.value.trim();
    if (text) ask(text);
    input.value = "";
  });
  // แตะปุ่มหรือลิงก์แล้วแป้นพิมพ์ไม่หุบ แชตจะได้ไม่ขยับหนีนิ้ว
  panel.addEventListener("mousedown", function (e) { if (e.target.closest("a, button")) e.preventDefault(); });
  // แป้นพิมพ์มือถือเด้งขึ้นมา ให้แชตขยับขึ้นเหนือแป้นพิมพ์ (ไม่ทำตอนผู้ชมซูมหน้าเว็บ)
  var view = window.visualViewport;
  function fit() {
    if (view.scale > 1.01) return;
    box.style.bottom = Math.max(0, innerHeight - view.height - view.offsetTop) + 16 + "px";
    box.style.setProperty("--seen", view.height + "px");
    log.scrollTop = log.scrollHeight;
  }
  view.addEventListener("resize", fit);
  view.addEventListener("scroll", fit);
  QUICK.forEach(function (text) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "chip"; b.textContent = text;
    b.addEventListener("click", function () { ask(text); });
    quick.appendChild(b);
  });
  say("สวัสดี! เราคือน้องบับเบิล อยากรู้อะไรเกี่ยวกับ DBT กดเลือกหรือพิมพ์ถามได้เลย", "bot");
  document.body.appendChild(box);
})();
