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
const key = "mellowCart/" + code;
let cart;
try {
  cart = JSON.parse(sessionStorage.getItem(key));
} catch {
  // In private browsers storage can be unavailable. Keep this visit functional.
}
cart ??= {qty: {}, memo: ""};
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
  if (sending) return;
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
  persistCart();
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
  if (sending) return;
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
  if (sending || !seat || !Object.keys(cart.qty).length) return;
  sending = true;
  $("send").disabled = true;
  const noteField = $("info").querySelector("textarea");
  noteField.disabled = true;
  const memo = cart.memo;
  const lines = Object.entries(cart.qty).map(([id, qty]) => {
    const m = data.items.find(x => String(x.id) === id);
    return { id, qty, name: m.name, price: price(m) };
  });
  const receipt = cart.pending ??= crypto.randomUUID();
  storeCart();
  let order;
  try {
    order = await check(db.rpc("place_order", {
      t: code, r: receipt,
      cart: lines.map(({ id, qty }) => ({ id, qty })),
      memo, version: rev,
    }));
    if (!order?.id) throw Error("ยังยืนยันออเดอร์ไม่ได้ กรุณาลองอีกครั้ง");
  } catch (e) {
    alert(e.message || "ส่งไม่สำเร็จ ลองอีกครั้ง");
    return;
  } finally {
    sending = false;
    noteField.disabled = false;
    if ($("send")) $("send").disabled = false;
  }
  delete cart.pending;
  cart.qty = {};
  cart.memo = "";
  delete cart.last;
  cart.orders = [{ receipt, order, lines, memo, checked: Date.now() },
    ...cart.orders.filter(x => x.receipt !== receipt)].slice(0, 10);
  storeCart();
  $("detail").close();
  selected = 0;
  showOrders();
}

const states = ["รอร้านรับ", "กำลังทำ", "เสิร์ฟแล้ว", "ยกเลิก"];
const details = [
  "ส่งออเดอร์แล้ว รอพนักงานรับรายการได้เลย",
  "ร้านรับออเดอร์แล้ว กำลังเตรียมรายการของคุณ",
  "ขอบคุณที่ใช้บริการ ขอให้อร่อยครับ",
  "ร้านยกเลิกออเดอร์นี้แล้ว หากมีข้อสงสัยกรุณาติดต่อพนักงาน",
];
const timeString = ms => new Date(ms).toLocaleTimeString("th-TH", {
  hour: "2-digit", minute: "2-digit", second: "2-digit",
});
let selected = 0, saved = true;
const pendingChecks = new Set();
// Keep receipt tokens in the tab, scoped to this table. Never put them in a URL.
cart.orders ??= cart.last ? [{receipt: cart.last}] : [];
function persistCart() {
  try {
    sessionStorage.setItem(key, JSON.stringify(cart));
    saved = true;
  } catch {
    saved = false;
  }
}
function onOrdersPage() {
  return new URLSearchParams(location.hash.slice(1)).get("view") === "orders";
}
function showOrders(push = true) {
  if (!cart.orders.length) return;
  if (push && !onOrdersPage()) {
    const hash = new URLSearchParams(location.hash.slice(1));
    hash.set("view", "orders");
    history.pushState({tracking: true}, "", "#" + hash);
  }
  $("storefront").hidden = true;
  $("orders").hidden = false;
  $("orderMore").hidden = !seat;
  document.title = "ติดตามออเดอร์ • MELLOW";
  renderOrders();
  $("orderTitle").focus();
  window.scrollTo(0,0);
  refreshOrders(true);
}
function showStore() {
  $("orders").hidden = true;
  $("storefront").hidden = false;
  document.title = "MELLOW • Coffee & Kitchen";
  $("menu").scrollIntoView();
}
function backMenu() {
  if (history.state?.tracking) return history.back();
  const hash = new URLSearchParams(location.hash.slice(1));
  hash.delete("view");
  history.replaceState(null, "", location.pathname + location.search + (hash.size ? "#" + hash : ""));
  showStore();
}
$("backMenu").onclick = $("orderMore").onclick = backMenu;
$("follow").onclick = $("track").onclick = () => {
  selected = 0;
  showOrders();
};
$("refreshOrder").onclick = () => refreshOrders(true);
$("orderList").onchange = e => {
  selected = Number(e.target.value);
  renderOrders();
  refreshOrders(true);
};

