// การ์ดผลควิซขนาดสตอรี่ (1080 x 1920) วาดในเครื่องผู้ชม ไม่ส่งข้อมูลไปไหน
// อยากแก้ตัวละคร: 1 ตัวอักษร = 1 ช่องสี, K = ดำ, W = ขาว, B = ฟ้า, Y = เหลือง, R = แดง, G = เทา, จุด = ว่าง
// เรียงตามลำดับเดียวกับควิซ: เว็บไซต์, เกม, โมเดล 3D, การตลาด, กราฟิก
(function () {
  var CARDS = [
    { bg: "#5cb8ff", say: "ทำเรื่องยากให้ใช้ง่าย", art: [
      "KKKKKKKKKKKKKKK",
      "KRKYKWKKKKKKKKK",
      "KKKKKKKKKKKKKKK",
      "KWWWWWWWWWWWWWK",
      "KWWWKWWWWWKWWWK",
      "KWWWKWWWWWKWWWK",
      "KWWWWWWWWWWWWWK",
      "KWRWWKWWWKWWRWK",
      "KWWWWWKKKWWWWWK",
      "KWWWWWWWWWWWWWK",
      "KKKKKKKKKKKKKKK",
      "...KK.....KK...",
      "..KKK.....KKK.."] },
    { bg: "#ffd02e", say: "รู้ว่าอะไรทำให้คนสนุก", art: [
      "..KKK.....KKK..",
      ".KBBBKKKKKBBBK.",
      "KBBBBBBBBBBBBBK",
      "KBBWBBBBBBBRBBK",
      "KBWWWBKBKBYBRBK",
      "KBBWBBKBKBBYBBK",
      "KBBBBBBBBBBBBBK",
      "KBBBBBKKKBBBBBK",
      "KBBBKKKKKKKBBBK",
      "KBBK.......KBBK",
      ".KK.........KK."] },
    { bg: "#7fdcb5", say: "มองเห็นทุกอย่างเป็นสามมิติ", art: [
      "...KKKKKKKKKKKK",
      "..KWWWWWWWWWWKK",
      ".KWWWWWWWWWWKGK",
      "KKKKKKKKKKKKGGK",
      "KBBBBBBBBBBKGGK",
      "KBBKBBBBKBBKGGK",
      "KBBKBBBBKBBKGGK",
      "KBBBBBBBBBBKGGK",
      "KBRBKBBKBRBKGK.",
      "KBBBBKKBBBBKK..",
      "KBBBBBBBBBBK...",
      "KKKKKKKKKKKK..."] },
    { bg: "#ffab6b", say: "รู้ว่าควรพูดอะไรกับใคร", art: [
      ".KKKKKKKKKKKKK.",
      "KWWWWWWWWWWWWWK",
      "KWWWKWWWWWKWWWK",
      "KWWWKWWWWWKWWWK",
      "KWWWWWWWWWWWWWK",
      "KWRWWKKKKKWWRWK",
      "KWWWWKRRRKWWWWK",
      "KWWWWWKKKWWWWWK",
      "KWWWWWWWWWWWWWK",
      ".KKKWWKKKKKKKK.",
      "...KWK.........",
      "...KK.........."] },
    { bg: "#ffa3b5", say: "เห็นสีก่อนเห็นอย่างอื่น", art: [
      "....KKKKKKK....",
      "...KRRRRRRRK...",
      "...KRRRRRRRK...",
      "...KGGGGGGGK...",
      "...KYYYYYYYK...",
      "...KYKYYYKYK...",
      "...KYKYYYKYK...",
      "...KYYYYYYYK...",
      "...KYYKYKYYK...",
      "...KYYYKYYYK...",
      "...KYYYYYYYK...",
      "...KWWWWWWWK...",
      "....KWWWWWK....",
      ".....KWWWK.....",
      "......KKK......"] }
  ];
  var COLORS = { K: "#0b1420", W: "#ffffff", B: "#0090ff", Y: "#ffd02e", R: "#ff5a50", G: "#b4c0cc" };

  // วาดการ์ดของสายที่ n แล้วส่งไฟล์รูป PNG กลับไปที่ done
  window.quizCard = function (n, name, done) {
    var card = CARDS[n], canvas = document.createElement("canvas"), c = canvas.getContext("2d");
    function text(s, y, size, weight) {
      do { c.font = weight + " " + size + "px Kanit, sans-serif"; size -= 4; } while (c.measureText(s).width > 940);
      c.fillText(s, 540, y);
    }
    function draw() {
      canvas.width = 1080; canvas.height = 1920;
      c.fillStyle = card.bg; c.fillRect(0, 0, 1080, 1920);
      c.fillStyle = "#ffffff59";
      for (var y = 34; y < 1920; y += 88) for (var x = 34; x < 1080; x += 88) c.fillRect(x, y, 18, 18);
      c.fillStyle = COLORS.K; c.textAlign = "center";
      text("ฉันคือ", 360, 88, 500);
      text(name, 540, 180, 700);
      var size = 52, top = 1010 - card.art.length * size / 2;
      card.art.forEach(function (row, r) {
        row.split("").forEach(function (ch, i) {
          if (ch !== ".") { c.fillStyle = COLORS[ch]; c.fillRect(150 + i * size, top + r * size, size, size); }
        });
      });
      c.fillStyle = COLORS.K;
      text(card.say, 1500, 76, 700);
      text("แล้วเธอล่ะ สายไหน?", 1600, 56, 500);
      text("เทคโนโลยีธุรกิจดิจิทัล (DBT) B.T.Ad.", 1700, 44, 500);
      canvas.toBlob(done, "image/png");
    }
    // รอฟอนต์ก่อนวาด ถ้าโหลดไม่ได้ก็วาดด้วยฟอนต์ในเครื่อง
    Promise.all([500, 700].map(function (w) { return document.fonts.load(w + " 80px Kanit", "กA"); })).then(draw, draw);
  };
})();
