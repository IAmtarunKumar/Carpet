// products.js
const IMG = (n) =>
  `https://images.unsplash.com/photo-1599058917212-d750089bc07e?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=${n}`;

const DB = {
  "cotton-yoga-mats": [
    { id:"ym-1", title:"Multicolor Handmade Knitted Premium Yoga Mat", price:3699, mrp:11600, off:"68%", badge:"Extra 50% OFF", image:IMG(1) },
    { id:"ym-2", title:"Green Handmade Knitted Cotton Yoga Mat",       price:3799, mrp:11200, off:"66%", badge:"Extra 50% OFF", image:IMG(2) },
    { id:"ym-3", title:"Coffee Handmade Knitted Cotton Yoga Mat",      price:3799, mrp:11200, off:"66%", badge:"Extra 50% OFF", image:IMG(3) },
    { id:"ym-4", title:"Grey Premium Handmade Knitted Cotton Mat",     price:3799, mrp:11200, off:"66%", badge:"Extra 50% OFF", image:IMG(4) },
    { id:"ym-5", title:"Indigo Block Print Yoga Mat",                  price:4099, mrp:11999, off:"65%", badge:"Extra 50% OFF", image:IMG(5) },
    { id:"ym-6", title:"Ochre Handloom Cotton Yoga Mat",               price:3899, mrp:10999, off:"64%", badge:"Extra 50% OFF", image:IMG(6) },
    { id:"ym-7", title:"Teal Paisley Cotton Yoga Mat",                 price:3999, mrp:10999, off:"64%", badge:"Extra 50% OFF", image:IMG(7) },
    { id:"ym-8", title:"Classic Stripe Cotton Yoga Mat",               price:3499, mrp: 9999, off:"65%", badge:"Extra 50% OFF", image:IMG(8) },
  ],
  "bedside-runners": [
    { id:"br-1", title:"Handwoven Bedside Runner – Sand",  price:2199, mrp:4999, off:"56%", badge:"Extra 50% OFF", image:IMG(9)  },
    { id:"br-2", title:"Handwoven Bedside Runner – Slate", price:2299, mrp:4999, off:"54%", badge:"Extra 50% OFF", image:IMG(10) },
    { id:"br-3", title:"Handwoven Bedside Runner – Moss",  price:2199, mrp:4999, off:"56%", badge:"Extra 50% OFF", image:IMG(11) },
    { id:"br-4", title:"Handwoven Bedside Runner – Rust",  price:2299, mrp:4999, off:"54%", badge:"Extra 50% OFF", image:IMG(12) },
  ],
  "mats-collection": [
    { id:"mc-1", title:"Doormat – Jute Blend", price:799,  mrp:1499, off:"47%", badge:"Extra 50% OFF", image:IMG(13) },
    { id:"mc-2", title:"Doormat – Chevron",    price:899,  mrp:1699, off:"47%", badge:"Extra 50% OFF", image:IMG(14) },
  ],
  "bath-mats": [
    { id:"bm-1", title:"Cotton Bath Mat – Sky",   price:599, mrp:1299, off:"54%", badge:"Extra 50% OFF", image:IMG(15) },
    { id:"bm-2", title:"Cotton Bath Mat – Coral", price:649, mrp:1299, off:"50%", badge:"Extra 50% OFF", image:IMG(16) },
  ],
  "area-rugs": [
    { id:"ar-1", title:"Flatweave Area Rug – Charcoal", price:5499, mrp:9999, off:"45%", badge:"Extra 50% OFF", image:IMG(17) },
    { id:"ar-2", title:"Flatweave Area Rug – Ivory",    price:5399, mrp:9999, off:"46%", badge:"Extra 50% OFF", image:IMG(18) },
  ],
};

/**
 * abhi local DB se products deta hai,
 * future me API se data lena ho to yahi function edit karo.
 */
export async function listProducts(category) {
  // 🔁 Future (API)
  // const res = await fetch(`/api/products?category=${category}`);
  // return await res.json();

  // current (local DB)
  return DB[category] ?? [];
}
