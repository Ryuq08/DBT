// โหลดก่อนหน้าเว็บแสดง: ตัดสินว่าจะเปิดแอนิเมชันไหม
// ผู้ชมกดปุ่มท้ายเว็บไว้ ใช้ตามนั้น ถ้าไม่เคยกด ใช้ตามค่าในเครื่องของผู้ชม
(function () {
  var pick;
  try { pick = localStorage.getItem("dbt-move"); } catch (e) {}
  var move = pick ? pick === "on" : !matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.classList.add("js");
  document.documentElement.classList.toggle("move", move);
})();
