const products = [
  {
    id: 1,
    name: "Intel Core i9-13900K Processor",
    price: 589,
    description: "24-core ultra-fast CPU for gaming and content creation.",
    category: "CPU",
    image:
      "https://images.unsplash.com/photo-1591290619647-a1fa0c8d5b5f?w=420&h=240&fit=crop",
  },
  {
    id: 2,
    name: "AMD Ryzen 9 7950X3D",
    price: 549,
    description: "16-core processor with 3D V-Cache for extreme gaming.",
    category: "CPU",
    image:
      "https://images.unsplash.com/photo-1591290619647-a1fa0c8d5b5f?w=420&h=240&fit=crop&q=80",
  },
  {
    id: 3,
    name: "NVIDIA RTX 4090 Graphics Card",
    price: 1999,
    description: "Ultimate gaming GPU with 24GB VRAM and full ray tracing.",
    category: "GPU",
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=420&h=240&fit=crop",
  },
  {
    id: 4,
    name: "NVIDIA RTX 4080 Graphics Card",
    price: 1199,
    description: "High-end gaming GPU for 4K and ray tracing at high FPS.",
    category: "GPU",
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=420&h=240&fit=crop&q=80",
  },
  {
    id: 5,
    name: "NVIDIA RTX 4070 Graphics Card",
    price: 599,
    description: "Excellent 1440p and 4K gaming performance with ray tracing.",
    category: "GPU",
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=420&h=240&fit=crop&q=70",
  },
  {
    id: 6,
    name: "ASUS ROG STRIX Z790-E Motherboard",
    price: 349,
    description: "Premium Intel LGA1700 socket with PCIe 5.0 support.",
    category: "Motherboard",
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=420&h=240&fit=crop&q=60",
  },
  {
    id: 7,
    name: "MSI MPG B850 Gaming Edge Motherboard",
    price: 299,
    description: "AMD AM5 socket motherboard with WiFi 6E and PCIe 5.0.",
    category: "Motherboard",
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=420&h=240&fit=crop&q=50",
  },
  {
    id: 8,
    name: "64GB DDR5 Memory Kit (2x32GB)",
    price: 299,
    description: "Ultra-fast DDR5 memory for gaming and productivity.",
    category: "Memory",
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=420&h=240&fit=crop&q=40",
  },
  {
    id: 9,
    name: "32GB DDR5 Memory Kit (2x16GB)",
    price: 149,
    description: "Fast DDR5 RAM for gaming and content creation.",
    category: "Memory",
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=420&h=240&fit=crop&q=30",
  },
  {
    id: 10,
    name: "16GB DDR5 Memory Kit",
    price: 79,
    description: "Reliable DDR5 memory for everyday computing.",
    category: "Memory",
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=420&h=240&fit=crop&q=20",
  },
  {
    id: 11,
    name: "Samsung 990 Pro NVMe SSD 4TB",
    price: 399,
    description: "Ultra-fast PCIe 4.0 NVMe with blazing speeds.",
    category: "Storage",
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=420&h=240&fit=crop&q=10",
  },
  {
    id: 12,
    name: "WD Black SN850X NVMe SSD 2TB",
    price: 189,
    description: "High-performance PCIe 4.0 SSD for gaming.",
    category: "Storage",
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=420&h=240&fit=crop",
  },
  {
    id: 13,
    name: "NZXT Kraken Z73 AIO Cooler",
    price: 299,
    description: "360mm all-in-one liquid cooler with LCD display.",
    category: "Cooling",
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=420&h=240&fit=crop&q=90",
  },
  {
    id: 14,
    name: "Corsair H150i Elite Capellix AIO",
    price: 249,
    description: "360mm liquid cooler with RGB lighting.",
    category: "Cooling",
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=420&h=240&fit=crop&q=85",
  },
  {
    id: 15,
    name: "Noctua NH-D15 Air Cooler",
    price: 99,
    description: "Quiet and efficient dual-tower CPU cooler.",
    category: "Cooling",
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=420&h=240&fit=crop&q=75",
  },
  {
    id: 16,
    name: "Corsair RM1000x 1000W Power Supply",
    price: 199,
    description: "80+ Gold certified fully modular PSU.",
    category: "Power",
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=420&h=240&fit=crop&q=65",
  },
  {
    id: 17,
    name: "EVGA SuperNOVA 850W Gold PSU",
    price: 129,
    description: "Reliable 80+ Gold power supply for high-end builds.",
    category: "Power",
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=420&h=240&fit=crop&q=55",
  },
  {
    id: 18,
    name: "Lian Li O11 Dynamic EVO Case",
    price: 189,
    description: "Dual-chamber ATX case with tempered glass and great airflow.",
    category: "Case",
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=420&h=240&fit=crop&q=45",
  },
  {
    id: 19,
    name: "Corsair Crystal 460X RGB Case",
    price: 149,
    description: "Compact ATX case with tempered glass and RGB lighting.",
    category: "Case",
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=420&h=240&fit=crop&q=35",
  },
  {
    id: 20,
    name: "NZXT H710i Smart Case",
    price: 169,
    description: "Modern ATX case with smart device integration.",
    category: "Case",
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=420&h=240&fit=crop&q=25",
  },
  {
    id: 21,
    name: "Corsair ML120 RGB Fans (3 Pack)",
    price: 99,
    description: "Premium 120mm RGB fans for silent cooling.",
    category: "Fans",
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=420&h=240&fit=crop&q=15",
  },
  {
    id: 22,
    name: "Noctua NF-A12x25 Fans (3 Pack)",
    price: 79,
    description: "Ultra-quiet 120mm premium cooling fans.",
    category: "Fans",
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=420&h=240&fit=crop&q=5",
  },
  {
    id: 23,
    name: "LG 27GP850 Gaming Monitor 1440p 165Hz",
    price: 349,
    description: "High-refresh gaming monitor with Nano IPS panel.",
    category: "Monitors",
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=420&h=240&fit=crop",
  },
  {
    id: 24,
    name: "ASUS VP28UQG 4K Gaming Monitor",
    price: 499,
    description: "28-inch 4K UHD display with FreeSync Premium.",
    category: "Monitors",
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=420&h=240&fit=crop&q=80",
  },
  {
    id: 25,
    name: "Corsair K95 Platinum Mechanical Keyboard",
    price: 229,
    description: "Premium RGB mechanical keyboard with macro keys.",
    category: "Peripherals",
    image:
      "https://images.unsplash.com/photo-1587829191301-399ff619dd2c?w=420&h=240&fit=crop",
  },
  {
    id: 26,
    name: "Logitech MX Master 3S Mouse",
    price: 99,
    description: "Advanced wireless mouse for productivity and gaming.",
    category: "Peripherals",
    image:
      "https://images.unsplash.com/photo-1527814050087-3793815479db?w=420&h=240&fit=crop",
  },
  {
    id: 27,
    name: "SteelSeries QcK XXL Mousepad",
    price: 29,
    description: "Extra-large gaming mousepad for precision.",
    category: "Peripherals",
    image:
      "https://images.unsplash.com/photo-1587829191301-399ff619dd2c?w=420&h=240&fit=crop&q=80",
  },
  {
    id: 28,
    name: "HyperX Cloud Stinger 2 Headset",
    price: 79,
    description: "Comfortable gaming headset with surround sound.",
    category: "Audio",
    image:
      "https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=420&h=240&fit=crop",
  },
  {
    id: 29,
    name: "Corsair Virtuoso RGB Wireless Headset",
    price: 149,
    description: "Premium wireless gaming headset with premium audio.",
    category: "Audio",
    image:
      "https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=420&h=240&fit=crop&q=80",
  },
  {
    id: 30,
    name: "Ultimate Gaming PC Bundle",
    price: 3499,
    description: "Complete premium gaming setup with all components.",
    category: "Bundles",
    image:
      "https://images.unsplash.com/photo-1587829191301-399ff619dd2c?w=420&h=240&fit=crop",
  },
];

export default products;
