// ===== عدّل البيانات من هنا بس =====
const SHOP = {
  whatsapp: "201055851000", // رقم مسيره بكود مصر
  price: "1200 EGP",       // سعر الطقم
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
  const text = `أهلاً مسيره، عايز أطلب The curve set\nاللون: ${color}\nالمقاس: ${size.value}\nالشحن: مجاني داخل الإسكندرية`;
  $("#msg").textContent = "";
  window.open(`https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(text)}`, "_blank");
});

$("#year").textContent = new Date().getFullYear();

// Story thread draws as you scroll; the Masera patch follows its moving tip.
const story = $("#journey");
const thread = $("#thread");
const patch = story.querySelector(".patch");
const storyCopy = story.querySelector(".journey-copy");

if (!matchMedia("(prefers-reduced-motion: reduce)").matches && thread && patch) {
  const length = thread.getTotalLength();
  thread.style.strokeDasharray = length;
  thread.style.strokeDashoffset = length;

  const updateStoryMotion = () => {
    const box = story.getBoundingClientRect();
    const progress = Math.min(1, Math.max(0, (innerHeight * .82 - box.top) / (box.height + innerHeight * .25)));
    const point = thread.getPointAtLength(length * progress);
    const svgBox = thread.ownerSVGElement.getBoundingClientRect();

    patch.style.left = (point.x / 100 * svgBox.width) + "px";
    patch.style.top = (point.y / 300 * svgBox.height) + "px";
    patch.style.transform = "translate(-50%, -50%)";
    patch.style.opacity = progress > .015 ? "1" : "0";
    thread.style.strokeDashoffset = length * (1 - progress);

    if (storyCopy) {
      const reveal = Math.min(1, Math.max(0, (progress - .12) / .24));
      storyCopy.style.opacity = reveal;
      storyCopy.style.transform = "translateY(" + ((1 - reveal) * 24) + "px)";
    }
  };

  addEventListener("scroll", updateStoryMotion, { passive: true });
  addEventListener("resize", updateStoryMotion);
  updateStoryMotion();
} else if (storyCopy) {
  storyCopy.style.opacity = "1";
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
