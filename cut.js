/* Content first: edit these arrays to change products, buyers, exhibitions, certificates or questions. */
{
const $ = id => document.getElementById(id);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const products = [
  ["fries","French Fries",0,"The classic straight cut. Golden outside, fluffy inside."],
  ["crinkle","Crinkle Cut Fries",0,"Ridges that hold on to dips and seasoning."],
  ["super","Super Crisp Fries",0,"Coated, so the crunch lasts longer on the plate."],
  ["masala","Masala Coated Fries",0,"Fries in an Indian spice coating."],
  ["wedges","Spicy Wedges",0,"Chunky skin-on wedges with a spicy seasoning."],
  ["hash","Hash Brown",1,"Shredded potato, pressed and ready for breakfast."],
  ["oval","Oval Hash Brown",1,"Sized for a bun or a breakfast tray."],
  ["rect","Rectangle Hash Brown",1,"Uniform, stackable and evenly crisp."],
  ["burger","Veg Burger Patty",2,"A vegetable patty that holds together on the grill."],
  ["herb","Herb Chilli Patty",2,"Potato patty with green herbs and chilli."],
  ["tikki","Aloo Tikki",2,"The street-food classic, ready to fry."],
  ["garlic","Chilli Garlic Bites",2,"Bite-sized potato snacks with garlic and chilli."],
  ["finger","Veggie Fingers",2,"Crumbed vegetable sticks for snacks and kids' menus."],
  ["shotz","Potato Cheese Shotz",2,"Crunchy potato shell, melted cheese centre."]
];
const groups = ["Fries and wedges","Hash browns","Patties and bites"];
const buyers = [
  ["Restaurants and QSR","Fries and hash browns that hold their crunch from fryer to table.",["super","crinkle","oval"]],
  ["Hotels and catering","Patties, tikkis and bites for buffets, banquets and room service.",["herb","tikki","garlic"]],
  ["Shops and supermarkets","Snacks shoppers can fry, bake or air-fry at home.",["fries","finger","shotz"]],
  ["Importers and distributors","Container loads, with export paperwork and cold-chain shipping.",["fries","masala","burger"]]
];
const shows = [["foodex","FOODEX Japan 2026","Funwave stand at FOODEX Japan"],["fha","FHA Food & Beverage, Singapore","Funwave stand at FHA in Singapore"],["wofex","WOFEX, Philippines","Funwave stand at WOFEX"],["cricket","Funwave Cricket Tournament 2024","Winning team at the Funwave Cricket Tournament"]];
const certs = [["iso","ISO 22000"],["haccp","HACCP"],["brcgs","BRCGS"],["fssai","FSSAI"],["apeda","APEDA"],["jamiat","Halal (Jamiat)"],["sedex","Sedex"]];
const faqs = [
  ["Do you export outside India?","Yes. We supply importers and distributors overseas. Tell us your destination port and we'll quote with shipping options."],
  ["Can I get samples first?","Yes. Select the products you want and tell us where you are. We'll arrange samples together with prices."],
  ["What is the minimum order?","It depends on the product and destination. Share your expected monthly volume and we'll suggest pack sizes and an order quantity."],
  ["How are the products stored and cooked?","Store at −18 °C or below. Cook straight from frozen: deep-fry, air-fry or oven-bake, depending on the product."]
];
const name = id => products.find(p => p[0] === id)[1];
const plus = `<svg width="18" height="18" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M2 9h14"/><path d="M9 2v14"/></svg>`;

/* render */
$("wall").innerHTML = products.map(([id],i) => `<div class="slat" style="--i:${i}"><img src="img/${id}.jpg" alt="" draggable="false"></div>`).join("");
$("list").innerHTML = groups.map((g,k) => `<div><h3>${g}</h3><ul>${products.filter(p => p[2] === k).map(([id,n]) => `<li><button type="button" class="line" data-add="${id}"><img src="img/${id}.jpg" alt="" loading="lazy">${n}<i>${plus}</i></button></li>`).join("")}</ul></div>`).join("");
$("whoList").innerHTML = buyers.map(([n],i) => `<li><button type="button" data-who="${i}">${n}</button></li>`).join("");
$("shows").innerHTML = shows.map(([,n],i) => `<li><button type="button" data-show="${i}">${n}</button></li>`).join("");
$("certs").innerHTML = certs.map(([f,n]) => `<li><img src="img/${f}.png" alt="" loading="lazy">${n}</li>`).join("");
$("qs").innerHTML = faqs.map(([q,a],i) => `<details${i?"":" open"}><summary>${q}${plus}</summary><p>${a}</p></details>`).join("");

/* menu */
const menu = o => { $("nav").classList.toggle("open", o); $("burger").setAttribute("aria-expanded", o); };
$("burger").onclick = () => menu(!$("nav").classList.contains("open"));
$("nav").addEventListener("click", e => e.target.closest("a") && menu(false));
addEventListener("keydown", e => e.key === "Escape" && menu(false));

/* enquiry, kept for this browser tab only */
const fields = ["fname","fcompany","femail","ftype","fmsg"];
let picked = [], at = 0, who = 0;
try { const d = JSON.parse(sessionStorage.getItem("funwave-enquiry") || "{}");
  picked = (d.picked || []).filter(id => products.some(p => p[0] === id)); fields.forEach(f => { if (d[f]) $(f).value = d[f]; }); } catch {}
const save = () => { try { sessionStorage.setItem("funwave-enquiry", JSON.stringify({picked, ...Object.fromEntries(fields.map(f => [f, $(f).value]))})); } catch {} };
const paint = () => {
  document.querySelectorAll("[data-add]").forEach(b => b.setAttribute("aria-pressed", picked.includes(b.dataset.add)));
  $("cAdd").textContent = picked.includes(products[at][0]) ? "Remove from enquiry" : "Add to enquiry";
  const s = document.querySelector("[data-set]"); if (s) s.textContent = buyers[who][2].every(p => picked.includes(p)) ? "Added to enquiry" : "Add all three";
  $("count").hidden = !picked.length; $("count").textContent = picked.length;
  $("picked").innerHTML = picked.length ? picked.map(id => `<button type="button" data-drop="${id}" aria-label="Remove ${name(id)}">${name(id)}<svg width="12" height="12" stroke="currentColor" stroke-width="1.6"><path d="m1 1 10 10M11 1 1 11"/></svg></button>`).join("") : `<span>None selected. <a href="#range">Choose from the range</a> or describe what you need.</span>`;
  save(); };
const flip = id => { picked = picked.includes(id) ? picked.filter(x => x !== id) : [...picked, id]; paint(); };
document.addEventListener("click", e => { const b = e.target.closest("[data-add],[data-set],[data-drop]"); if (!b) return;
  if (b.dataset.add) flip(b.dataset.add); else if (b.dataset.drop) flip(b.dataset.drop); else { picked = [...new Set([...picked, ...buyers[who][2]])]; paint(); } });
$("cAdd").onclick = () => flip(products[at][0]);
$("form").addEventListener("input", save);

/* the wall: position across it chooses the slice, so it works the same for mouse, touch and keys */
const wall = $("wall"), slats = [...wall.children];
const open = i => { at = Math.max(0, Math.min(products.length - 1, i));
  slats.forEach((s,k) => s.classList.toggle("on", k === at));
  $("cName").textContent = products[at][1]; $("cText").textContent = products[at][3];
  wall.setAttribute("aria-valuenow", at + 1); wall.setAttribute("aria-valuetext", products[at][1]);
  paint(); };
const scrub = e => { const b = wall.getBoundingClientRect(), i = Math.floor((e.clientX - b.left) / b.width * products.length); if (i !== at) open(i); };
wall.addEventListener("pointermove", scrub); wall.addEventListener("pointerdown", scrub);
wall.addEventListener("keydown", e => { const to = {ArrowRight:at+1, ArrowUp:at+1, ArrowLeft:at-1, ArrowDown:at-1, Home:0, End:13}[e.key]; if (to !== undefined) { e.preventDefault(); open(to); } });
$("prev").onclick = () => open((at + 13) % 14); $("next").onclick = () => open((at + 1) % 14);
open(0);

/* buyers */
const pickWho = i => { who = i; document.querySelectorAll("[data-who]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.who === i));
  $("whoShow").innerHTML = `<div class="trio">${buyers[i][2].map(p => `<figure><img src="img/${p}.jpg" alt=""><figcaption>${name(p)}</figcaption></figure>`).join("")}</div><div class="deal"><p>${buyers[i][1]}</p><button type="button" class="btn" data-set></button></div>`; paint(); };
$("whoList").addEventListener("click", e => { const b = e.target.closest("button"); if (b) pickWho(+b.dataset.who); });
pickWho(0);

/* exhibitions: each photo arrives in fourteen vertical cuts */
const stage = $("stage"), N = 14; let turn = 0;
const photo = i => { const m = new Image(); m.src = `img/${shows[i][0]}.jpg`; m.alt = shows[i][2]; return m; };
const show = async i => { const mine = ++turn;
  document.querySelectorAll("[data-show]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.show === i));
  const full = photo(i); try { await full.decode(); } catch {} if (mine !== turn) return;
  if (calm || !full.animate) return stage.replaceChildren(full);
  const cuts = Array.from({length:N}, (_,k) => { const c = photo(i), l = k/N*100, r = 100 - (k+1)/N*100 - .05; c.alt = ""; c.dataset.cut = "";
    c.style.clipPath = `inset(0 ${r}% 0 ${l}%)`; stage.append(c);
    const from = k % 2 ? `inset(100% ${r}% 0 ${l}%)` : `inset(0 ${r}% 100% ${l}%)`;
    return c.animate({clipPath:[from, `inset(0 ${r}% 0 ${l}%)`]}, {duration:850, delay:k*38, easing:"cubic-bezier(.65,0,.2,1)", fill:"backwards"}).finished; });
  await Promise.allSettled(cuts); if (mine === turn) stage.replaceChildren(full); };
$("shows").addEventListener("click", e => { const b = e.target.closest("button"); if (b) show(+b.dataset.show); });
const enter = new IntersectionObserver(e => { if (e[0].isIntersecting) { enter.disconnect(); show(0); } }, {threshold:.25}); enter.observe(stage);

/* form */
$("form").addEventListener("submit", e => { e.preventDefault();
  const bad = !$("fname").value.trim() ? ["fname","Add your name so we know who to reply to."] : !$("femail").value || !$("femail").checkValidity() ? ["femail","Add an email address, like name@company.com."] : null;
  $("err").textContent = bad ? bad[1] : ""; if (bad) return $(bad[0]).focus();
  const v = f => $(f).value.trim();
  const text = "Hello Funwave, I'd like a quote.\n\n" + [picked.length && "Products: " + picked.map(name).join(", "), "Name: " + v("fname"), v("fcompany") && "Company: " + v("fcompany"), "Email: " + v("femail"), "Business: " + v("ftype"), v("fmsg") && "Details: " + v("fmsg")].filter(Boolean).join("\n");
  $("msg").textContent = text; $("viaWa").href = "https://wa.me/919426122518?text=" + encodeURIComponent(text);
  $("viaMail").href = "mailto:business@funwave.in?subject=Quote%20request&body=" + encodeURIComponent(text);
  $("form").hidden = true; $("ready").hidden = false; $("copy").textContent = "Copy text"; $("ready").focus(); });
$("edit").onclick = () => { $("ready").hidden = true; $("form").hidden = false; $("fname").focus(); };
$("copy").onclick = async () => { try { await navigator.clipboard.writeText($("msg").textContent); $("copy").textContent = "Copied"; } catch { $("copy").textContent = "Select the text to copy"; } };
}
