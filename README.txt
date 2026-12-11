Gee solar – วิธีอัปขึ้น Netlify (ให้ AI ใช้ได้บนเว็บ)
1) ไฟล์: index.html, netlify.toml, netlify/functions/ai.mjs
2) ใน Netlify > Site configuration > Environment variables เพิ่ม
   ANTHROPIC_API_KEY = คีย์จาก console.anthropic.com
   ACCESS_CODE = รหัสที่ตั้งเอง (ไม่บังคับ แต่แนะนำ กันคนอื่นใช้เงินคุณ)
3) Deploy ใหม่ แล้วเปิดเว็บ
