const products = [

/* =========================
   🛋️ SOFAS (ID 1 – 9)
========================= */
{
  id: 1,
  category: "Sofas",
  name: "Luxury Sofa",
  price: 25000,
  rating: 3,
  description: [
    "Modern luxury sofa",
    "Good for big living rooms",
    
    "Frame: Hardwood or plywood",
    "Cushion: High-density foam",
    "Upholstery: Fabric",
    "Manufacturing Year: 2025"
  ],
  images: ["/assets/sofas/sofa1.jpg"]
},
{
  id: 2,
  category: "Sofas",
  name: "Classic Style Sofa",
  price: 22000,
   rating: 4,
  description: [
    "Classic design with deep buttons",
    "Rolled arms luxury look",
    
    "Frame: Solid wood",
    "Cushion: Foam + fiber",
    "Upholstery: Velvet",
    "Manufacturing Year: 2025"
  ],
  images: ["/assets/sofas/sofa2.jpg"]
},
{
  id: 3,
  category: "Sofas",
  name: "Sectional Sofa",
  price: 35000,
   rating: 4.5,
  description: [
    "Large sectional sofa",
    "Can be L-shape or U-shape",
    
    "Frame: Hardwood",
    "Cushion: High-density foam",
    "Upholstery: Fabric",
    "Manufacturing Year: 2025"
  ],
  images: ["/assets/sofas/sofa3.jpg"]
},
{
  id: 4,
  category: "Sofas",
  name: "Corner Sofa",
  price: 35000,
   rating: 2.5,
  description: [
    "Backrest and footrest move",
    "Very comfortable for relaxing",
    
    "Frame: Metal + wood",
    "Mechanism: Manual",
    "Upholstery: Leather",
    "Manufacturing Year: 2025"
  ],
  images: ["/assets/sofas/sofa4.jpg"]
},
{
  id: 5,
  category: "Sofas",
  name: "Sleeper Sofa",
  price: 36000,
   rating: 4.5,
  description: [
    "Can convert into bed",
    "Good for guests",
    
    "Frame: Steel + wood",
    "Mattress: Foam",
    "Upholstery: Fabric",
    "Manufacturing Year: 2025"
  ],
  images: ["/assets/sofas/sofa5.jpg"]
},
{
  id: 6,
  category: "Sofas",
  name: "Loveseat Sofa",
  price: 30000,
   rating: 4,
  description: [
    "Small sofa for two people",
    "Best for small rooms",
    
    "Frame: Engineered wood",
    "Cushion: Foam",
    "Upholstery: Fabric",
    "Manufacturing Year: 2025"
  ],
  images: ["/assets/sofas/sofa6.jpg"]
},
{
  id: 7,
  category: "Sofas",
  name: "Fabric Sofa",
  price: 28000,
   rating: 4.5,
  description: [
    "Soft fabric sofa",
    "Comfortable seating",
    
    "Frame: Hardwood",
    "Cushion: Foam",
    "Upholstery: Fabric",
    "Manufacturing Year: 2025"
  ],
  images: ["/assets/sofas/sofa7.jpg"]
},
{
  id: 8,
  category: "Sofas",
  name: "Leather Sofa",
  price: 42000,
   rating: 2,
  description: [
    "Premium leather sofa",
    "Elegant design",
    
    "Frame: Solid wood",
    "Cushion: Foam",
    "Upholstery: Genuine leather",
    "Manufacturing Year: 2025"
  ],
  images: ["/assets/sofas/sofa8.jpg"]
},
{
  id: 9,
  category: "Sofas",
  name: "Wooden Sofa",
  price: 26000,
   rating: 4.5,
  description: [
    "Traditional wooden sofa",
    "Strong and durable",
    
    "Frame: Teak wood",
    "Cushion: Foam",
    "Manufacturing Year: 2025"
  ],
  images: ["/assets/sofas/sofa9.jpg"]
},

/* =========================
   🛏️ BEDS (ID 10 – 17)
========================= */
{
  id: 10,
  category: "Beds",
  name: "King Size Bed",
  price: 40000,
   rating: 4.5,
  description: [
    "Spacious king size bed",
    "Strong wooden structure",
   
    "Frame: Solid wood",
    "Finish: Matte polish",
    "Manufacturing Year: 2025"
  ],
  images: ["/assets/beds/bed1.jpg"]
},
{
  id: 11,
  category: "Beds",
  name: "Queen Size Bed",
  price: 35000,
   rating: 4.5,
  description: [
    "Comfortable queen size bed",
    "Ideal for couples",
    
    "Frame: Engineered wood",
    "Manufacturing Year: 2025"
  ],
  images: ["/assets/beds/bed9.webp"]
},
{
  id: 12,
  category: "Beds",
  name: "Single Bed",
  price: 20000,
   rating: 4.5,
  description: [
    "Single bed for kids or adults",
    "Space saving design",
    
    "Frame: Solid wood",
    "Manufacturing Year: 2025"
  ],
  images: ["/assets/beds/bed3.webp"]
},
{
  id: 13,
  category: "Beds",
  name: "Storage Bed",
  price: 48000,
   rating: 4.5,
  description: [
    "Bed with storage drawers",
    "Helps save space",
    
    "Frame: Engineered wood",
    "Manufacturing Year: 2025"
  ],
  images: ["/assets/beds/bed4.webp"]
},
{
  id: 14,
  category: "Beds",
  name: "Hydraulic Bed",
  price: 52000,
   rating: 2.5,
  description: [
    "Easy lift hydraulic storage bed",
    "Modern design",
    
    "Frame: Solid wood",
    "Manufacturing Year: 2025"
  ],
  images: ["/assets/beds/bed5.webp"]
},
{
  id: 15,
  category: "Beds",
  name: "Bunk Bed",
  price: 38000,
   rating: 4.5,
  description: [
    "Two level bunk bed",
    "Best for kids",
    
    "Frame: Metal + wood",
    "Manufacturing Year: 2025"
  ],
  images: ["/assets/beds/bed6.webp"]
},
{
  id: 16,
  category: "Beds",
  name: "Poster Bed",
  price: 60000,
   rating: 3.5,
  description: [
    "Classic four poster bed",
    "Royal design",
    
    "Frame: Teak wood",
    "Manufacturing Year: 2025"
  ],
  images: ["/assets/beds/bed7.webp"]
},
{
  id: 17,
  category: "Beds",
  name: "Platform Bed",
  price: 33000,
   rating: 4.5,
  description: [
    "Low height platform bed",
    "Modern minimalist style",
    
    "Frame: Engineered wood",
    "Manufacturing Year: 2025"
  ],
  images: ["/assets/beds/bed8.webp"]
},

/* =========================
   🪑 CHAIRS (ID 18 – 25)
========================= */
{
  id: 18,
  category: "Chairs",
  name: "Office Chair",
  price: 8000,
   rating: 2.5,
  description: [
    "Comfortable office chair",
    "Adjustable height",
    
    "Frame: Plastic + metal",
    "Manufacturing Year: 2025"
  ],
  images: ["/assets/chairs/chair1.jpg"]
},
{
  id: 19,
  category: "Chairs",
  name: "Executive Chair",
  price: 12000,
   rating: 4.5,
  description: [
    "High back executive chair",
    "Premium comfort",
    
    "Frame: Metal",
    "Manufacturing Year: 2025"
  ],
  images: ["/assets/chairs/chair2.jpg"]
},
{
  id: 20,
  category: "Chairs",
  name: "Dining Chair",
  price: 6000,
   rating: 3,
  description: [
    "Wooden dining chair",
    "Strong and durable",
    
    "Frame: Solid wood",
    "Manufacturing Year: 2025"
  ],
  images: ["/assets/chairs/chair3.jpg"]
},
{
  id: 21,
  category: "Chairs",
  name: "Plastic Chair",
  price: 2000,
   rating: 2.5,
  description: [
    "Lightweight plastic chair",
    "Easy to move",
    "Manufacturing Year: 2025"
  ],
  images: ["/assets/chairs/chair4.jpg"]
},
{
  id: 22,
  category: "Chairs",
  name: "Arm Chair",
  price: 15000,
   rating: 4.4,
  description: [
    "Comfortable arm chair",
    "Perfect for living room",
    
    "Frame: Wood",
    "Manufacturing Year: 2025"
  ],
  images: ["/assets/chairs/chair5.jpg"]
},
{
  id: 23,
  category: "Chairs",
  name: "Rocking Chair",
  price: 18000,
   rating: 3.5,
  description: [
    "Traditional rocking chair",
    "Relaxing motion",
    
    "Frame: Wood",
    "Manufacturing Year: 2025"
  ],
  images: ["/assets/chairs/chair6.jpg"]
},
{
  id: 24,
  category: "Chairs",
  name: "Study Chair",
  price: 5000,
   rating: 4.5,
  description: [
    "Chair for students",
    "Comfortable sitting",
    "Manufacturing Year: 2025"
  ],
  images: ["/assets/chairs/chair7.jpg"]
},
{
  id: 25,
  category: "Chairs",
  name: "Accent Chair",
  price: 17000,
   rating: 4.5,
  description: [
    "Stylish accent chair",
    "Enhances room decor",
    "Manufacturing Year: 2025"
  ],
  images: ["/assets/chairs/chair8.jpg"]
},

/* =========================
   🛋️ RECLINERS (ID 26 – 34)
========================= */
{
  id: 26,
  category: "Recliners",
  name: "Single Seater Recliner",
  price: 40000,
   rating: 2.5,
  description: [
    "Comfortable recliner chair",
    "Perfect for relaxation",
    
    "Frame: Metal + wood",
    "Manufacturing Year: 2025"
  ],
  images: ["/assets/recliners/recliner1.jpg"]
},
{
  id: 27,
  category: "Recliners",
  name: "Luxury Recliner",
  price: 39000,
   rating: 4.5,
  description: [
    "Luxury cushioned recliner",
    "Smooth reclining",
    "Manufacturing Year: 2025"
  ],
  images: ["/assets/recliners/recliner2.jpg"]
},
{
  id: 28,
  category: "Recliners",
  name: "Motorized Recliner",
  price: 52000,
   rating: 4.5,
  description: [
    "Motorized recliner",
    "Remote control reclining",
    "Manufacturing Year: 2025"
  ],
  images: ["/assets/recliners/recliner3.jpg"]
},
{
  id: 29,
  category: "Recliners",
  name: "Home Theatre Recliner",
  price: 55000,
   rating: 4.5,
  description: [
    "Designed for home theatre",
    "Maximum comfort",
    "Manufacturing Year: 2025"
  ],
  images: ["/assets/recliners/recliner4.jpg"]
},
{
  id: 30,
  category: "Recliners",
  name: "Rocking Recliner",
  price: 36000,
   rating: 4.5,
  description: [
    "Recliner with rocking motion",
    "Relaxing design",
    "Manufacturing Year: 2025"
  ],
  images: ["/assets/recliners/recliner5.jpg"]
},
{
  id: 31,
  category: "Recliners",
  name: "Push Back Recliner",
  price: 33000,
   rating: 3.5,
  description: [
    "Easy push back recliner",
    "Simple mechanism",
    "Manufacturing Year: 2025"
  ],
  images: ["/assets/recliners/recliner6.jpg"]
},
{
  id: 32,
  category: "Recliners",
  name: "Two Seater Recliner",
  price: 68000,
   rating: 3.3,
  description: [
    "Two seater recliner sofa",
    "Best for couples",
    "Manufacturing Year: 2025"
  ],
  images: ["/assets/recliners/recliner7.jpg"]
},
{
  id: 33,
  category: "Recliners",
  name: "Massage Recliner",
  price: 75000,
   rating: 4,
  description: [
    "Massage recliner",
    "Stress relief chair",
    "Manufacturing Year: 2025"
  ],
  images: ["/assets/recliners/recliner8.jpg"]
},
{
  id: 34,
  category: "Recliners",
  name: "Premium Leather Recliner",
  price: 82000,
   rating: 4.5,
  description: [
    "Premium leather recliner",
    "Stylish and comfortable",
    "Manufacturing Year: 2025"
  ],
  images: ["/assets/recliners/recliner9.jpg"]
}

];

export default products;