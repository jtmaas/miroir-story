/*
  Brand + product data for the Telstar Brands story site.
  Edit this file to update products, prices or copy. Prices are MSRP as listed
  on each brand's own store (pulled Dec 2026). Every product links straight to
  its page on the consumer store.
*/
window.BRANDS = [
  {
    id: "miroir",
    name: "Miroir",
    logo: "assets/logos/miroir-blue.png",
    logoOnDark: false,
    domain: "miroirusa.com",
    url: "https://miroirusa.com",
    category: "Portable & smart projectors",
    tagline: "Easy. Affordable. Versatile.",
    photo: "assets/photos/miroir-movie-night.jpg",
    photoPos: "50% 35%",
    story: [
      "Miroir turns any wall into a big screen. Its portable and smart projectors plug into the things people already own (phones, laptops, game consoles, streaming sticks), or stream on their own with Roku TV and SYNQ TV built in.",
      "The line runs from a pocket projector to the 1080p Full HD Pro. It also includes Drivvplay, a dash screen that adds wireless CarPlay and Android Auto to almost any car."
    ],
    glance: [
      ["Makes", "Portable projectors, smart projectors, in-car displays"],
      ["Made for", "Movie nights, gaming, travel, presentations"],
      ["Price range", "$99.99 to $349.99"],
      ["Backed by", "Two-year warranty on new and renewed models"]
    ],
    fit: "contain",
    products: [
      { name: "Full HD Pro 1080p Projector", model: "M600", cat: "Projectors", price: 349.99, img: "assets/products/miroir-m600.jpg", url: "https://miroirusa.com/products/miroir-m600-full-hd-pro-projector", blurb: "Compact 1080p for business and movie night, with up to a 120-inch picture and a 2-hour battery.", hero: true },
      { name: "Ultra Pro 1080p Projector", model: "M631", cat: "Projectors", price: 299.99, img: "assets/products/miroir-m631.jpg", url: "https://miroirusa.com/products/m631", blurb: "700 LED lumens on battery power, with USB-C video straight from a phone, tablet or laptop." },
      { name: "1080p Smart Portable Projector", model: "M700S", cat: "Projectors", price: 299.99, img: "assets/products/miroir-m700s.jpg", url: "https://miroirusa.com/products/m700s", blurb: "SYNQ TV streaming built in, Dolby and DTS audio, and 5G Wi-Fi for a 120-inch home theater." },
      { name: "HD Smart Wireless Projector", model: "M200S", cat: "Projectors", price: 249.99, img: "assets/products/miroir-m200s.jpg", url: "https://miroirusa.com/products/m200s-hd-smart-projector", blurb: "Small enough for a pocket, with a rechargeable battery and streaming built in." },
      { name: "Roku TV Projector", model: "RK201", cat: "Projectors", price: 199.99, img: "assets/products/miroir-rk201.jpg", url: "https://miroirusa.com/products/rk201-projector", blurb: "Roku TV built right in, with no stick and no extra remote. 1080p on a swivel stand.", hero: true },
      { name: "Smart 1080p Projector", model: "L710S Pro", cat: "Projectors", price: 179.99, img: "assets/products/miroir-l710s.jpg", url: "https://miroirusa.com/products/l710s-pro-smart-1080p-projector", blurb: "Wireless and Bluetooth, with the SYNQ TV app for your streaming services. 4.4 lb with a built-in swivel." },
      { name: "Smart 1080p Projector", model: "L810S Pro", cat: "Projectors", price: 179.99, img: "assets/products/miroir-l810s.jpg", url: "https://miroirusa.com/products/l810s-pro-smart-1080p-projector", blurb: "Wireless 1080p with SYNQ TV built in and a stand, light enough to carry room to room." },
      { name: "Pocket Projector", model: "M75", cat: "Projectors", price: 99.99, img: "assets/products/miroir-m75.jpg", url: "https://miroirusa.com/products/micro-pocket-projector-m75", blurb: "Pocket-size with built-in HDMI for movies, photos and nights outside." },
      { name: "Drivvplay 7\" CarPlay & Android Auto Display", model: "M1003-7", cat: "In-car", price: 99.99, img: "assets/products/miroir-drivvplay.jpg", url: "https://miroirusa.com/products/drivvplay-m1003-7-portable-wireless-carplay-and-android-auto-display-7", blurb: "A 7-inch touchscreen that adds wireless CarPlay and Android Auto to any car, no install needed." }
    ],
    accessories: [
      { name: "HDMI Cable", price: 9.95, url: "https://miroirusa.com/products/hdmi-cable" },
      { name: "USB-C to HDMI Cable", price: 7.99, url: "https://miroirusa.com/products/usb-c-to-hdmi-cable-1" },
      { name: "M220A / M631 USB-C Video & Charging Cable", price: 14.99, url: "https://miroirusa.com/products/m220a-usb-c-video-charging-cable" },
      { name: "M220 / M220A USB-C AC Adapter", price: 19.99, url: "https://miroirusa.com/products/m220a-usb-c-videocharging-cable-power-adapter-us" },
      { name: "M631 AC Adapter Charger", price: 24.99, url: "https://miroirusa.com/products/m631-ac-charging-cable" },
      { name: "M300A AC Adapter & Charging Cable", price: 29.99, url: "https://miroirusa.com/products/m300a-charging-cable-power-adapter-us" },
      { name: "M200A AC Adapter Charger", price: 19.99, url: "https://miroirusa.com/products/m200a-charging-cable-power-adapter-us" },
      { name: "M175 AC Adapter Charger", price: 29.99, url: "https://miroirusa.com/products/m175-charging-cable-power-adpater-us" },
      { name: "M175 Charging Cable", price: 14.99, url: "https://miroirusa.com/products/m175-replacement-charging-cable" },
      { name: "MP150 / MP60 Power Adapter (US)", price: 14.95, url: "https://miroirusa.com/products/mp150-power-adapter-us" }
    ],
    keywords: "projector projectors movie movies screen roku streaming smart tv home theater pocket 1080p hd carplay android auto car dash display drivvplay hdmi cable adapter gaming presentation"
  },
  {
    id: "telstar",
    name: "Telstar",
    logo: "assets/logos/telstar-white.png",
    logoOnDark: true,
    domain: "telstarus.com",
    url: "https://telstarus.com",
    category: "Rechargeable work & everyday lights",
    tagline: "Gear for getting the job done.",
    photo: "assets/photos/telstar-jobsite.jpg",
    photoPos: "60% 40%",
    story: [
      "Telstar makes rechargeable, pro-grade lighting for the jobsite, the garage and the junk drawer: COB work lights with magnets and clips, zoom flashlights, headlamps and keychain lights.",
      "Every light in the line recharges over USB-C, and every one sells for under $12. They're priced as easy add-ons, and you'll see the line called Telstar Impulse Lighting on the packaging."
    ],
    glance: [
      ["Makes", "Work lights, flashlights, headlamps, keychain and safety lights"],
      ["Made for", "Trades, auto and shop work, DIY, camping, everyday carry"],
      ["Price range", "$3.99 to $11.99"],
      ["Power", "Rechargeable over USB-C, no disposable batteries"]
    ],
    fit: "cover",
    dark: true,
    products: [
      { name: "1,000-Lumen COB Work Light", model: "FL4331SR", cat: "Work lights", price: 6.99, img: "assets/products/telstar-fl4331sr.jpg", url: "https://telstarus.com/products/rechargeable-1-000-lumen-cob-work-light-fl4331sr", blurb: "Floods a whole work area. Strong magnetic base, and it doubles as a power bank.", hero: true },
      { name: "800-Lumen Work Light with Clip & Magnet", model: "HL2505", cat: "Work lights", price: 9.99, img: "assets/products/telstar-hl2505.jpg", url: "https://telstarus.com/products/rechargeable-800-lumen-work-light-with-clip-magnet-hl2505", blurb: "Hands-free mounting with white, warm and combined light modes." },
      { name: "400-Lumen COB Work Light with Magnet & Clip", model: "AT3481R", cat: "Work lights", price: 9.99, img: "assets/products/telstar-at3481r.jpg", url: "https://telstarus.com/products/rechargeable-400-lumen-cob-work-light-with-magnet-clip-at3481r", blurb: "A broad COB panel plus a top spotlight for focused tasks." },
      { name: "Telescopic LED Tool Light", model: "AT2312R", cat: "Work lights", price: 9.99, img: "assets/products/telstar-at2312r.jpg", url: "https://telstarus.com/products/rechargeable-telescopic-led-tool-light-at2312r", blurb: "A lightweight aluminum body that telescopes into tight engine bays and cabinets." },
      { name: "1,000-Lumen Zoom Flashlight", model: "AT2517", cat: "Flashlights", price: 11.99, img: "assets/products/telstar-at2517.jpg", url: "https://telstarus.com/products/rechargeable-1-000-lumen-zoom-flashlight-at2517", blurb: "An aluminum flashlight that zooms from wide flood to focused spot.", hero: true },
      { name: "200-Lumen ABS Flashlight", model: "FL2524", cat: "Flashlights", price: 3.99, img: "assets/products/telstar-fl2524.jpg", url: "https://telstarus.com/products/rechargeable-200-lumen-abs-flashlight-fl2524", blurb: "An everyday flashlight with a side clip for a pocket, belt or vest." },
      { name: "280-Lumen Headlamp", model: "HL2301", cat: "Headlamps & wearables", price: 9.99, img: "assets/products/telstar-hl2301.jpg", url: "https://telstarus.com/products/rechargeable-280-lumen-headlamp-hl2301", blurb: "An adjustable band that fits over hats and hard hats, with a red COB mode." },
      { name: "Night Running / Body Light", model: "FL2547", cat: "Headlamps & wearables", price: 6.99, img: "assets/products/telstar-fl2547.jpg", url: "https://telstarus.com/products/rechargeable-night-running-body-light-fl2547", blurb: "A wearable light for walkers, runners and dog owners, with white, red and flashing modes." },
      { name: "Fold-Out Camping Light with Hook", model: "FL2579", cat: "Everyday & camp", price: 11.99, img: "assets/products/telstar-fl2579.jpg", url: "https://telstarus.com/products/rechargeable-fold-out-camping-light-with-hook-fl2579", blurb: "Works as a lantern or a work light. The hook makes it easy to hang anywhere." },
      { name: "150-Lumen Mini Flip-Switch Light", model: "FL2531", cat: "Everyday & camp", price: 6.99, img: "assets/products/telstar-fl2531.jpg", url: "https://telstarus.com/products/rechargeable-150-lumen-mini-flip-switch-light-fl2531", blurb: "Dual COB bulbs in a mini body with a simple flip switch." },
      { name: "Mini Keychain COB Light", model: "KL2405", cat: "Everyday & camp", price: 6.99, img: "assets/products/telstar-kl2405.jpg", url: "https://telstarus.com/products/rechargeable-mini-keychain-cob-light-kl2405", blurb: "120 lumens that clip onto keys, bags and zippers." }
    ],
    keywords: "light lights lighting work light worklight flashlight flash torch headlamp head lamp cob lumen lumens magnet magnetic keychain camping lantern jobsite garage shop automotive mechanic inspection running safety body rechargeable usb-c impulse"
  },
  {
    id: "tsaudio",
    name: "TS Audio",
    logo: "assets/logos/tsaudio-white.svg",
    logoOnDark: true,
    domain: "telstaraudio.com",
    url: "https://telstaraudio.com",
    category: "Outdoor audio & patio lighting",
    tagline: "Built for the outdoors.",
    photo: "assets/photos/tsaudio-trail.jpg",
    photoPos: "55% 40%",
    story: [
      "TS Audio (short for Telstar Audio) makes durable, portable, high-performance sound for life outside. The Beast is a rugged, waterproof speaker that floats. The Minis are magnetic and pair up for wireless stereo.",
      "The Globe Series string lights bring the same outdoor attitude to the patio, pergola and backyard. Look for the Rockboxx name on the speakers themselves: it's TS Audio's speaker line."
    ],
    glance: [
      ["Makes", "Bluetooth speakers and weather-resistant string lights"],
      ["Made for", "Boats, beaches, trails, patios and backyards"],
      ["Price range", "$49.99 to $399.99"],
      ["Built", "Waterproof, drop-resistant, and pairable with each other"]
    ],
    fit: "cover",
    products: [
      { name: "TS Audio Beast", model: "Rockboxx Beast", cat: "Speakers", price: 399.99, img: "assets/products/tsaudio-beast.jpg", url: "https://telstaraudio.com/products/the-beast", blurb: "A rugged, fully waterproof and drop-proof Bluetooth speaker that floats. Made for the boat, beach and trail.", hero: true },
      { name: "TS Audio Minis", model: "Rockboxx Mini", cat: "Speakers", price: 49.99, img: "assets/products/tsaudio-minis.jpg", url: "https://telstaraudio.com/products/the-minis", blurb: "Compact, water-resistant speakers with magnets on the back. Pair two for wireless stereo." },
      { name: "Globe Series S14", model: "S14", cat: "String lights", price: 89.99, img: "assets/products/tsaudio-s14.jpg", url: "https://telstaraudio.com/products/globe-series", blurb: "Weather-resistant LED string lights with S14 bulbs and hemp-rope styling." },
      { name: "Globe Series G40", model: "G40", cat: "String lights", price: 89.99, img: "assets/products/tsaudio-g40.jpg", url: "https://telstaraudio.com/products/globe-series-s40", blurb: "Warm globe bulbs that turn a patio or pergola into an evening spot." }
    ],
    keywords: "speaker speakers bluetooth audio sound music waterproof floats boat marine beach outdoor portable stereo rockboxx beast minis mini string lights patio globe bulbs pergola backyard edison"
  },
  {
    id: "louie",
    name: "Louie",
    logo: null,
    domain: "mylouies.com",
    url: "https://mylouies.com",
    category: "Smart pet care",
    tagline: "Pamper your pets with love and style.",
    photo: "assets/photos/louie-dog.jpg",
    photoPos: "50% 35%",
    story: [
      "Louie brings the family's electronics know-how home to pets. Munchy delivers perfectly timed, perfectly portioned meals, with schedules you can check from your phone.",
      "Drinksy programs how much fresh water a pet gets and when, with no filters to replace. Both are designed to look good on the kitchen floor."
    ],
    glance: [
      ["Makes", "Smart food and water dispensers"],
      ["Made for", "Busy pet owners with dogs and cats"],
      ["Price range", "$79.99 to $169.99"],
      ["Smart", "Scheduled portions and programmable water"]
    ],
    fit: "cover",
    products: [
      { name: "Munchy Smart Food Dispenser", model: "Munchy", cat: "Food & water", price: 169.99, img: "assets/products/louie-munchy.jpg", url: "https://mylouies.com/products/munchy-smart-food-dispenser", blurb: "Scheduled, custom portions you can check on from your phone.", hero: true },
      { name: "Drinksy Smart Water Dispenser", model: "Drinksy", cat: "Food & water", price: 79.99, img: "assets/products/louie-drinksy.jpg", url: "https://mylouies.com/products/drinksy-smart-water-dispenser", blurb: "Program how much fresh water your pet gets, and when. No filters needed." }
    ],
    keywords: "pet pets dog dogs cat cats feeder food water fountain bowl dispenser smart munchy drinksy puppy kitten"
  }
];
