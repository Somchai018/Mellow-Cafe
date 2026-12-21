# MELLOW Café — Project Approach
เว็บเมนูร้านกาแฟ Bootstrap 5 + JavaScript + Supabase ไม่มีระบบสั่งอาหาร

## ทดลองบนเครื่อง
ติดตั้ง Python 3 แล้วดับเบิลคลิก start.bat บน Windows หรือรัน `python -m http.server 8000 --bind 127.0.0.1` ในโฟลเดอร์นี้
เปิด http://localhost:8000/ และ http://localhost:8000/admin/ ผ่านเบราว์เซอร์เดียวกัน
ใช้ admin และรหัสทดสอบที่ส่งแยก ข้อมูลทดสอบอยู่ใน localStorage เท่านั้น ใช้รูปขนาดเล็ก กดรีเฟรชหน้าร้านหลังบันทึก ล้างข้อมูลเว็บไซต์เพื่อรีเซ็ต
หน้า index.html เปิดอ่านได้โดยตรง แต่หลังร้านต้องผ่านเซิร์ฟเวอร์ โหมดทดสอบไม่ใช้เพื่อรักษาความปลอดภัยและไม่เปิดบน GitHub Pages

## ติดตั้งออนไลน์
1. ในโปรเจกต์ Supabase ใหม่ รัน schema.sql ครั้งเดียวใน SQL Editor
2. ใน Authentication สร้างผู้ใช้แบบยืนยันอีเมลแล้วด้วยอีเมลจริงของเจ้าของร้าน ตั้งรหัสใหม่ และคัดลอก User UID ของบัญชีนี้
3. ใช้ SQL Editor รันคำสั่งด้านล่างโดยแทน UUID ด้วย UID ดังกล่าว

```sql
insert into public.managers(uid) values ('UUID');
```

4. แก้ config.js ใส่ projectURL, publishableKey และ adminEmail ให้ตรงกับบัญชี ข้อมูลนี้เปิดเผยได้บนเว็บ ใช้อีเมลสำหรับร้านเท่านั้น ห้ามใส่รหัสผ่านหรือ service_role หรือ secret key
5. อัปโหลดเนื้อหาในโฟลเดอร์นี้ที่รากของ MELLOW-CAFE เลือก Settings > Pages > Deploy from a branch > main > / (root)
6. หน้าเว็บอยู่ที่ /Mellow-Cafe/ ผู้ดูแลพิมพ์ /Mellow-Cafe/admin/ ใช้ admin และรหัส Supabase เปิดข้อมูลร้านแล้วบันทึกครั้งแรกเพื่อเผยแพร่ชุดเริ่มต้น ข้อมูลทดสอบในเครื่องไม่ย้ายขึ้นอัตโนมัติ
7. ทดสอบเปิดหน้าร้านจากอีกเครื่องหลังรีเฟรช ดาวน์โหลด QR จากเว็บออนไลน์เท่านั้น QR จาก localhost จะเปิดได้เฉพาะเครื่องนั้น

## โครงสร้าง
catalog เก็บเมนู หมวดหมู่ ส่วนลด และข้อมูลร้านเป็น JSONB ชุดเดียวสำหรับร้านขนาดเล็ก อ่านได้สาธารณะ
managers เชื่อม UUID กับ auth.users ส่วน archive เก็บเมนูที่ลบ และ history แสดงประวัติ 100 รายการล่าสุด
publish_menu ตรวจสิทธิ์และเลขรุ่นก่อนบันทึกทุกตารางพร้อมกัน หากเลขรุ่นไม่ตรง ให้โหลดใหม่และล็อกอินอีกครั้ง
รูปอัปโหลดถูกแปลงเป็น WebP ใน bucket สาธารณะ mellow รูปเก่ายังอยู่แม้ลบเมนู ห้ามอัปโหลดรูปส่วนตัว
รหัสผ่านออนไลน์เปลี่ยนในหน้าบัญชี ต้องล็อกอินใหม่เมื่อโหลดหลังร้านใหม่
ชื่อร้าน เวลา ราคา และข้อมูลทั้งหมดเป็นตัวอย่าง

## แหล่งที่มา
Bootstrap 5.3.3, Supabase JS 2.49.4 และ qrcodejs 1.0.0 จาก jsDelivr (MIT)
ภาพตัวอย่างจาก Unsplash ตามรายการด้านล่าง
hero https://images.unsplash.com/photo-1495474472287-4d71bcdd2085
latte https://images.unsplash.com/photo-1541167760496-1628856ab772
black https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04
matcha https://images.unsplash.com/photo-1515823064-d6e0c04616a7
cake https://images.unsplash.com/photo-1533134242443-d4fd215305ad
bread https://images.unsplash.com/photo-1555507036-ab1f4038808a
pasta https://images.unsplash.com/photo-1473093295043-cdd812d0e601
burger https://images.unsplash.com/photo-1568901346375-23c9450c58cd
ice https://images.unsplash.com/photo-1461023058943-07fcbe16d735

## ทางเลือกสำหรับสร้างผู้ดูแลอัตโนมัติ
หลังรัน schema.sql ใช้ `py create_admin.py` ใน Terminal บนเครื่องส่วนตัวแทนข้อ 2 และ 3 เท่านั้น ใช้ Project URL และ sb_secret_ ของโปรเจกต์ตัวเองในช่องซ่อนข้อความบนเครื่อง ห้ามส่งคีย์ในแชตหรือใส่ในเว็บ หากไม่ต้องการใช้คีย์ลับ ให้ใช้วิธี Dashboard ด้านบน
สคริปต์ใช้ admin@mellow.example ซึ่งรับเมลกู้คืนไม่ได้ เหมาะสำหรับเดโมในชั้นเรียนเท่านั้น ใช้ adminEmail เดิมใน config.js เก็บรหัสสุ่มที่ปรากฏใน Terminal ไว้ส่วนตัว แล้วเปลี่ยนเมื่อเข้าใช้งานครั้งแรก
