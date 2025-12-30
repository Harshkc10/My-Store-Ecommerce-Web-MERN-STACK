import React from "react";
import { useNavigate } from "react-router-dom";
import "./hotdeals.css";



export default function HotDeals() {
  const navigate = useNavigate();

  const products = [
    {
        "_id": "68e61e2998dc97e226e2ab82",
        "Name": "Lenovo IdeaPad Slim 3",
        "LongDescription": "Processor: Intel Core i5-13420H | Speed: 2.1 GHz (Base) - 4.6 GHz (Max), E-core 1.5 / 3.4GHz | 8 Cores | 12 Threads | 12MB Cache\nDisplay: 15.3\" FHD (1920x1200) | 300Nits Brightness | Anti Glare |TUV Low Blue Light Certified\nMemory and Storage: 8GB Soldered DDR5-4800 + 8GB SO-DIMM DDR5-4800, Max Memory Up to 24GB (8GB soldered + 16GB SO-DIMM) DDR5-4800 offering | 512GB SSD M.2 2242 PCIe 4.0x4 NVMe (Expandable upto 1TB)\nOS and Software: Windows 11 Home Single Language, English | Office Home 2024 | Xbox GamePass Ultimate 3-month subscription\nCamera:- FHD 1080p with Privacy Shutter | Audio:- Stereo speakers, 2W x2, optimized with Dolby Audio\nBattery Life: 50Wh Battery | Rapid Charge (2 hours of runtime with a 15-minute charge) | Local video (1080p) playback@150nits: 14.5 hr\nPorts: 2x USB-A (USB 5Gbps / USB 3.2 Gen 1) | 1x USB-C (USB 5Gbps / USB 3.2 Gen 1), with USB PD 3.0 and DisplayPort 1.2 | 1x HDMI 1.4 | 1x Headphone / microphone combo jack (3.5mm) | 1x Card reader | 1x Power connector",
        "ShortDescription": "13th Gen Intel Core i5-13420H 15.3\"(38.8cm) WUXGA IPS Laptop(16GB RAM/512GB SSD/Win 11/Office Home 2024/Backlit",
        "Price": 95000,
        "DiscountPrice": 49500,
        "Stock": 100,
        "Brand": "Lenovo",
        "Category": "Laptop",
        "ImageUrl": "/uploads/1759911465452.jpg",
        "CreatedAt": "2025-10-08T08:17:45.464Z",
        "__v": 0
    },
    {
        "_id": "68e64426188e8304cb157aec",
        "Name": "Apple iPhone 15",
        "LongDescription": "DYNAMIC ISLAND COMES TO IPHONE 15 — Dynamic Island bubbles up alerts and Live Activities — so you don’t miss them while you’re doing something else. You can see who’s calling, track your next ride, check your flight status, and so much more.\r\nINNOVATIVE DESIGN — iPhone 15 features a durable color-infused glass and aluminum design. It’s splash, water, and dust resistant. The Ceramic Shield front is tougher than any smartphone glass. And the 6.1\" Super Retina XDR display is up to 2x brighter in the sun compared to iPhone 14.\r\n48MP MAIN CAMERA WITH 2X TELEPHOTO — The 48MP Main camera shoots in super-high resolution. So it’s easier than ever to take standout photos with amazing detail. The 2x optical-quality Telephoto lets you frame the perfect close-up.\r\nNEXT-GENERATION PORTRAITS — Capture portraits with dramatically more detail and color. Just tap to shift the focus between subjects — even after you take the shot.\r\nPOWERHOUSE A16 BIONIC CHIP — The superfast chip powers advanced features like computational photography, fluid Dynamic Island transitions, and Voice Isolation for phone calls. And A16 Bionic is incredibly efficient to help deliver great all-day battery life.",
        "ShortDescription": "Apple iPhone 15 (128 GB) - Blue",
        "Price": 75499,
        "DiscountPrice": 48499,
        "Stock": 10,
        "Brand": "iPhone",
        "Category": "Mobile",
        "ImageUrl": "/uploads/1759921190019.png",
        "CreatedAt": "2025-10-08T10:59:50.024Z",
        "__v": 0
    },
    {
        "_id": "68e648c0188e8304cb157b1d",
        "Name": "Fire-Boltt Ninja Call Pro Max ",
        "LongDescription": "LARGE 2.01” HD DISPLAY WITH BRIGHT VISIBILITY – Enjoy a stunning 2.01-inch HD screen with 320 NITS peak brightness and vivid color clarity. Whether indoors or outdoors, with smart watch for woman experience sharp visuals and smooth touch interaction all day long.\r\nEXTENDED BATTERY LIFE FOR NON-STOP USAGE – Stay connected longer with a power-efficient battery of premium smart watch for men that lasts for days on a single charge. Ideal for work, travel, and workouts—no need to worry about frequent charging.\r\nBLUETOOTH CALLING ON YOUR WRIST – Smart watch for men make and receive calls directly from your smartwatch with crystal-clear audio. Perfect for busy professionals, fitness lovers, and on-the-go users who want phone-free communication.\r\nSMART AI VOICE ASSISTANT FOR HANDS-FREE CONTROL – Use voice commands to check the weather, play music, set reminders, and manage tasks. The built-in AI voice assistant of ai smart watch delivers convenience for your daily routine.\r\nALL-IN-ONE FITNESS & HEALTH TRACKING FEATURES – Track your steps, heart rate, SpO2, calories, sleep, and more. With fitness tracker smart watch for men, multiple sports modes, sedentary reminders, and daily workout memory, smart watch for women your ultimate fitness companion as fitness watch\r\nMULTIPLE SMART FEATURES & IP67 WATER RESISTANCE – Includes built-in mic & speaker, alarm, games, music player, notifications, find phone, time display, and IP67 rating for water and dust resistance. Built for every lifestyle.",
        "ShortDescription": "Fire-Boltt Ninja Call Pro Max Smart Watch 2.01 inch Display, Bluetooth Calling, 120+ Sports Modes, Health Suite, Voice Assistance (Grey)",
        "Price": 1599,
        "DiscountPrice": 1199,
        "Stock": 10,
        "Brand": "FireBolt",
        "Category": "Smartwatch",
        "ImageUrl": "/uploads/1759922368611.jpg",
        "CreatedAt": "2025-10-08T11:19:28.613Z",
        "__v": 0
    },
    {
        "_id": "68e64c61188e8304cb157b34",
        "Name": "GOBOULT Soniq Headphones",
        "LongDescription": "70H Playtime – Enjoy up to 70 hours of uninterrupted playtime with Boult Soniq wireless headphones, perfect for travel, office, and daily use.\r\n✅ Customizable EQ Mode – Adjust sound to your liking with multiple EQ modes. Soniq Bluetooth headphones let you switch between bass boost, balanced, and vocal modes.\r\n✅ ENC (Environmental Noise Cancellation) – Advanced ENC technology ensures clear calls and immersive listening. Soniq noise cancelling headphones cut out background distractions.\r\n✅ Dual Device Pairing – Connect and switch seamlessly between two devices. Stay productive with Soniq over-ear headphones while multitasking.\r\n✅ 40mm Bass Boosted Drivers – Powerful 40mm drivers deliver rich bass and crisp highs. Experience dynamic sound with Soniq over-ear wireless headphones.\r\n✅ Latest Bluetooth Version 5.4 – Faster pairing and stable connection with Bluetooth 5.4. Soniq wireless headphones offer smooth streaming with minimal dropouts.\r\n✅ Multiple EQ Modes – Fine-tune audio for music, movies, or podcasts with customizable EQ on your headphones.",
        "ShortDescription": "GOBOULT Newly Launched Soniq Over Ear Bluetooth Headphones with 70H Playtime, 40mm Bass Drivers, Zen™ ENC Mic, Type-C Fast Charging, Dual Device Pairing, AUX Option, Wireless Headphones (White)",
        "Price": 5799,
        "DiscountPrice": 1799,
        "Stock": 15,
        "Brand": "GOBOULT",
        "Category": "Headphones",
        "ImageUrl": "/uploads/1759923297517.jpg",
        "CreatedAt": "2025-10-08T11:34:57.520Z",
        "__v": 0
    },
  ];

 
  const computeDiscountPercent = (p, d) => {
    if (!p || !d || p <= d) return 0;
    return Math.round(((p - d) / p) * 100);
  };

  const goToProduct = (id) => {
    
    navigate(`/product/${id}`);
  };

  return (
    <div className="hd2-page">
      <h2 className="hd2-title">Today's Hot Deals</h2>

      <div className="hd2-grid">
        {products.slice(0, 4).map((prod) => (
          <div
            key={prod._id}
            className="hd2-card"
            onClick={() => goToProduct(prod._id)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => (e.key === "Enter" ? goToProduct(prod._id) : null)}
            aria-label={`Open details for ${prod.Name}`}
          >
            <div className="hd2-image-wrap">
              {prod.ImageUrl ? (
                <img src={"http://localhost:5000"+prod.ImageUrl} alt={prod.Name} className="hd2-image" />
              ) : (
                <div className="hd2-noimg">{prod.Name?.charAt(0)}</div>
              )}
              {computeDiscountPercent(prod.Price, prod.DiscountPrice) > 0 && (
                <div className="hd2-tag">
                  -{computeDiscountPercent(prod.Price, prod.DiscountPrice)}%
                </div>
              )}
            </div>

            <div className="hd2-info">
              <div className="hd2-name">{prod.Name}</div>

              <div className="hd2-pricing">
                <div className="hd2-discount-price">₹{formatMoney(prod.DiscountPrice)}</div>
                <div className="hd2-original-price">₹{formatMoney(prod.Price)}</div>
              </div>

              <div className="hd2-meta">
                <span className="hd2-brand">{prod.Brand}</span>
                <span className="hd2-stock">{prod.Stock} left</span>
              </div>
              
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// small helper for price formatting
function formatMoney(v) {
  if (v == null) return "0";
  const num = Number(v);
  if (Number.isNaN(num)) return v;
  // Indian style grouping isn't required — simple format:
  return num % 1 === 0 ? num.toString() : num.toFixed(2);
}
