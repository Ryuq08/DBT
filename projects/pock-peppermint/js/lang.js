/* TH / ENG switch. English text lives in index.html; Thai text lives here.
   Add data-i18n="key" (text), data-i18n-html="key" (text with <br>), data-i18n-alt / data-i18n-aria to translate more things. */
(function(){
var TH={
title:'Pock Peppermint – ยาดมเปปเปอร์มินต์',
nav:'เมนูหลัก',n1:'หน้าแรก',n2:'สินค้า',n3:'แบรนด์',n4:'ติดต่อ',
canvas:'โมเดล 3 มิติของยาดมเปปเปอร์มินต์ ลากเพื่อหมุน',
h1:'ยาดม<br>เปปเปอร์มินต์',
sub:'ความสดชื่นจากเปปเปอร์มินต์ พกติดตัวได้ทุกที่',
side:'สดชื่น<br>เย็นสบาย<br>สะอาด',
hint:'ลากเพื่อหมุนได้ 360° ทุกทิศทาง เลื่อนหน้าเพื่อให้ขวดหมุนตาม กด Ctrl ค้างแล้วเลื่อนล้อเมาส์เพื่อซูม',
b1:'หมุนอัตโนมัติ',b2:'ด้านหน้า',b3:'มองจากด้านบน',
mq1:'สดชื่น',mq2:'เย็นสบาย',mq3:'สะอาด',
ph2:'เย็นสบาย สะอาด พร้อมพกไปทุกที่',
f1t:'กลิ่นสดชื่น',f1d:'เปปเปอร์มินต์เย็นสบาย สดชื่นทุกครั้งที่หายใจ',
f2t:'ดีไซน์สะอาดตา',f2d:'ตัวขวดสีขาวเงา พร้อมโทนเขียวมินต์เป็นเอกลักษณ์',
f3t:'พกพาง่าย',f3d:'ทรงแท่งกะทัดรัด ออกแบบมาเพื่อใช้ในชีวิตประจำวัน',
f4t:'หายใจโล่งสบาย',f4d:'กลิ่นหอมเย็นสบาย ให้ความรู้สึกเบาและสบาย',
bh:'เกี่ยวกับ Pock Peppermint',
a1:'เราสร้างผลิตภัณฑ์นี้ขึ้นมาเพราะสังเกตเห็นว่าผู้คนใช้ยาดมกันบ่อยขึ้นเรื่อยๆ และหลายคนต้องพกขวดยาดมขนาดใหญ่ ซึ่งพกพาลำบาก',
a2:'จึงเกิดเป็นไอเดียทำยาดมที่เล็กลงและพกพาง่ายขึ้น ด้วยกลิ่นที่เหมาะกับคนไทยมากขึ้น ให้กลิ่นหอมสดชื่นสบายจมูก ช่วยให้รู้สึกสดชื่น โปร่งสมอง และมีสมาธิ',
a3:'เรายังเลือกใช้สีขาวสว่างเพื่อให้ผลิตภัณฑ์โดดเด่น หาง่าย และหยิบใช้สะดวก',
altLogo:'โลโก้ Pock',altPack:'แบบบรรจุภัณฑ์ของ Pock Peppermint Inhaler',
c1:'เขียวชาร์โคล',c2:'เขียวมรกต',c3:'เขียวมินต์',c4:'เขียวเซจ',
m1:'ความน่าเชื่อถือและความเป็นธรรมชาติ',m2:'ความสดชื่นและสุขภาวะที่ดี',m3:'ความเย็นและผ่อนคลาย',m4:'ความสะอาดและอ่อนโยน',
ch:'ทักทายกันได้เลย',
cl:'มีคำถาม สนใจสั่งขายส่ง หรือสื่อมวลชน? ยินดีรับฟังเสมอ',
social:'ช่องทางโซเชียล'
};
function all(sel){return Array.prototype.slice.call(document.querySelectorAll(sel));}
// remember the English text that is already in the page
var EN_TITLE=document.title;
all('[data-i18n]').forEach(function(el){el._en=el.textContent;});
all('[data-i18n-html]').forEach(function(el){el._en=el.innerHTML;});
all('[data-i18n-alt]').forEach(function(el){el._en=el.getAttribute('alt');});
all('[data-i18n-aria]').forEach(function(el){el._en=el.getAttribute('aria-label');});
var btn=document.getElementById('lang'),cur='en';
function apply(l){
  var th=l==='th';cur=l;
  document.documentElement.lang=l;
  document.title=th?TH.title:EN_TITLE;
  all('[data-i18n]').forEach(function(el){var v=TH[el.getAttribute('data-i18n')];el.textContent=th&&v?v:el._en;});
  all('[data-i18n-html]').forEach(function(el){var v=TH[el.getAttribute('data-i18n-html')];el.innerHTML=th&&v?v:el._en;});
  all('[data-i18n-alt]').forEach(function(el){var v=TH[el.getAttribute('data-i18n-alt')];el.setAttribute('alt',th&&v?v:el._en);});
  all('[data-i18n-aria]').forEach(function(el){var v=TH[el.getAttribute('data-i18n-aria')];el.setAttribute('aria-label',th&&v?v:el._en);});
  if(btn)all('#lang span').forEach(function(s){s.classList.toggle('on',s.getAttribute('data-l')===l);});
  try{localStorage.setItem('pock-lang',l);}catch(e){}
}
if(btn)btn.addEventListener('click',function(){apply(cur==='th'?'en':'th');});
var saved='en';try{saved=localStorage.getItem('pock-lang')||'en';}catch(e){}
apply(saved==='th'?'th':'en');
})();
