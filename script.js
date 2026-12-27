// ===== عدّل البيانات من هنا بس =====
const SHOP = {
  whatsapp: "201055851000", // رقم مسيره بكود مصر
  price: "",               // مثال: "1200 EGP"
  sizes: ["M", "L", "XL"]  // راجع المقاسات المتاحة
};

const $ = (s) => document.querySelector(s);
$("#price").textContent = SHOP.price || "Ask us for the price";

// بنعمل زرار لكل مقاس من الليستة اللي فوق
SHOP.sizes.forEach((size) => {
  $("#sizes").insertAdjacentHTML("beforeend",
    `<label><input type="radio" name="size" value="${size}"><span>${size}</span></label>`);
});

// تغيير اللون بيغيّر صور المنتج
$("#colors").addEventListener("change", (e) => {
  const color = e.target.value;
  $("#setImg").src = `images/set-${color}.webp`;
  $("#setImg").alt = `${color} Masera set`;
  $("#stitch").src = `images/stitch-${color}.webp`;
});

$("#order").addEventListener("click", () => {
  const size = $('input[name="size"]:checked');
  const color = $('input[name="color"]:checked').value;
  if (!size) return ($("#msg").textContent = "Choose a size first.");
  if (!SHOP.whatsapp) return ($("#msg").textContent = "Ordering opens soon.");
  const text = `أهلاً مسيره، عايز أطلب The curve set\nاللون: ${color}\nالمقاس: ${size.value}`;
  $("#msg").textContent = "";
  window.open(`https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(text)}`, "_blank");
});

$("#year").textContent = new Date().getFullYear();

// الخيط بيترسم مع الـ scroll
const thread = $("#thread");
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  thread.style.strokeDasharray = "1";
  const draw = () => {
    const box = $("#journey").getBoundingClientRect();
    const done = Math.min(1, Math.max(0, (innerHeight - box.top) / box.height));
    thread.style.strokeDashoffset = 1 - done;
  };
  addEventListener("scroll", draw, { passive: true });
  draw();
}

// بننوّر زرار القسم اللي ظاهر في نص الشاشة
const links = document.querySelectorAll("nav a");
const spy = () => {
  links.forEach((link) => {
    const box = $(link.hash).getBoundingClientRect();
    const active = box.top <= innerHeight / 2 && box.bottom > innerHeight / 2;
    active ? link.setAttribute("aria-current", "true") : link.removeAttribute("aria-current");
  });
};
addEventListener("scroll", spy, { passive: true });
spy();
