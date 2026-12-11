// Nuts and bowls for sale (round of 4 November 2026). Sizes in cm: w = width, l = length, g = girth.
// status: "available" | "reserved" | "sold"  ·  img: file prefix in assets/img/web/nuts/
// To hold a nut for its 72 hours, set status to 'reserved'; once paid, set it to 'sold'.
// Sold nuts: add soldOn: 'YYYY-MM-DD'. They stay on the site, marked Sold, for 3 weeks, then hide automatically (site.js).
window.NUTS = [
  { id: '0007331', type: 'nut', img: 'nut-0007331', w: 31, l: 36.3, g: 18.4, price: 900, status: 'sold', soldOn: '2026-12-09',
    desc: 'The tallest nut in this collection, with long, graceful lobes.' },
  { id: '0010694', type: 'nut', img: 'nut-0010694', w: 31.5, l: 35.2, g: 18.4, price: 900, status: 'sold', soldOn: '2026-11-16',
    desc: 'A large, tall nut with smooth, well-defined lobes.' },
  { id: '0007326', type: 'nut', img: 'nut-0007326', w: 31.3, l: 33.5, g: 19.2, price: 900, status: 'sold', soldOn: '2026-12-09',
    desc: 'One of the largest in this collection: full, smooth lobes in warm brown.' },
  { id: '0010656', type: 'nut', img: 'nut-0010656', w: 30.2, l: 32, g: 17.8, price: 670, status: 'available',
    desc: 'A full, dark nut with a vivid golden fibre line down the centre.' },
  { id: '0010665', type: 'nut', img: 'nut-0010665', w: 31.1, l: 32.5, g: 18, price: 670, status: 'sold', soldOn: '2026-12-09',
    desc: 'A broad, rounded nut with a soft grey-brown husk.' },
  { id: '0007328', type: 'nut', img: 'nut-0007328', w: 27.3, l: 27.6, g: 15.8, price: 670, status: 'sold', soldOn: '2026-11-16',
    desc: 'An evenly balanced nut with a muted brown husk and natural fibres at its centre.' },
  { id: '0010664', type: 'nut', img: 'nut-0010664', w: 29, l: 33.4, g: 18, price: 650, status: 'available',
    desc: 'A tall, elegant nut with a finely textured olive-brown husk.' },
  { id: '0006126', type: 'nut', img: 'nut-0006126', w: 28.2, l: 30.5, g: 17.3, price: 650, status: 'sold', soldOn: '2026-12-09',
    desc: 'A classic, evenly shaped nut with a dark, ribbed husk.' },
  { id: '0007329', type: 'nut', img: 'nut-0007329', w: 25.3, l: 24.2, g: 16.7, price: 600, status: 'sold', soldOn: '2026-11-18',
    desc: 'A compact, rounded nut with a dark, deeply grooved husk.' },
  { id: '0007330', type: 'nut', img: 'nut-0007330', w: 27, l: 27.9, g: 15.3, price: 600, status: 'sold', soldOn: '2026-12-11',
    desc: 'A rounded, heart-shaped nut with natural fibres at its base.' },
  { id: '0010565', type: 'nut', img: 'nut-0010565', w: 22.7, l: 25.3, g: 15.1, price: 600, status: 'available',
    desc: 'A petite, dark nut with a striking golden fibre line.' },
  { id: '0010657', type: 'nut', img: 'nut-0010657', w: 29.2, l: 29.8, g: 18.3, price: 560, status: 'available',
    desc: 'A broad, rounded nut with a deep, dark husk.' }
];
