const icons = [
  '<!-- @license lucide-static v0.468.0 - ISC -->\n<svg\n  class="lucide lucide-layout-dashboard"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <rect width="7" height="9" x="3" y="3" rx="1" />\n  <rect width="7" height="5" x="14" y="3" rx="1" />\n  <rect width="7" height="9" x="14" y="12" rx="1" />\n  <rect width="7" height="5" x="3" y="16" rx="1" />\n</svg>\n',
  '<!-- @license lucide-static v0.468.0 - ISC -->\n<svg\n  class="lucide lucide-utensils"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />\n  <path d="M7 2v20" />\n  <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />\n</svg>\n',
  '<!-- @license lucide-static v0.468.0 - ISC -->\n<svg\n  class="lucide lucide-shapes"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z" />\n  <rect x="3" y="14" width="7" height="7" rx="1" />\n  <circle cx="17.5" cy="17.5" r="3.5" />\n</svg>\n',
  '<!-- @license lucide-static v0.468.0 - ISC -->\n<svg\n  class="lucide lucide-badge-percent"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />\n  <path d="m15 9-6 6" />\n  <path d="M9 9h.01" />\n  <path d="M15 15h.01" />\n</svg>\n',
  '<!-- @license lucide-static v0.468.0 - ISC -->\n<svg\n  class="lucide lucide-trash-2"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M3 6h18" />\n  <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />\n  <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />\n  <line x1="10" x2="10" y1="11" y2="17" />\n  <line x1="14" x2="14" y1="11" y2="17" />\n</svg>\n',
  '<!-- @license lucide-static v0.468.0 - ISC -->\n<svg\n  class="lucide lucide-history"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />\n  <path d="M3 3v5h5" />\n  <path d="M12 7v5l4 2" />\n</svg>\n',
  '<!-- @license lucide-static v0.468.0 - ISC -->\n<svg\n  class="lucide lucide-store"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" />\n  <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />\n  <path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4" />\n  <path d="M2 7h20" />\n  <path d="M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7" />\n</svg>\n',
  '<!-- @license lucide-static v0.468.0 - ISC -->\n<svg\n  class="lucide lucide-qr-code"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <rect width="5" height="5" x="3" y="3" rx="1" />\n  <rect width="5" height="5" x="16" y="3" rx="1" />\n  <rect width="5" height="5" x="3" y="16" rx="1" />\n  <path d="M21 16h-3a2 2 0 0 0-2 2v3" />\n  <path d="M21 21v.01" />\n  <path d="M12 7v3a2 2 0 0 1-2 2H7" />\n  <path d="M3 12h.01" />\n  <path d="M12 3h.01" />\n  <path d="M12 16v.01" />\n  <path d="M16 12h1" />\n  <path d="M21 12v.01" />\n  <path d="M12 21v-1" />\n</svg>\n',
  '<!-- @license lucide-static v0.468.0 - ISC -->\n<svg\n  class="lucide lucide-user"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />\n  <circle cx="12" cy="7" r="4" />\n</svg>\n',
  '<!-- @license lucide-static v0.468.0 - ISC -->\n<svg\n  class="lucide lucide-clipboard-list"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />\n  <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />\n  <path d="M12 11h4" />\n  <path d="M12 16h4" />\n  <path d="M8 11h.01" />\n  <path d="M8 16h.01" />\n</svg>\n',
  '<!-- @license lucide-static v0.468.0 - ISC -->\n<svg\n  class="lucide lucide-armchair"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3" />\n  <path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z" />\n  <path d="M5 18v2" />\n  <path d="M19 18v2" />\n</svg>\n',
  '<!-- @license lucide-static v0.468.0 - ISC -->\n<svg\n  class="lucide lucide-log-out"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />\n  <polyline points="16 17 21 12 16 7" />\n  <line x1="21" x2="9" y1="12" y2="12" />\n</svg>\n',
];
let orders = [],
  state = "loading",
  charts = [],
  timer,
  fetching = false,
  tables = [],
  chosen = 1;
