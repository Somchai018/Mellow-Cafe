const seed = {
  shop: "MELLOW",
  hours: "09:00 – 18:00",
  address: "เชียงใหม่",
  phone: "",
  banner: "hero",
  headline: "Coffee & Kitchen",
  categories: ["กาแฟ", "ชา", "อาหาร", "ของหวาน"],
  items: [
    [
      "ลาเต้ร้อน",
      "Caffè Latte",
      85,
      0,
      "latte",
      "เอสเปรสโซกับนมสดและฟองนมเนียนละเอียด",
    ],
    [
      "มัทฉะลาเต้",
      "Matcha Latte",
      95,
      1,
      "matcha",
      "ชาเขียวมัทฉะเข้มข้นผสมนมสด",
    ],
    [
      "พาสต้าเพสโต",
      "Pesto Pasta",
      159,
      2,
      "pasta",
      "พาสต้าซอสโหระพาและมะเขือเทศ",
    ],
    [
      "บลูเบอร์รีชีสเค้ก",
      "Blueberry Cheesecake",
      120,
      3,
      "cake",
      "ชีสเค้กเนื้อเนียนราดซอสบลูเบอร์รี",
    ],
    ["เอสเปรสโซ", "Espresso", 65, 0, "black", "กาแฟดำร้อน รสเข้ม"],
    ["ครัวซองต์เนยสด", "Butter Croissant", 75, 3, "bread", "อบกรอบ หอมเนยสด"],
    [
      "เบอร์เกอร์เนื้อ",
      "Beef Burger",
      189,
      2,
      "burger",
      "เนื้อย่าง ชีส และผักสด",
    ],
    ["กาแฟนมเย็น", "Iced Latte", 90, 0, "ice", "กาแฟคั่วกลางกับนมสดและน้ำแข็ง"],
  ].map(([name, en, price, i, img, desc], id) => ({
    name,
    en,
    price,
    cat: ["กาแฟ", "ชา", "อาหาร", "ของหวาน"][i],
    img,
    desc,
    id,
    star: id < 2,
    sold: false,
    discount: id === 3 ? 10 : 0,
  })),
};
const $ = (id) => document.getElementById(id),
  esc = (x) =>
    String(x ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
const local = ["localhost", "127.0.0.1"].includes(location.hostname),
  backend = !!projectURL;
const db = backend
  ? supabase.createClient(projectURL, publishableKey, {
      auth: { persistSession: false, detectSessionInUrl: false },
    })
  : null;
let data = structuredClone(seed),
  rev = 0;
async function check(request) {
  let { error, data } = await request;
  if (error) throw error;
  return data;
}
async function read() {
  let row = backend
    ? await check(db.from("catalog").select("*").eq("id", 1).maybeSingle())
    : local
      ? JSON.parse(localStorage.getItem("mellow") || "null")
      : null;
  data = row?.body ?? structuredClone(seed);
  rev = row?.rev || 0;
}
function photo(key) {
  return /^https:\/\//.test(key) || /^data:image\/webp;base64,/.test(key)
    ? esc(key)
    : "assets/" + encodeURIComponent(key) + ".jpg";
}
const price = (m) => Math.round((m.price * (100 - m.discount)) / 100);
