const code = new URLSearchParams(location.search).get("table") ||
  new URLSearchParams(location.hash.slice(1)).get("table");
let orderHint = "กำลังตรวจสอบโต๊ะ…";
if (code)
  document.querySelectorAll('a[href^="#"]').forEach(
    (a) =>
      (a.onclick = (e) => {
        e.preventDefault();
        $(a.hash.slice(1)).scrollIntoView();
      }),
  );
let seat,
  category = "ทั้งหมด",
  list = [],
  sending = false;
const key = "mellowCart/" + code,
  cart = JSON.parse(sessionStorage.getItem(key) || '{"qty":{},"memo":""}');
function popup(html) {
  $("info").innerHTML = html;
  if (!$("detail").open) $("detail").showModal();
  $("detail").scrollTop = 0;
}
function draw() {
  list = data.items.filter(
    (m) =>
      !m.deleted &&
      (category === "ทั้งหมด" ||
        (category === "แนะนำ"
          ? m.star
          : category === "โปรโมชั่น"
            ? m.discount > 0
            : m.cat === category)) &&
      (m.name + " " + m.en)
        .toLowerCase()
        .includes($("q").value.trim().toLowerCase()),
  );
  $("tabs").innerHTML = ["ทั้งหมด", ...data.categories, "แนะนำ", "โปรโมชั่น"]
    .map(
      (c) =>
        '<button class="' +
        (c === category ? "active" : "") +
        '">' +
        esc(c) +
        "</button>",
    )
    .join("");
  $("cards").innerHTML =
    list
      .map(
        (m, i) =>
          `<button class="dish" onclick="openItem(${i})"><img alt="" src="${photo(m.img)}">${m.sold ? "<b>หมดวันนี้</b>" : m.discount ? "<b>ลด " + m.discount + "%</b>" : m.star ? "<b>★ แนะนำ</b>" : ""}<div><strong>${esc(m.name)}</strong><span>${m.discount ? "<del>" + m.price + "</del> " : ""}฿${price(m)}</span></div>${esc(m.en)}</button>`,
      )
      .join("") || "<p>ไม่พบเมนู ลองค้นหาใหม่</p>";
}
function openItem(i) {
  let m = list[i];
  popup(
    document.querySelectorAll(".dish")[i].innerHTML +
      '<p class="mt-3">' +
      esc(m.desc) +
      "</p>" +
      (seat && !m.sold
        ? '<button class="active w-100" onclick="add(' +
          i +
          ')">เพิ่มลงตะกร้า · ฿' +
          price(m) +
          "</button>"
        : m.sold ? "" : '<p class="mt-3" role="status">' + esc(orderHint) + "</p>"),
  );
}
function storeCart() {
  sessionStorage.setItem(key, JSON.stringify(cart));
  $("basket").hidden = !seat;
  $("basket").textContent =
    "โต๊ะ " +
    seat +
    " · ตะกร้า (" +
    Object.values(cart.qty).reduce((a, b) => a + b, 0) +
    ")";
}
function change(id, d) {
  if (sending) return;
  let n = Math.min(20, (cart.qty[id] || 0) + d);
  if (n > 0) cart.qty[id] = n;
  else delete cart.qty[id];
  delete cart.pending;
  storeCart();
}
function add(i) {
  change(list[i].id, 1);
  $("detail").close();
  $("basket").animate(
    [{ transform: "scale(1.1)" }, { transform: "scale(1)" }],
    300,
  );
}
function adjust(i, d) {
  change(Object.keys(cart.qty)[i], d);
  cartView();
}
function cartView() {
  let total = 0,
    valid = true;
  let rows = Object.entries(cart.qty)
    .map(([id, n], i) => {
      let m = data.items.find((x) => String(x.id) === id);
      if (!m || m.sold) valid = false;
      else total += price(m) * n;
      return `<div class="line"><span>${esc(m?.name || "ไม่มีรายการนี้")}<br>${!m || m.sold ? "กรุณาลบออก" : "฿" + price(m) * n}</span><button onclick="adjust(${i},-1)">−</button>${n}<button onclick="adjust(${i},1)">+</button></div>`;
    })
    .join("");
  popup(
    `<h3>ตะกร้า · โต๊ะ ${seat}</h3>${rows || "<p>ยังไม่มีรายการ</p>"}<button onclick="$('detail').close()">เลือกเมนูเพิ่ม</button>${rows ? `<textarea class="my-3 w-100" maxlength="250" placeholder="หมายเหตุ เช่น ลาเต้หวานน้อย" oninput="cart.memo=this.value;delete cart.pending;storeCart()">${esc(cart.memo)}</textarea><button id="send" class="active w-100" onclick="sendOrder()" ${valid && !sending ? "" : "disabled"}>ยืนยันส่งออเดอร์ · ฿${total}</button>` : ""}`,
  );
}
async function sendOrder() {
  if (sending || !seat) return;
  sending = true;
  $("send").disabled = true;
  cart.pending ??= crypto.randomUUID();
  storeCart();
  try {
    let o = await check(
      db.rpc("place_order", {
        t: code,
        r: cart.pending,
        cart: Object.entries(cart.qty).map(([id, qty]) => ({ id, qty })),
        memo: cart.memo,
        version: rev,
      }),
    );
    cart.last = cart.pending;
    delete cart.pending;
    cart.qty = {};
    cart.memo = "";
    storeCart();
    statusLine(o);
    popup(
      "<h3>ส่งออเดอร์ #" +
        o.id +
        " แล้ว</h3><p>โต๊ะ " +
        o.seat +
        " · ฿" +
        o.total +
        " · ชำระที่ร้าน</p><button onclick=\"$('detail').close()\">กลับไปดูเมนู</button>",
    );
  } catch (e) {
    alert(e.message || "ส่งไม่สำเร็จ ลองอีกครั้ง");
  } finally {
    sending = false;
    if ($("send")) $("send").disabled = false;
  }
}
function statusLine(o) {
  if (o)
    $("track").textContent =
      "ออเดอร์ล่าสุด #" +
      o.id +
      " · " +
      ["รอร้านรับ", "กำลังทำ", "เสิร์ฟแล้ว", "ยกเลิก"][o.status] +
      " · ฿" +
      o.total;
}
$("tabs").onclick = (e) => {
  if (e.target.tagName === "BUTTON") {
    category = e.target.textContent;
    draw();
  }
};
$("q").oninput = draw;
async function start() {
  try {
    await read();
  } catch (e) {
    if (e.code === "PGRST205") {
      $("seat").textContent = orderHint = "เมนูตัวอย่าง · กำลังตั้งค่าฐานข้อมูล";
      draw();
      return;
    }
    $("seat").textContent = "โหลดเมนูไม่ได้ กรุณาลองใหม่";
    return;
  }
  $("brand").textContent = data.shop;
  $("time").textContent = data.hours;
  $("head").textContent = data.headline;
  $("cover").src = photo(data.banner);
  $("shop").textContent = [data.shop, data.address, data.phone, data.hours]
    .filter(Boolean)
    .join("   ·   ");
  if (!code) orderHint = "ดูเมนูเท่านั้น · สแกน QR ประจำโต๊ะเพื่อสั่งอาหาร";
  else if (!backend || !rev) orderHint = "ร้านยังไม่ได้เผยแพร่เมนูสำหรับสั่งอาหาร กรุณาแจ้งพนักงาน";
  else {
    $("seat").textContent = orderHint;
    try {
      seat = await check(db.rpc("resolve_seat", { t: code }));
      orderHint = seat
        ? "โต๊ะ " + seat + " · แตะเมนูเพื่อเพิ่มลงตะกร้า"
        : "โต๊ะปิดรับออเดอร์หรือ QR ถูกเปลี่ยน กรุณาแจ้งพนักงาน";
    } catch {
      orderHint = "ตรวจสอบโต๊ะไม่ได้ กรุณาโหลดหน้าใหม่หรือแจ้งพนักงาน";
    }
  }
  $("seat").textContent = orderHint;
  if (code && !seat) {
    const retry = document.createElement("button");
    retry.textContent = "ลองอีกครั้ง";
    retry.onclick = () => location.reload();
    $("seat").append(" ", retry);
  }
  draw();
  if (seat) {
    storeCart();
    let poll = async () => {
      if (cart.last && !document.hidden) {
        try {
          statusLine(await check(db.rpc("track_order", { r: cart.last })));
        } catch {}
      }
    };
    poll();
    setInterval(poll, 12000);
  }
}
start();
