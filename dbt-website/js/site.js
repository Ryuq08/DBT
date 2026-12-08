// ใช้ทุกหน้า: ปุ่มเมนูบนมือถือ เล่นวิดีโอเมื่อเลื่อนมาถึง และแอนิเมชันตอนเลื่อนหน้า
(function () {
  var root = document.documentElement;

  var btn = document.querySelector(".menu-btn");
  var menu = document.querySelector(".menu");
  function setMenu(open) {
    menu.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open);
    btn.textContent = open ? "ปิดเมนู" : "เมนู";
  }
  btn.addEventListener("click", function () { setMenu(!menu.classList.contains("open")); });
  addEventListener("pagehide", function () { setMenu(false); }); // กดย้อนกลับมาแล้วเมนูไม่ค้างเปิด
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menu.classList.contains("open")) { setMenu(false); btn.focus(); }
  });

  // คนที่ปิดการเคลื่อนไหวไว้ จะต้องกดเล่นวิดีโอเอง
  var video = document.querySelector("video");
  if (video && root.classList.contains("move") && "IntersectionObserver" in window) {
    var seen = new IntersectionObserver(function (items) {
      if (!items[0].isIntersecting) return;
      seen.disconnect();
      var p = video.play();
      if (p) p.catch(function () {}); // ถ้าเบราว์เซอร์ไม่ให้เล่นเอง ผู้ชมกดเล่นได้
    }, { threshold: 0.4 });
    seen.observe(video);
  }

  // เนื้อหาลอยขึ้นเมื่อเลื่อนมาถึง
  if ("IntersectionObserver" in window) {
    var reveal = new IntersectionObserver(function (items) {
      items.filter(function (x) { return x.isIntersecting; }).forEach(function (x, i) {
        x.target.style.setProperty("--d", Math.min(i, 6) * .09 + "s");
        x.target.classList.add("in");
        reveal.unobserve(x.target);
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".section .wrap > h2, .areas li, .film .wrap > *, .cta .wrap > *, .play > *, .activity > *, .webwork, .works figure, .rows > div, .ask details, .path li").forEach(function (el) {
      el.classList.add("rv");
      reveal.observe(el);
    });
  }

  // ปุ่มหยุด/เปิดการเคลื่อนไหวท้ายเว็บ
  var motion = document.createElement("button");
  function label() { motion.textContent = root.classList.contains("move") ? "หยุดการเคลื่อนไหว" : "เปิดการเคลื่อนไหว"; }
  motion.type = "button";
  motion.className = "motion-btn";
  motion.addEventListener("click", function () {
    var on = root.classList.toggle("move");
    try { localStorage.setItem("dbt-move", on ? "on" : "off"); } catch (e) {}
    if (video && !on) video.pause();
    dispatchEvent(new Event("resize")); // ปลุกโมเดล 3D ให้วาดใหม่
    label();
  });
  label();
  document.querySelector(".foot-links").appendChild(motion);
})();