function renderOrders() {
  const entries = cart.orders;
  if (!entries.length) return;
  $("follow").hidden = $("track").hidden = false;
  $("time").hidden = true;
  const last = entries[0].order;
  const summary = last
    ? "ออเดอร์ล่าสุด #" + last.id + " · " + states[last.status] + " · ฿" + last.total
    : "ออเดอร์ของฉัน";
  const banner = summary + (entries[0].failed ? " · อัปเดตไม่ได้" : "") + "   ดูสถานะ →";
  if ($("track").textContent !== banner) $("track").textContent = banner;
  if ($("orders").hidden) return;
  const entry = entries[selected], o = entry.order;
  const select = $("orderList");
  select.hidden = entries.length < 2;
  const opts = entries.map((v,i) => '<option value="'+i+'">'+
    (v.order ? "#"+esc(v.order.id)+" · "+states[v.order.status] : "ออเดอร์ก่อนหน้า")+'</option>').join("");
  if (select.innerHTML !== opts) select.innerHTML = opts;
  select.value = String(selected);
  const busy = pendingChecks.has(entry.receipt);
  $("refreshOrder").disabled = busy;
  const stamp = entry.checked ? "ล่าสุด " + timeString(entry.checked) : "";
  $("updated").textContent = !saved ? "เก็บข้อมูลไม่ได้ โปรดอย่าปิดหน้านี้" :
    entry.failed ? "อัปเดตไม่ได้ โปรดลองอีกครั้ง " + stamp :
    stamp + (o && o.status < 2 ? " · ทุก 10 วินาที" : "") || "กำลังโหลดสถานะ…";
  if (!o) {
    $("orderBody").textContent = entry.failed ? "ไม่พบสถานะ กรุณาสอบถามพนักงาน" : "กำลังตรวจสอบออเดอร์…";
    $("bill").hidden = true;
    return;
  }
  const cancelled = o.status === 3;
  const steps = states.slice(0,3).map((label,i) =>
    '<li class="'+(i <= o.status ? "reached" : "")+'" '+
    (i===o.status?'aria-current="step"':'')+'><span>'+(i<o.status || o.status===2 ? "✓" : i+1)+'</span>'+label+'</li>').join("");
  const content = '<div class="order-state'+(cancelled?' void':'')+'">'+
    '<div class="ticket">โต๊ะ '+esc(o.seat)+'   /   ออเดอร์ #'+esc(o.id)+'</div>'+
    '<h2>'+states[o.status]+'</h2><p>'+details[o.status]+'</p></div>'+
    (cancelled?'':'<ol class="steps">'+steps+'</ol>');
  if ($("orderBody").innerHTML !== content) $("orderBody").innerHTML = content;
  $("bill").hidden = false;
  $("bill").innerHTML = '<h3>รายการที่สั่ง</h3>'+
    (entry.lines || []).map(l => '<div class="bill-row"><span>'+esc(l.name)+' × '+esc(l.qty)+'</span><strong>฿'+l.qty*l.price+'</strong></div>').join("")+
    (entry.memo ? '<p class="memo">หมายเหตุ · '+esc(entry.memo)+'</p>' : "")+
    '<div class="bill-row total"><strong>'+(cancelled?'ยอดที่ยกเลิก':'ยอดรวม')+'</strong><strong>฿'+esc(o.total)+'</strong></div>'+
    (cancelled?'':'<span class="pay">ชำระที่ร้าน</span>');
}

async function refreshOrders(manual = false) {
  if (!backend || document.hidden || !cart.orders.length) return;
  const focus = $("orders").hidden ? 0 : selected;
  const targets = manual ? [cart.orders[focus]] : cart.orders.filter(e => !e.order || e.order.status < 2 || e.failed);
  await Promise.all(targets.map(async entry => {
    const r = entry.receipt;
    if (pendingChecks.has(r)) return;
    pendingChecks.add(r);
    if (manual) renderOrders();
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 9000);
    try {
      const request = db.rpc("track_order", {r});
      const o = await check(request.abortSignal(controller.signal));
      if (!o || !states[o.status] || (entry.order && o.id !== entry.order.id)) throw Error();
      entry.order = o;
      entry.checked = Date.now();
      entry.failed = false;
    } catch {
      entry.failed = true;
    } finally {
      clearTimeout(timeout);
      pendingChecks.delete(r);
      persistCart();
      renderOrders();
    }
  }));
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
  if (seat) storeCart();
  $("orderBrand").textContent = data.shop;
  $("orderMore").hidden = !seat;
}
if (code) {
  renderOrders();
  if (onOrdersPage()) showOrders(false);
  refreshOrders();
  setInterval(() => refreshOrders(), 10000);
  document.addEventListener("visibilitychange", () => refreshOrders());
  window.addEventListener("online", () => refreshOrders());
  window.addEventListener("popstate", () => {
    if (onOrdersPage()) showOrders(false);
    else showStore();
  });
}
start();
