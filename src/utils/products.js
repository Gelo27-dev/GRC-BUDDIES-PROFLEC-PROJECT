const products = [

/*CPU */

  {
    id: 1,
    name: "AMD Ryzen™ 9 9950X3D2 Dual Edition Desktop Processor",
    price: 1600,
    description: "16-core flagship CPU with 128MB 3D V-Cache for the ultimate gaming and workstation experience.",
    category: "CPU",
    image:
      "https://easypc.com.ph/cdn/shop/files/02-main-front_540x.jpg?v=1776912390",
  },
  {
    id: 2,
    name: "9th Generation Intel Core i5-9400F 1151 2.9GHz CPU",
    price: 19549,
    description: "24-core ultra-fast CPU for heavy multitasking and professional content creation.",
    category: "CPU",
    image:
      "https://easypc.com.ph/cdn/shop/products/1808-a_540x.jpg?v=1586259917",
  },
  {
    id: 3,
    name: "AMD Ryzen 7 9850X3D",
    price: 13549,
    description: "8-core precision CPU optimized for competitive gaming and high-refresh-rate performance.",
    category: "CPU",
    image:
      "https://ecommerce.datablitz.com.ph/cdn/shop/files/fgncfhm_ffa177ac-4c42-46c7-aefa-5e8216258b16_1024x.jpg?v=1769826759",
  },
  {
    id: 4,
    name: "Intel Core Ultra 7 270K Plus",
    price: 15549,
    description: "24-core high-value CPU that offers flagship-level speeds for gaming and productivity.",
    category: "CPU",
    image:
      "https://m.media-amazon.com/images/I/412MX6p3FBL.jpg_BO30,255,255,255_UF750,750_SR1910,1000,0,C_QL100_.jpg",
  },
  {
    id: 5,
    name: "AMD Ryzen 9 9900X3D",
    price: 16549,
    description: "12-core high-end CPU balancing massive cache for gaming with strong multi-threaded power.",
    category: "CPU",
    image:
      "https://compuscience.com.eg/25267-medium_default/cpu-amd-ryzen-9-9950x-3d-box-am5-without-fan.jpg",
  },

  {
    id: 6,
    name: "Intel Core Ultra 9 290HX Plus",
    price: 12549,
    description: "24-core extreme-performance CPU designed for high-end mobile workstations and enthusiast laptops.",
    category: "CPU",
    image:
      "https://www.techpowerup.com/img/9KIUW058LC1giP45.jpg",
  },
  

  /*GRAPHIC CARD */

  {
    id: 7,
    name: "NVIDIA GeForce RTX 5090",
    price: 31999,
    description: "32GB GDDR7 flagship GPU for extreme 4K gaming and professional AI development.",
    category: "GPU",
    image:
      "https://m.media-amazon.com/images/I/71tV-csYdCL._AC_UF894,1000_QL80_.jpg",
  },
  {
    id: 8,
    name: "NVIDIA GeForce RTX 5080",
    price: 32199,
    description: "16GB GDDR7 ultra-fast GPU for high-refresh 4K gaming and smooth ray-tracing.",
    category: "GPU",
    image:
      "https://ecommerce.datablitz.com.ph/cdn/shop/files/bdfbfbddbf_800x.jpg?v=1753501996",
  },
  {
    id: 9,
    name: "AMD Radeon RX 9070 XT",
    price: 2319,
    description: "16GB GDDR6 high-performance GPU for smooth 4K rasterization and top-tier value..",
    category: "GPU",
    image:
      "https://dynaquestpc.com/cdn/shop/files/135_b7e5c53e-6cbd-4b19-b4db-8d7fa20cb399.png?v=1741422133&width=1080",
  },
  {
    id: 10,
    name: "NVIDIA GeForce RTX 5070 Ti",
    price: 26699,
    description: "16GB GDDR7 enthusiast GPU for high-refresh 1440p gaming and efficient 4K play.",
    category: "GPU",
    image:
      "https://media.very.co.uk/i/very/WGMXL_SQ1_0000000088_NO_COLOR_SLf?$pdp_300x400_x2$&fmt=jpg",
  },
  {
    id: 11,
    name: "AMD Radeon RX 9060 XT",
    price: 22199,
    description: "16GB GDDR6 powerhouse GPU for elite 1440p gaming with massive VRAM headroom.",
    category: "GPU",
    image:
      "https://cdn.pricespy.co.nz/product/standard/280/15172907.jpg",
  },
  {
    id: 12,
    name: "NVIDIA GeForce RTX 4090",
    price: 18299,
    description: "24GB GDDR6X legendary GPU for high-end content creation and consistent 4K gaming.",
    category: "GPU",
    image:
      "https://bermorzone.com.ph/wp-content/uploads/2023/11/MSI-GeForce-RTX-4090-GAMING-X-SLIM-24G.webp",
  },
  

  /*MOTHER BOARD */

  {
    id: 13,
    name: "MSI MEG X870E Godlike (AMD)",
    price: 5349,
    description: "The ultimate over-engineered flagship featuring a built-in  LCD and massive 24+2+1 power phases.",
    category: "Motherboard",
    image:
      "https://cdn.mos.cms.futurecdn.net/QpzX4j85YJVTuuEswZihZd.jpg",
  },
  {
    id: 14,
    name: "ASUS ROG Maximus Z890 Extreme (Intel)",
    price: 7299,
    description: "An E-ATX monster with a 24-phase VRM, ROG DIMM.2 for extra M.2 storage, and full USB4/Thunderbolt 4 support.",
    category: "Motherboard",
    image:
      "https://netcodex.ph/wp-content/uploads/2025/01/ASUS-ROG-MAXIMUS-Z890-EXTREME-Intel%C2%AE-Z890-LGA-1851-E-ATX-motherboard.jpg",
  },
   {
    id: 15,
    name: "ASRock Z890 Taichi (Intel)",
    price: 8299,
    description: "A high-end workstation board featuring six M.2 slots, high-fidelity ESS Sabre audio, and a unique gear-themed aesthetic.",
    category: "Motherboard",
    image:
      "https://cdn.mos.cms.futurecdn.net/sRqyz6mhXGdf4DeUZMS7Gg.jpg",
  },
   {
    id: 16,
    name: "Gigabyte X870E Aorus Master (AMD)",
    price: 6299,
    description: "A feature-rich enthusiast board with a  system for tool-less GPU and M.2 installation and support for DDR5-8600+ RAM.",
    category: "Motherboard",
    image:
      "https://netcodex.ph/wp-content/uploads/2024/10/GIGABYTE-X870E-AORUS-MASTER-300x210.jpg.webp",
  },
   {
    id: 17,
    name: "ASUS ROG Crosshair X870E Hero (AMD)",
    price: 9299,
    description: "A legendary high-end board equipped with  and massive heatsinks to maximize performance on Ryzen 9000X3D chips.",
    category: "Motherboard",
    image:
      "https://tpucdn.com/review/asus-rog-crosshair-x870e-hero/images/title.jpg",
  },
   {
    id: 18,
    name: "MSI MEG Z890 Unify-X (Intel)",
    price: 8299,
    description: "A specialized high-end board with only 2 DIMM slots, engineered specifically to push DDR5 memory to world-record frequencies.",
    category: "Motherboard",
    image:
      "https://cdna.pcpartpicker.com/static/forever/images/product/e379926ee862fe76216aa5b58fcb2b02.256p.jpg",
  },

/*MEMORY */

  {
    id: 19,
    name: "Team Elite Plus 8gb 1x8 3200Mhz Black Gold Ddr4 Memory",
    price: 4137 ,
    description: "Elevate your system performance with Team Elite Plus 8GB DDR4 Memory",
    category: "Memory",
    image:
      "https://easypc.com.ph/cdn/shop/products/Team_Elite_Plus_8gb_1x8_3200Mhz_Black_Gold_Ddr4_Memory-a_540x.jpg?v=1701842070",
  },
  {
    id: 20,
    name: "Biostar Storming V 8GB 3200Mhz DDR4 Memory",
    price: 3595 ,
    description: "The Biostar Storming V DDR4 is a reliable desktop memory module",
    category: "Memory",
    image:
      "https://easypc.com.ph/cdn/shop/files/11052-a_720x.png?v=1772689338",
  },
  {
    id: 21,
    name: "Klevv Bolt X 16GB 2x8 (KD48GU880-32A160U) 3200MHz DDR4 Memory Black",
    price: 8850 ,
    description: "Tested Speed is 3200MTs DDR4",
    category: "Memory",
    image:
      "https://easypc.com.ph/cdn/shop/files/11146-a_540x.png?v=1776907621",
  },
  {
    id: 22,
    name: "G.Skill Ripjaws V 16gb 2x8 3200mhz Ddr4 Memory Black",
    price: 5815,
    description: "G.Skill Ripjaws V 16GB DDR4 Memory 2x8GB offers fast 3200MHz speed for seamless multitasking.",
    category: "Memory",
    image:
      "https://easypc.com.ph/cdn/shop/products/G.Skill_Ripjaws_V_16gb_Black-b_540x.jpg?v=1697162459",
  },
  {
    id: 23,
    name: "Team Elite Vulcan TUF 16gb 2x8 3200mhz Ddr4 Gaming Memory",
    price: 5530,
    description: "Reliable DDR5 memory for everyday computing.",
    category: "Memory",
    image:
      "https://easypc.com.ph/cdn/shop/products/Team_Elite_Vulcan_TUF_16gb-a_540x.jpg?v=1697163701",
  },
  {
    id: 24,
    name: "Kingston Fury Beast 16GB KF556C36BBE-16 1x16 5600MT/s DDR5 CL36 Memory Black EXPO",
    price: 13288 ,
    description: "The Kingston FURY Beast DDR5 is a 16GB single module DDR5 memory .",
    category: "Memory",
    image:
      "https://easypc.com.ph/cdn/shop/files/10216-a_540x.png?v=1770842320",
  },
  /*SSD */
  {
    id: 25,
    name: "Lexar NM610 Pro 500gb M.2 NVME Solid State Drive",
    price: 5350 ,
    description: "speed and efficiency with Lexar NM610 Pro 500GB M.2 NVMe SSD.",
    category: "Storage",
    image:
      "https://easypc.com.ph/cdn/shop/products/Lexar_NM610_Pro_500gb_M.2_NVME_Solid_State_Drive-a_540x.jpg?v=1705905483",
  },
  {
    id: 26,
    name: "Team Group MP33 256GB M.2 PCIe NVME Solid State Drive",
    price: 3047 ,
    description: "Boost your systems speed with the Team Group MP33 256GB M.2 PCIe NVMe SSD.",
    category: "Storage",
    image:
      "https://easypc.com.ph/cdn/shop/files/Team_Group_MP33_256GB_-a_540x.jpg?v=1695627238",
  },
  {
    id: 27,
    name: "Team Group GX2 256gb SATA 2.5 Faster ",
    price: 2943 ,
    description: "Elevate your storage with Team Group GX2 256GB SATA 2.5 SSD.  ",
    category: "Storage",
    image:
      "https://easypc.com.ph/cdn/shop/products/Team_Group_GX2_256gb_SATA_2.5_Solid_State_Drive-a_540x.jpg?v=1700810263",
  },
  {
    id: 28,
    name: "Crucial P310 1TB M.2 NVMe PCIe Gen4x4 Solid State Drive",
    price: 8666 ,
    description: "High-performance PCIe 4.0 SSD for gaming.",
    category: "Storage",
    image:
      "https://easypc.com.ph/cdn/shop/files/10210-a_540x.png?v=1772007147",
  },
  {
    id: 29,
    name: "Team Group MP33 512GB M.2 PCIe Gen3.0 x4 NVME 1.3 Solid State Drive",
    price: 5303 ,
    description: "The Team Group MP33 512GB is a reliable NVMe SSD offering a significant speed upgrade over traditional SATA drives. ",
    category: "Storage",
    image:
      "https://easypc.com.ph/cdn/shop/files/10804-a_540x.png?v=1772007185",
  },
  {
    id: 30,
    name: "MSI Spatium M450 1TB PCIE 4.0 NVME M.2 Solid State Drive",
    price: 8068 ,
    description: "Elevate your storage performance with the MSI Spatium M450. This 1TB PCIe 4.0 NVMe M.2 SSD ",
    category: "Storage",
    image:
      "https://easypc.com.ph/cdn/shop/files/MSISpatiumM450-a_540x.png?v=1694587732",
  },

  /*COOLER */
  {
    id: 31,
    name: "NZXT Kraken Z73 AIO Cooler",
    price: 2599,
    description: "360mm all-in-one liquid cooler with LCD display.",
    category: "Cooling",
    image:
      "https://ecommerce.datablitz.com.ph/cdn/shop/products/1631128782-kraken-z73-rgb-white-keyshot.jpg?v=1676879764",
  },
  {
    id: 32,
    name: "Corsair H150i Elite Capellix AIO",
    price: 2499,
    description: "360mm liquid cooler with RGB lighting.",
    category: "Cooling",
    image:
      "https://ecommerce.datablitz.com.ph/cdn/shop/products/base-elite-capellix-xt-cooler-wht-config-Gallery-H150i-ELITE-CAPELLIX-XT-WHITE-01_800x.jpg?v=1676921879",
  },
  {
    id: 33,
    name: "Arctic Liquid Freezer III Pro 360",
    price: 2999,
    description: "High-performance 360mm AIO liquid cooler featuring an integrated VRM fan and a thick radiator for extreme heat dissipation..",
    category: "Cooling",
    image:
      "https://ecommerce.datablitz.com.ph/cdn/shop/files/Liquid_Freezer_III_Pro_360_Black_ARGB_Rainbow_g00_Quote_800x.jpg?v=1757239491",
  },
  {
    id: 34,
    name: "Lian Li Galahad II LCD",
    price: 1599,
    description: "Premium 360mm liquid cooler with a 2.88-inch IPS LCD screen on the pump head for real-time monitoring or custom GIFs.",
    category: "Cooling",
    image:
      "https://easypc.com.ph/cdn/shop/files/Lian_Li_Galahad_II_LCD_280_ARGB_Liquid_Cooling_Black-a_2048x2048.png?v=1699320789",
  },
  {
    id: 35,
    name: "RAKK DANUM 240MM AIO CPU Liquid Cooling RGB Black",
    price: 1600,
    description: "Cool your CPU with the RAKK DANUM 240MM AIO Liquid Cooling system. ",
    category: "Cooling",
    image:
      "https://easypc.com.ph/cdn/shop/files/RAKK_DANUM_240MM_AIO_CPU_Liquid_Cooling_RGB_Black-b_540x.png?v=1723450606",
  },
  {
    id: 36,
    name: "CoolerMaster MasterLiquid 240L Core Liquid Cooling Black",
    price: 4799,
    description: "The CoolerMaster MasterLiquid 240L Core is a 240mm closed-loop AIO liquid cooler featuring a Gen S dual-chamber pump, copper cold plate, and dual 120mm fans.",
    category: "Cooling",
    image:
      "https://easypc.com.ph/cdn/shop/files/10930-a_540x.png?v=1772409941",
  },
  /*PSU*/
  {
    id: 37,
    name: "Darkflash GP650 650W 80+ Bronze Power Supply",
    price: 2385,
    description: "The DarkFlash GP650 is a 650W power supply with 80 Plus Bronze certification, delivering efficient and stable power for gaming PC builds.",
    category: "Power",
    image:
      "https://easypc.com.ph/cdn/shop/files/Darkflash_GP650_650W_80_Bronze_Power_Supply-a_540x.png?v=1709014094",
  },
  {
    id: 38,
    name: "Asus Prime 750W 80+ Bronze Power Supply",
    price: 3995,
    description: "The Asus Prime 750W is an ATX12V power supply rated at 80+ Bronze efficiency. Measuring 150 x 150 x 86mm with a 120,000-hour MTBF ratingg",
    category: "Power",
    image:
      "https://easypc.com.ph/cdn/shop/files/10507-a_540x.png?v=1771009473",
  },
  {
    id: 39,
    name: "Seasonic S12II 520 watts 80 Bronze Power Supply",
    price: 3990,
    description: "The SEASONIC S12II 520 watts 80 Bronze Power Supply is a 520W 80+ Bronze rated power supply from SEASONIC",
    category: "Power",
    image:
      "https://easypc.com.ph/cdn/shop/products/28-a_540x.jpg?v=1588505843",
  },
  {
    id: 40,
    name: "Corsair Vs450 450 watts Power Supply",
    price: 2999,
    description: "The CORSAIR Vs450 450 watts Power Supply is a 450W power supply from CORSAIR, designed to power desktop PC builds.",
    category: "Power",
    image:
      "https://easypc.com.ph/cdn/shop/products/62-a_540x.jpg?v=1588505911",
  },
  {
    id: 41,
    name: "MSI MAG A500DN/ A600DN 500W and 600W 80+ Hydro Bearing Power Supply",
    price: 1999,
    description: "our system with MSI MAG A500DN/A600DN Power Supply. Choose 500W or 600W for reliable 80+ efficiency.",
    category: "Power",
    image:
      "https://easypc.com.ph/cdn/shop/products/MSI_MAG_A500DN_500W_80_Power_Supply-a_540x.jpg?v=1704867870",
  },
  {
    id: 42,
    name: "Thermaltake Smart SPR-0700 80 Plus RGB Power Supply 700watts",
    price: 2850,
    description: "80+ Gold certified fully modular PSU.",
    category: "Power",
    image:
      "https://easypc.com.ph/cdn/shop/products/1314-a_540x.jpg?v=1588507042",
  },
  /*CASE */  
  {
    id: 43,
    name: "RAKK TANAN MATX Tempered Glass with PSU and Fans",
    price: 1250,
    description: "The RAKK TANAN is a compact MATX case featuring a tempered glass side panel, a bundled 200W power supply, and pre-installed cooling fans with an LED on/off switch.",
    category: "Case",
    image:
      "https://easypc.com.ph/cdn/shop/files/11002_A_540x.png?v=1771405090",
  },
  {
    id: 44,
    name: "DarkFlash DB330M Micro ATX Tempred Glass Side and Front Panel Gaming PC Case Black",
    price: 1490,
    description: "Experience the gaming setup with the darkFlash DB330M Micro ATX PC Case. Featuring tempered glass side and front panels, it showcases your build in stunning style.",
    category: "Case",
    image:
      "https://easypc.com.ph/cdn/shop/files/DarkfFlash_DB330M_Micro_ATX_Tempred_Glass_Side_and_Front_Panel_Gaming_PC_Case_Black-a_066d19c1-14d8-489e-944d-4608bf379b49_540x.png?v=1724056593--",
  },
  {
    id: 45,
    name: "Rakk Haliya ATX Mid Tower Tempered PC Gaming Case",
    price: 1400,
    description: "Rakk Haliya ATX Mid Tower: gaming prowess in this Black/White PC Case. Tempered glass showcases your build. Support for mATX, iTX, and a 120mm fan ensures optimal cooling.",
    category: "Case",
    image:
      "https://easypc.com.ph/cdn/shop/products/Rakk_Haliya_ATX_Mid_Tower_Black-a_540x.jpg?v=1700617472",
  },
  {
    id: 46,
    name: "InPlay Meteor 03 Mid Tower Black and White Tempered Glass Gaming Case",
    price: 1690,
    description: "Immerse yourself in gaming excellence with the InPlay Meteor 03 Mid Tower Gaming Case.",
    category: "Case",
    image:
      "https://easypc.com.ph/cdn/shop/products/InPlay_Meteor_03_Mid_Tower_Black-a_540x.jpg?v=1701226324",
  },
  {
    id: 47,
    name: "Fantech Pulse CG71 RGB Mid Tower Case Black",
    price: 1380,
    description: "Immerse your build in style with the Fantech Pulse CG71 RGB Mid Tower Case in sleek black. Featuring vibrant RGB lighting, spacious interior, and optimal airflow, it blends aesthetics with functionality.",
    category: "Case",
    image:
      "https://easypc.com.ph/cdn/shop/products/Fantech_Pulse_CG71_RGB_Mid_Tower_Case_Black-a_540x.jpg?v=17011502405",
  },
  {
    id: 48,
    name: "CoolerMaster Elite 302 ARGB Micro ATX PC Case",
    price: 2160,
    description: "The CoolerMaster Elite 302 ARGB is a compact Micro-ATX case with 3 pre-installed 120mm ARGB fans and a tempered glass side panel. It features front USB 3.2 Gen1 Type-C connectivity in a space-efficient steel construction.",
    category: "Case",
    image:
      "https://easypc.com.ph/cdn/shop/files/10668-a_540x.png?v=1770941097",
  },

  /*FANS */
  
  {
    id: 49,
    name: "Keytech Tornado 120mm Chassis Fan with and Remote Control ARGB",
    price: 520,
    description: "The Keytech Tornado is a 3-in-1 120mm ARGB chassis fan kit that includes three fans, a control hub, and a wireless remote control for customizable RGB lighting.",
    category: "Fans",
    image:
      "https://easypc.com.ph/cdn/shop/files/Keytech_Tornado_3in1_120mm_Chassis_Fan-a_540x.jpg?v=1696582180",
  },
  {
    id: 50,
    name: "RAKK Maris Pro 120mm 3in1 Chassis Fan with Lightning Kit RGB",
    price: 790,
    description: "RAKK Maris Pro 120mm Chassis Fan: your PC aesthetics with vibrant RGB lighting from the Kit. Choose the single fan or 3-in-1 pack for optimal cooling and style..",
    category: "Fans",
    image:
      "https://easypc.com.ph/cdn/shop/products/RAKK_Maris_Pro_120mm_3in1_with_Lightning_Kit_RGB-a_540x.jpg?v=1700633167",
  },
  {
    id: 51,
    name: "Dark Flash Dr12 Pro 120mm 3in1 Chassis Fan with Control Hub and Remote Control RGB",
    price: 950,
    description: "Ultra-quiet 120mm premium cooling fans.",
    category: "Fans",
    image:
      "https://easypc.com.ph/cdn/shop/products/Dark_Flash_Dr12_Pro_120mm_3in1_Chassis_Fan-a_540x.jpg?v=1700611782",
  },


  
  {
    id: 52,
    name: "ID Cooling XF12025 TRIO 3 in 1-120mm Case Fan ARGB/RGB Black and Snow Chassis fan",
    price: 1350,
    description: "Elevate your cooling game with ID Cooling XF12025 TRIO 3-in-1 Case Fan. Featuring mesmerizing ARGB/RGB lighting in Black or Snow editions, this 120mm fan trio ensures optimal airflow with style.",
    category: "Fans",
    image:
      "https://easypc.com.ph/cdn/shop/products/ID_Cooling_XF12025_TRIO_3_in_1-120mm_Case_Fan_ARGB_Black-a_540x.jpg?v=1701745779",
  },
  {
    id: 53,
    name: "RAKK ABYSS 120mm 3in1 Cooling Fan with Lightning Kit RGB",
    price: 1790,
    description: "your PC cooling game with the RAKK ABYSS 120mm 3in1 Cooling Fan. a vibrant RGB display with the included Kit. Experience optimal airflow, silent operation, and stunning lighting effects.",
    category: "Fans",
    image:
      "https://easypc.com.ph/cdn/shop/products/RAKK_ABYSS_120mm_3in1_Cooling_Fan_with_Lightning_Kit_RGB-a_540x.jpg?v=1701397348",
  },
  {
    id: 54,
    name: "Keytech Storm X3 v2 3in1 120mm Chassis Fan with Control Hub and Remote Control ARGB",
    price: 495,
    description: "Enhance your PC cooling with Keytech Storm X3 v2 3in1 120mm Chassis Fan. Complete with control hub and remote, dive into customizable ARGB lighting.",
    category: "Fans",
    image:
      "https://easypc.com.ph/cdn/shop/products/KeytechStormX3v23in1120mmChassisFanwithControlHubandRemoteControlARGB-a_540x.jpg?v=1665640331",
  },
  
  /*MONITORS */
  {
    id: 55,
    name: "Samsung Odyssey OLED G9 (G95SD)",
    price: 21349,
    description: "49-inch curved super-ultrawide monitor with a 240Hz refresh rate and 0.03ms response time for immersive, wrap-around gaming.",
    category: "Monitors",
    image:
      "https://images.samsung.com/is/image/samsung/p6pim/ph/ls49dg950sexxp/gallery/ph-odyssey-oled-g9-g95sd-ls49dg950sexxp-546818032?$720_576_JPG$",
  },
  {
    id: 56,
    name: "ASUS VP28UQG 4K Gaming Monitor",
    price: 24499,
    description: "28-inch 4K UHD display with FreeSync Premium.",
    category: "Monitors",
    image:
      "https://brain-images-ssl.cdn.dixons.com/8/6/10191868/l_10191868_002.jpg",
  },
  {
    id: 57,
    name: "ASUS ROG Swift OLED PG32UCDM",
    price: 15499,
    description: "28-inch 4K UHD display with FreeSync Premium.",
    category: "Monitors",
    image:
      "https://rog.asus.com/media/1692603178869.jpg",
  },
  {
    id: 58,
    name: "LG UltraGear 32GS95UE",
    price: 51499,
    description: "28-inch 4K UHD display with FreeSync Premium.",
    category: "Monitors",
    image:
      "https://media.us.lg.com/transform/ecomm-PDPGallery-1100x730/6cbc01ad-ed26-48cd-ad37-97099fd071aa/Monitor-32GS95UV-W-OLED-Gallery_3000x3000?io=transform:fill,width:1536",
  },
  {
    id: 59,
    name: "Alienware AW3423DWF",
    price: 12499,
    description: "28-inch 4K UHD display with FreeSync Premium.",
    category: "Monitors",
    image:
      "https://bizaar.ai/cdn-cgi/image/format=webp,width=600,height=600,quality=80,fit=pad,background=%23ffffff/media/catalog/product/cache/4d6f5cc39f29d5596848b14ee8013ffb/A/W/AW3423DWF_ab5b.jpg",
  },
  {
    id: 60,
    name: " MSI MPG 271QRX QD-OLED",
    price: 21499,
    description: "28-inch 4K UHD display with FreeSync Premium.",
    category: "Monitors",
    image:
      "https://external-preview.redd.it/monitor-msi-mpg-321urx-qd-oled-31-5-uhd-240hz-monitor-949-99-v0-kg67HQxI_Dn4_RahGyLlHTUWaQ96JmseUN60HU0o3Aw.jpg?auto=webp&s=259d7c70227f8afd00a8281c60e668f3b5126b32",
  },

  /*PERI */
  {
    id: 61,
    name: "RAKK SONIDO 7.1 Virtual Surround RGB Gaming Headset USB Black",
    price: 770,
    description: "Experience immersive gaming audio with RAKK SONIDO 7.1",
    category: "Peripherals",
    image:
      "https://easypc.com.ph/cdn/shop/files/RAKK_SONIDO-a_320x.png?v=1697775017",
  },
  {
    id: 62,
    name: "Fantech HG11 Captain 7.1 RGB Gaming Headset",
    price: 1360,
    description: "The FANTECH HG11 Captain 7.1 RGB Gaming Headset is a headset from FANTECH.",
    category: "Peripherals",
    image:
      "https://easypc.com.ph/cdn/shop/products/1759-a_320x.jpg?v=1588507571",
  },
  {
    id: 63,
    name: "Edifier W820NB Plus Active Noise Cancellation Bluetooth Wireless Headset Gray",
    price: 2080,
    description: "The EDIFIER W820NB Plus Active Noise Cancellation Bluetooth Wireless.",
    category: "Peripherals",
    image:
      "https://easypc.com.ph/cdn/shop/files/10854-a_320x.png?v=1768468221",
  },

  /* Keyb*/
  {
    id: 64,
    name: "Fantech MK913 ATOM PRO83 Stellar Edition Mercury Red Switch Mechanical Keyboard",
    price: 2480,
    description: "The Fantech MK913 ATOM PRO83 Stellar Edition Mechanical Keyboard features Mercury Red switches.",
    category: "Peripherals",
    image:
      "https://easypc.com.ph/cdn/shop/files/Fantech_MK913_ATOM_PRO83_Stellar_Edition_Mercury_Red_Switch_Mechanical_Keyboard-a_320x.png?v=1720510361",
  },
  {
    id: 65,
    name: "Fantech MK913 ATOM PRO83 Stellar Edition Saturn Blue Switch Mechanical Keyboard",
    price: 2480,
    description: "The FANTECH MK913 ATOM PRO83 Stellar Edition Saturn Blue Switch Mecha.",
    category: "Peripherals",
    image:
      "https://easypc.com.ph/cdn/shop/files/Fantech_MK913_ATOM_PRO83_Stellar_Edition_Saturn_Blue_Switch_Mechanical_Keyboard-a_320x.png?v=1720510719",
  },
  {
    id: 66,
    name: "Aula F2183 TKL RGB Gaming Mechanical Hotswappable Keyboard",
    price: 2677,
    description: "The Aula F2183 TKL RGB Gaming Mechanical Keyboard features a compact tenkeyless design with hot-swappable switches for easy customization.",
    category: "Peripherals",
    image:
      "https://easypc.com.ph/cdn/shop/files/AulaF2183TKLRGBGamingMechanicalHotswappableKeyboard_4_320x.png?v=1729664734",
  },
  /*MOUSE */
 {
   id: 93,
   name: "Logitech G 502X Wired Gaming Mouse White",
   price: 3200,
   description: "The Logitech G 502X Wired Gaming Mouse in White features the HERO 25K sensor.",
   category: "Peripherals",
   image: "https://easypc.com.ph/cdn/shop/files/10994-a_320x.png?v=1770595140",
 },
  {
    id: 67,
    name: "RAKK DASIG X3 Ambidextrous Hotswap Trimode PAW3311 Huano 80M RGB Gaming Mouse White",
    price: 995,
    description: "The RAKK Dasig X3 gives you what every gamer needs.",
    category: "Peripherals",
    image:
      "https://easypc.com.ph/cdn/shop/files/10489-a_320x.png?v=1761609564",
  },
  {
    id: 68,
    name: "Rakk Alkus RGB Gaming Mouse",
    price: 895,
    description: "Advanced wireless mouse for productivity and gaming.",
    category: "Peripherals",
    image:
      "https://easypc.com.ph/cdn/shop/products/751-a_320x.jpg?v=1588506502",
  },
/*   KnB   */
  {
    id: 69,
    name: "Bloody B1500 Blazing Gaming Keyboard and Mouse",
    price: 499,
    description: "MOUSE Metal X' Glide Armor Boot",
    category: "Peripherals",
    image:
      "https://easypc.com.ph/cdn/shop/products/2254-a_320x.jpg?v=1586259548",
  },
  {
    id: 70,
    name: "A4Tech Bloody B2100 Blazing Gaming Keyboard and Mouse",
    price: 1675,
    description: "Metal X' Glide Armor Boot: Over 300 Kms.",
    category: "Peripherals",
    image:
      "https://easypc.com.ph/cdn/shop/products/2256-a_320x.jpg?v=1588508258",
  },
  {
    id: 71,
    name: "Corsair K57 RGB Wireless Keyboard/Harpoon RGB Mouse",
    price: 6995,
    description: "K57 RGB WIRELESS GAMING KEYBOARD: Vivid per-key RGB backlighting with CAPELLIX LEDs.",
    category: "Peripherals",
    image:
      "https://easypc.com.ph/cdn/shop/products/COCS2349-a_320x.jpg?v=1634192678",
  },
  /*Net */
  {
    id: 72,
    name: "TP-Link Archer AX72 AX5400 Dual-Band Wi-Fi 6 Router",
    price: 5000,
    description: "Unleash lightning-fast Wi-Fi speeds with the TP-Link Archer AX72 AX5400 Dual-Band Wi-Fi 6 Router.",
    category: "Peripherals",
    image:
      "https://easypc.com.ph/cdn/shop/files/TP-Link_Archer_AX72_AX5400-a_320x.jpg?v=1696895994",
  },
  {
    id: 73,
    name: "DITO Home WoWFi Pro 5G WiFi Router",
    price: 1490,
    description: "UNLI DATA valid for 15 Days.",
    category: "Peripherals",
    image:
      "https://easypc.com.ph/cdn/shop/files/11173-a_320x.png?v=1776907668",
  },
  {
    id: 74,
    name: "LB Link BL-WN151 150Mbps Wireless N USB Adapter",
    price: 99,
    description: "Stay connected effortlessly with the LB-Link BL-WN151 150Mbps.",
    category: "Peripherals",
    image:
      "https://easypc.com.ph/cdn/shop/products/LB_Link_BL-WN151_150Mbps_Wireless_N_USB_Adapter-a_320x.jpg?v=1700711022",
  },

  /*PC BUNDLE */
  {
    id: 75,
    name: "KING VINCE Sr. GAMING RIG",
    price: 57499,
    description: "Complete premium gaming setup with all components.",
    category: "Bundles",
    image:
      "https://geekawhat.com/wp-content/uploads/2025/11/FI_DM79-Cougar-CFV325-MSI-RTX-5080-Expert-Wide.jpg",
  },
  {
    id: 76,
    name: "ULTIMATE KING JACOB Jr. GAMING BUNDLE",
    price: 120999,
    description: "Complete premium gaming setup with all components.",
    category: "Bundles",
    image:
      "https://geekawhat.com/wp-content/uploads/2024/10/FI_-X870-Launch-Build-C8-Constellation-Feature.jpg",
  },
  {
    id: 77,
    name: "KING GONZALO III BUNDLE",
    price: 79999,
    description: "Complete premium gaming setup with all components.",
    category: "Bundles",
    image:
      "https://media.overclock3d.net/2024/09/Specsetup.jpg",
  },
  
  
];

export default products;
