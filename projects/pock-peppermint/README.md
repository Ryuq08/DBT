# Peppermint Field

เว็บไซต์ Landing page พร้อมโมเดล 3D ขวด Peppermint Inhaler (Three.js)

## โครงสร้าง
- `index.html`  โครงหน้าเว็บ + เนื้อหา (แก้ข้อความ/อีเมล/เบอร์โทรที่นี่)
- `css/style.css`  สไตล์ทั้งหมด (สีหลักอยู่ที่ `:root`)
- `assets/pock-logo.png` / `assets/package.png`  โลโก้ POCK และแบบแพ็กเกจในส่วน About
- `assets/splash.svg`  ลายน้ำกระเด็นด้านหลังขวด (เปลี่ยนสีที่ BASE/DARK/LIGHT ในไฟล์)
- `assets/inhaler.png`  รูปขวดตัดพื้นหลังในส่วน "Cool, clean, ready to carry."
- `assets/logo.png`  โลโก้ใบไม้ที่หน้าชื่อแบรนด์ (เปลี่ยนไฟล์นี้เพื่อเปลี่ยนโลโก้)
- ลิงก์โซเชียล/เบอร์โทรอยู่ที่ `<footer>` ใน `index.html` (แก้ yourbrand, your@email.com, 0X-XXX-XXXX)
- `js/main.js`  โมเดล 3D, เอฟเฟกต์เลื่อนหน้า
- `js/textures.js`  รูปลายขวด (`INHALER_TEX`) และรูปสำรอง (`INHALER_FRONT`) แบบ base64

## วิธีใช้
เปิด `index.html` ด้วยเบราว์เซอร์ได้เลย (ต้องต่ออินเทอร์เน็ตเพื่อโหลด Three.js และฟอนต์)
อัปขึ้นโฮสต์: อัปโหลดทั้งโฟลเดอร์ไปที่ Netlify / Vercel / GitHub Pages ได้ทันที
