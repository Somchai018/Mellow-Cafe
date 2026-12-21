let historyRows = [],
  tab = 0,
  busy = false;
const titles = [
  "Dashboard",
  "จัดการเมนู",
  "หมวดหมู่",
  "โปรโมชั่น",
  "ถังขยะ",
  "ประวัติ",
  "ข้อมูลร้าน",
  "QR Menu",
  "บัญชี",
];
const B = (label, action, active = false) =>
  '<button type=button class="' +
  (active ? "active" : "") +
  '" onclick="' +
  action +
  '">' +
  label +
  "</button>";
const field = (label, key, value = "", attrs = "") =>
  "<label>" +
  label +
  '<input name="' +
  key +
  '" value="' +
  esc(value) +
  '" ' +
  attrs +
  "></label>";
const live = () => data.items.filter((x) => !x.deleted);
$("hint").textContent = backend
  ? "สำหรับผู้ดูแลร้าน"
  : local
    ? "โหมดทดสอบบนเครื่อง • ข้อมูลเก็บในเบราว์เซอร์"
    : "ยังไม่ได้ตั้งค่า Supabase";
$("login").onsubmit = async (e) => {
  e.preventDefault();
  try {
    let user = $("user").value.trim(),
      password = $("pw").value;
    if (backend) {
      let { user: account } = await check(
        db.auth.signInWithPassword({
          email: user === "admin" ? adminEmail : user,
          password,
        }),
      );
      await check(db.from("managers").select().eq("uid", account.id).single());
    } else if (!local || user !== "admin" || !(await validDemo(password)))
      throw Error("ตรวจสอบบัญชีหรือการตั้งค่า");
    await read();
    if (backend) {
      let archive = await check(db.from("archive").select().maybeSingle());
      data.items.push(...(archive?.items || []));
      historyRows = await check(
        db
          .from("history")
          .select()
          .order("id", { ascending: false })
          .limit(100),
      );
    } else historyRows = JSON.parse(localStorage.mellowLog || "[]");
    $("login").reset();
    $("login").hidden = true;
    $("studio").hidden = false;
    show(0);
  } catch (err) {
    alert("เข้าสู่ระบบไม่ได้ • " + err.message);
  }
};
async function save(note, change) {
  if (busy) return;
  busy = true;
  const before = structuredClone(data);
  try {
    change();
    const logs = [
      { created: new Date().toISOString(), action: note },
      ...historyRows,
    ].slice(0, 100);
    if (backend)
      await check(
        db.rpc("publish_menu", {
          expected: rev,
          payload: { ...data, items: live() },
          trash: data.items.filter((m) => m.deleted),
          note,
        }),
      );
    else {
      if ((JSON.parse(localStorage.mellow || "{}").rev || 0) !== rev)
        throw Error("กรุณาโหลดใหม่");
      localStorage.mellow = JSON.stringify({ body: data, rev: rev + 1 });
      try {
        localStorage.mellowLog = JSON.stringify(logs);
      } catch {}
    }
    rev++;
    historyRows = logs;
    $("modal").close();
    show(tab === 6 ? 0 : tab);
  } catch (e) {
    data = before;
    alert(e.message);
  } finally {
    busy = false;
  }
}
function show(i) {
  tab = i;
  $("tools").innerHTML =
    titles.map((s, j) => B(s, "show(" + j + ")", i === j)).join("") +
    B("ออกจากระบบ", "logout()");
  $("title").textContent = titles[i];
  let f = $("body"),
    a = live(),
    c = data.categories;
  if (i === 0)
    f.innerHTML =
      "<div class=grid>" +
      ["เมนูทั้งหมด", "พร้อมขาย", "หมดวันนี้", "หมวดหมู่"]
        .map(
          (s, j) =>
            "<div class=panel>" +
            s +
            "<h2>" +
            [
              a.length,
              a.filter((m) => !m.sold).length,
              a.filter((m) => m.sold).length,
              c.length,
            ][j] +
            "</h2></div>",
        )
        .join("") +
      "</div><div class=panel><h5>จำนวนเมนูตามหมวดหมู่</h5>" +
      c
        .map((x) => {
          let n = a.filter((m) => m.cat === x).length;
          return (
            "<p>" +
            esc(x) +
            '<meter max="' +
            Math.max(1, a.length) +
            '" value="' +
            n +
            '"></meter>' +
            n +
            "</p>"
          );
        })
        .join("") +
      "</div>" +
      B("+ เพิ่มเมนู", "editMenu()", true) +
      B("จัดการเมนู", "show(1)") +
      B("ส่งออก CSV", "csv()");
  if ([1, 3, 4].includes(i)) {
    f.innerHTML =
      '<div class="mt-3"><input id=filter placeholder="ค้นหาเมนู / หมวดหมู่"> ' +
      (i === 1
        ? B("+ เพิ่มเมนู", "editMenu()", true)
        : i === 3
          ? "แก้ไขส่วนลดที่เมนู ตั้ง 0 เพื่อหยุดโปรโมชั่น"
          : "") +
      "</div><div id=rows></div>";
    ($("filter").oninput = () => {
      $("rows").innerHTML =
        data.items
          .map((m, j) =>
            !!m.deleted !== (i === 4) ||
            !(m.name + m.cat + m.en)
              .toLowerCase()
              .includes($("filter").value.toLowerCase())
              ? ""
              : '<div class=line><img src="' +
                photo(m.img) +
                '"><span>' +
                esc(m.name) +
                " · " +
                esc(m.cat) +
                "<br>฿" +
                price(m) +
                (m.discount ? " ลด " + m.discount + "%" : "") +
                (m.star ? " ★" : "") +
                "</span>" +
                (i === 4
                  ? B("กู้คืน", "toggle(" + j + ",1)")
                  : B(
                      m.sold ? "หมดวันนี้" : "พร้อมขาย",
                      "toggle(" + j + ",0)",
                    ) +
                    B(i === 3 ? "ตั้งส่วนลด" : "แก้ไข", "editMenu(" + j + ")") +
                    B("ลบ", "toggle(" + j + ",1)")) +
                "</div>",
          )
          .join("") || "<p class=mt-4>ไม่มีรายการ</p>";
    })();
  }
  if (i === 2)
    f.innerHTML =
      B("+ เพิ่มหมวดหมู่", "category()", true) +
      c
        .map(
          (s, j) =>
            "<div class=line><span>" +
            esc(s) +
            "</span>" +
            B("แก้ไข", "category(" + j + ")") +
            B("ลบ", "category(" + j + ",true)") +
            "</div>",
        )
        .join("");
  if (i === 5)
    f.innerHTML =
      historyRows
        .map(
          (r) =>
            "<div class=line>" +
            new Date(r.created).toLocaleString("th-TH") +
            " · " +
            esc(r.action) +
            "</div>",
        )
        .join("") || "ยังไม่มีประวัติ";
  if (i === 6)
    form(
      ["ชื่อร้าน", "หัวข้อแบนเนอร์", "เวลาเปิด", "ที่อยู่", "โทรศัพท์"]
        .map((s, j) => {
          let k = ["shop", "headline", "hours", "address", "phone"][j];
          return field(s, k, data[k], j < 2 ? "required maxlength=40" : "");
        })
        .join("") + upload,
      async (v, img) =>
        save("แก้ไขร้าน", () =>
          Object.assign(data, v, { banner: img || data.banner }),
        ),
    );
  if (i === 7) {
    let url = document.baseURI;
    f.innerHTML =
      "<p>" +
      esc(url) +
      "</p><div id=qr></div>" +
      B("ดาวน์โหลด PNG", "downloadQR()");
    new QRCode($("qr"), { text: url, width: 224, height: 224 });
  }
  if (i === 8)
    f.innerHTML = backend
      ? esc(db.auth.getUser ? "Admin" : "") +
        B("เปลี่ยนรหัสผ่าน", "changePass()")
      : "admin • โหมดทดสอบบนเครื่อง";
}
function downloadQR() {
  let a = document.createElement("a");
  a.href = $("qr").querySelector("canvas").toDataURL();
  a.download = "menu.png";
  a.click();
}
async function logout() {
  if (backend) await db.auth.signOut();
  location.reload();
}
function changePass() {
  form(
    field("รหัสใหม่", "password", "", "type=password minlength=12 required"),
    async (v) => {
      await check(db.auth.updateUser(v));
      $("modal").close();
      alert("เปลี่ยนแล้ว");
    },
  );
}
function toggle(j, del) {
  let m = data.items[j],
    key = del ? "deleted" : "sold";
  if (del && !m.deleted && !confirm("ย้าย " + m.name + " ไปถังขยะ?")) return;
  save(
    (del ? (m.deleted ? "กู้คืน " : "ลบ ") : "เปลี่ยนสถานะ ") + m.name,
    () => (m[key] = !m[key]),
  );
}
function category(j, remove) {
  let old = data.categories[j];
  if (remove) {
    if (data.items.some((m) => m.cat === old))
      return alert("ยังมีเมนูในหมวดนี้ รวมถึงถังขยะ");
    if (confirm("ลบ " + old + "?"))
      save("ลบ " + old, () => data.categories.splice(j, 1));
    return;
  }
  let s = prompt("ชื่อหมวดหมู่", old || "")?.trim();
  if (!s || [...data.categories, "ทั้งหมด", "แนะนำ", "โปรโมชั่น"].includes(s))
    return;
  save("จัดหมวด " + s, () => {
    data.categories[j ?? data.categories.length] = s;
    data.items.forEach((m) => {
      if (m.cat === old) m.cat = s;
    });
  });
}
const upload = field(
  "เปลี่ยนรูป",
  "file",
  "",
  'type=file accept="image/jpeg,image/png,image/webp"',
);
async function picture(file) {
  if (!file?.size) return;
  if (file.size > 8000000) throw Error("ไฟล์เกิน 8 MB");
  let im = await createImageBitmap(file),
    c = document.createElement("canvas"),
    r = Math.min(1, 1200 / Math.max(im.width, im.height));
  c.width = im.width * r;
  c.height = im.height * r;
  c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
  if (!backend) return c.toDataURL("image/webp", 0.75);
  let bucket = db.storage.from("mellow"),
    path = crypto.randomUUID() + ".webp";
  await check(
    bucket.upload(
      path,
      await new Promise((ok) => c.toBlob(ok, "image/webp", 0.8)),
    ),
  );
  return bucket.getPublicUrl(path).data.publicUrl;
}
function form(html, submit) {
  let f = $("edit");
  f.innerHTML =
    html +
    B("ยกเลิก", "cancelEdit()") +
    " <button class=active>บันทึก</button>";
  f.onsubmit = async (e) => {
    e.preventDefault();
    let btn = e.submitter;
    if (btn) btn.disabled = true;
    try {
      let v = Object.fromEntries(new FormData(f)),
        file = v.file;
      delete v.file;
      await submit(v, await picture(file));
    } catch (err) {
      alert(err.message);
    } finally {
      if (btn) btn.disabled = false;
    }
  };
  $("modal").showModal();
}
function cancelEdit() {
  $("modal").close();
}
$("modal").onclose = () => {
  if (tab === 6) show(0);
};
function editMenu(j) {
  let m = data.items[j] || {
    id: crypto.randomUUID(),
    img: "hero",
    price: 0,
    discount: 0,
  };
  form(
    "<h4>" +
      (j == null ? "เพิ่มเมนู" : "แก้ไขเมนู") +
      "</h4>" +
      field("ชื่อเมนู", "name", m.name, "required maxlength=60") +
      field("ชื่อภาษาอังกฤษ", "en", m.en) +
      "<label>หมวดหมู่<select required name=cat>" +
      data.categories
        .map(
          (x) =>
            "<option " +
            (x === m.cat ? "selected" : "") +
            ">" +
            esc(x) +
            "</option>",
        )
        .join("") +
      "</select></label>" +
      field("ราคา (บาท)", "price", m.price, "type=number min=0 required") +
      field(
        "ส่วนลด (%)",
        "discount",
        m.discount,
        "type=number min=0 max=100 required",
      ) +
      field("รายละเอียด", "desc", m.desc) +
      upload +
      field(
        "แนะนำ",
        "star",
        "yes",
        "type=checkbox " + (m.star ? "checked" : ""),
      ) +
      field(
        "หมดวันนี้",
        "sold",
        "yes",
        "type=checkbox " + (m.sold ? "checked" : ""),
      ),
    (v, img) => {
      if (!v.name.trim()) throw Error("ระบุชื่อเมนู");
      return save((j == null ? "เพิ่ม " : "แก้ไข ") + v.name, () => {
        data.items[j ?? data.items.length] = {
          ...m,
          ...v,
          price: +v.price,
          discount: +v.discount,
          img: img || m.img,
          star: !!v.star,
          sold: !!v.sold,
        };
        if (tab === 0) tab = 1;
      });
    },
  );
}
function csv() {
  let a = document.createElement("a");
  a.download = "menu.csv";
  a.href = URL.createObjectURL(
    new Blob([
      "\ufeff",
      [
        "ชื่อ,หมวด,ราคา,ส่วนลด,สถานะ",
        ...live().map((m) =>
          [m.name, m.cat, m.price, m.discount, m.sold ? "หมด" : "พร้อมขาย"]
            .map(
              (x) =>
                '"' +
                String(x)
                  .replace(/^([\s=+@-])/, "'$1")
                  .replaceAll('"', '""') +
                '"',
            )
            .join(","),
        ),
      ].join("\r\n"),
    ]),
  );
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