function toast(s) {
  clearTimeout(timer);
  $("notice").textContent = s;
  timer = setTimeout(() => ($("notice").textContent = ""), 3500);
}
function renderNav(i) {
  charts.forEach((c) => c.destroy());
  charts = [];
  $("tools").innerHTML = [0, 9, 10, 1, 2, 3, 4, 5, 6, 7, 8, 11]
    .map((j) =>
      B(
        icons[j] +
          (titles[j] || "ออกจากระบบ") +
          (j === 9 ? '<em id="badge"></em>' : ""),
        j === 11 ? "logout()" : "show(" + j + ")",
        i === j,
      ),
    )
    .join("");
  badge();
}
function badge() {
  if ($("badge"))
    $("badge").textContent = orders.filter((o) => o.status === 0).length || "";
}
function overview(f, a, c) {
  let sold = a.filter((m) => m.sold).length;
  f.innerHTML = `<div class="actions">${B("+ เพิ่มเมนู", "editMenu()", true)}${B("ส่งออก CSV", "csv()")}</div>
 <div class="grid">${["เมนูทั้งหมด", "พร้อมขาย", "หมดวันนี้", "หมวดหมู่"].map((s, i) => `<div class="panel stat">${icons[[1, 9, 5, 2][i]]}<div>${s}<h2>${[a.length, a.length - sold, sold, c.length][i]}</h2></div></div>`).join("")}</div>
 <div class="split"><div class="panel"><h5>สัดส่วนเมนู</h5><div class="plot"><canvas id="pie"></canvas></div></div><div class="panel"><h5>จำนวนเมนูตามหมวดหมู่</h5><div class="plot"><canvas id="bars"></canvas></div></div></div>
 <div class="split"><div class="panel"><h5>กิจกรรมล่าสุด</h5>${
   historyRows
     .slice(0, 4)
     .map(
       (h) =>
         '<p class="recent">' +
         esc(h.action) +
         "<small>" +
         new Date(h.created).toLocaleString("th-TH") +
         "</small></p>",
     )
     .join("") || "ยังไม่มีการแก้ไขเมนู"
 }<br>${B("ดูประวัติ", "show(5)")}</div>
 <div class="panel"><h5>เมนูในร้าน</h5><div class="mini">${a
   .slice(0, 4)
   .map(
     (m) =>
       `<button onclick="editMenu(${data.items.indexOf(m)})"><img src="${photo(m.img)}">${esc(m.name)}<br>฿${price(m)}</button>`,
   )
   .join("")}</div>${B("จัดการเมนู", "show(1)")}</div></div>`;
  let colors = [
      "#805131",
      "#c78f55",
      "#83916b",
      "#e4c59b",
      "#b26c61",
      "#657e80",
    ],
    counts = c.map((k) => a.filter((m) => m.cat === k).length);
  for (let id of ["pie", "bars"]) {
    const pie = id === "pie",
      color = getComputedStyle(f).color;
    if (!a.length) {
      $(id).parentElement.textContent = "ยังไม่มีเมนู";
      continue;
    }
    charts.push(
      new Chart($(id), {
        type: pie ? "doughnut" : "bar",
        data: {
          labels: c,
          datasets: [
            {
              label: "จำนวนเมนู",
              data: counts,
              backgroundColor: colors,
              borderWidth: 0,
              borderRadius: 4,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          indexAxis: pie ? "x" : "y",
          plugins: {
            legend: {
              display: pie,
              position: "right",
              labels: { color, usePointStyle: true, padding: 16 },
            },
          },
          scales: pie
            ? {}
            : {
                x: { beginAtZero: true, ticks: { precision: 0, color } },
                y: { ticks: { color }, grid: { display: false } },
              },
        },
      }),
    );
  }
}
const setup =
  '<div class="panel">เปิดใช้ระบบโต๊ะโดยรัน <a class="text-decoration-underline" href="orders.sql" target="_blank">orders.sql</a> ใน Supabase SQL Editor แล้วโหลดหน้าใหม่</div>';
async function pollOrders() {
  if (!backend || document.hidden || fetching) {
    if (!backend) {
      state = "setup";
      if (tab === 9) renderQueue();
    }
    return;
  }
  fetching = true;
  try {
    let base = () =>
      db.from("cafe_orders").select("id,seat,lines,total,note,created,status");
    let [open, closed] = await Promise.all([
      check(base().lt("status", 2).order("id")),
      check(
        base().gte("status", 2).order("id", { ascending: false }).limit(30),
      ),
    ]);
    if (
      state === "ready" &&
      open.some((o) => !orders.some((x) => x.id === o.id))
    )
      toast("มีออเดอร์ใหม่");
    orders = open.concat(closed);
    state = "ready";
    badge();
  } catch (e) {
    state = e.code === "PGRST205" ? "setup" : "error";
  } finally {
    fetching = false;
    if (tab === 9) renderQueue();
  }
}
function renderQueue() {
  $("body").innerHTML =
    state === "setup"
      ? setup
      : state !== "ready"
        ? state === "loading"
          ? "กำลังโหลด…"
          : "โหลดไม่ได้ กำลังลองอีกครั้ง"
        : `<p>อัปเดตทุก 10 วินาที · แสดงงานค้างและงานที่ปิดล่าสุด 30 รายการ</p>${orders.map((o) => `<div class="panel"><h5>โต๊ะ ${o.seat}　#${o.id} · ${["รอรับ", "กำลังทำ", "เสิร์ฟแล้ว", "ยกเลิก"][o.status]}</h5>${new Date(o.created).toLocaleString("th-TH")}<hr>${o.lines.map((l) => esc(l.name) + " × " + l.qty + "　฿" + l.price * l.qty).join("<br>")}<p>${esc(o.note)}</p><strong>รวม ฿${o.total}</strong>　${o.status < 2 ? B(o.status ? "เสิร์ฟแล้ว" : "รับออเดอร์", "progressOrder(" + o.id + "," + o.status + "," + (o.status + 1) + ")", true) + B("ยกเลิก", "progressOrder(" + o.id + "," + o.status + ",3)") : ""}</div>`).join("") || '<div class="panel">ยังไม่มีออเดอร์</div>'}`;
}
async function progressOrder(id, old, status) {
  if (status === 3 && !confirm("ยกเลิกออเดอร์ #" + id + "?")) return;
  try {
    await check(
      db
        .from("cafe_orders")
        .update({ status })
        .eq("id", id)
        .eq("status", old)
        .select("id")
        .single(),
    );
    await pollOrders();
  } catch {
    toast("สถานะเปลี่ยนแล้วหรือบันทึกไม่ได้");
    pollOrders();
  }
}
async function tablePage() {
  if (!backend) {
    $("body").innerHTML = setup;
    return;
  }
  try {
    tables = await check(db.from("cafe_tables").select().order("seat"));
    if (tab !== 10) return;
    $("body").innerHTML =
      (!rev ? "<p>ยังรับออเดอร์ไม่ได้ กรุณาบันทึกเมนูชุดแรก</p>" +
        B("บันทึกเมนูชุดแรก", "initializeMenu()", true) : "") +
      B("+ เพิ่มโต๊ะ", "newSeat()", true) +
      '<div class="split"><div class="panel">' +
      tables
        .map((t) =>
          B(
            "โต๊ะ " + t.seat + (t.enabled ? "" : " · ปิด"),
            "chosen=" + t.seat + ";tablePage()",
            chosen === t.seat,
          ),
        )
        .join("") +
      '</div><div id="ticket" class="panel"></div></div>';
    let t = tables.find((t) => t.seat === chosen);
    if (!t) return;
    let url = document.baseURI + "?table=" + encodeURIComponent(t.token);
    $("ticket").innerHTML =
      "<h5>โต๊ะ " +
      chosen +
      '</h5><div id="qr"></div><p>ใช้ QR นี้เฉพาะที่โต๊ะ ' +
      chosen +
      "</p>" +
      B("ดาวน์โหลด PNG", "downloadQR()") +
      ' <a target="_blank" href="' +
      url +
      '">ทดสอบ ↗</a><hr>' +
      B(t.enabled ? "ปิดรับออเดอร์" : "เปิดรับออเดอร์", "updateSeat(false)") +
      B("เปลี่ยน QR", "updateSeat(true)");
    new QRCode($("qr"), { text: url, width: 224, height: 224 });
  } catch (e) {
    if (tab === 10)
      $("body").innerHTML =
        e.code === "PGRST205" ? setup : "โหลดโต๊ะไม่ได้ " + esc(e.message);
  }
}
async function updateSeat(reset) {
  let t = tables.find((t) => t.seat === chosen);
  if (!t || (reset && !confirm("QR เดิมจะใช้ไม่ได้ ต้องพิมพ์ใหม่ ยืนยัน?"))) return;
  try {
    await check(
      db
        .from("cafe_tables")
        .update(
          reset ? { token: crypto.randomUUID() } : { enabled: !t.enabled },
        )
        .eq("seat", chosen)
        .select()
        .single(),
    );
    tablePage();
  } catch (e) {
    alert(e.message);
  }
}
async function newSeat() {
  let seat = Number(prompt("หมายเลขโต๊ะ 1–999"));
  if (!Number.isInteger(seat) || seat < 1 || seat > 999) return;
  try {
    await check(db.from("cafe_tables").insert({ seat }));
    chosen = seat;
    tablePage();
  } catch (e) {
    alert(e.message);
  }
}
document.querySelector("header button").addEventListener("click", () => {
  if (!$("studio").hidden && tab === 0) show(0);
});
