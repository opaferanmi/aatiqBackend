import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { AdminUser } from "@/models/AdminUser";
import { AgeRange } from "@/models/AgeRange";
import { Category } from "@/models/Category";
import { Enquiry } from "@/models/Enquiry";
import { HomepageContent } from "@/models/HomepageContent";
import { InternalLink } from "@/models/InternalLink";
import { PageContent } from "@/models/PageContent";
import { PageSEO } from "@/models/PageSEO";
import { Product } from "@/models/Product";
import { Redirect } from "@/models/Redirect";
import { SEOSettings } from "@/models/SEOSettings";
import { Sitemap } from "@/models/Sitemap";
import { SiteSettings } from "@/models/SiteSettings";
import { Subcategory } from "@/models/Subcategory";

 

const MONGO_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/aatiq";

async function seed() {
  await mongoose.connect(MONGO_URI);
  console.log("✅  Connected to MongoDB:", MONGO_URI);

  // ── Wipe existing data ────────────────────────────────────────────────────
  await Promise.all([
    AdminUser.deleteMany({}),
    AgeRange.deleteMany({}),
    Category.deleteMany({}),
    Subcategory.deleteMany({}),
    Product.deleteMany({}),
    PageSEO.deleteMany({}),
    PageContent.deleteMany({}),
    HomepageContent.deleteMany({}),
    SiteSettings.deleteMany({}),
    SEOSettings.deleteMany({}),
    Redirect.deleteMany({}),
    InternalLink.deleteMany({}),
    Enquiry.deleteMany({}),
    Sitemap.deleteMany({}),
  ]);
  console.log("🗑️   Cleared existing collections");

  // ── 1. Admin Users ────────────────────────────────────────────────────────
  const hashedPassword = await bcrypt.hash("Admin@123", 12);

  const [superAdmin, contentMgr, seoMgr] = await AdminUser.insertMany([
    {
      firstName: "Aatiq",
      lastName: "Admin",
      email: "admin@aatiq.com",
      phone: "+1 (800) 000-0001",
      password: hashedPassword,
      role: "superadmin",
      permissions: ["*"],
      isActive: true,
      loginAttempts: 0,
      isLocked: false,
    },
    {
      firstName: "Sara",
      lastName: "Content",
      email: "content@aatiq.com",
      password: hashedPassword,
      role: "content_manager",
      permissions: [
        "products:read",
        "products:write",
        "categories:read",
        "categories:write",
      ],
      isActive: true,
      loginAttempts: 0,
      isLocked: false,
    },
    {
      firstName: "Tariq",
      lastName: "SEO",
      email: "seo@aatiq.com",
      password: hashedPassword,
      role: "seo_manager",
      permissions: [
        "seo:read",
        "seo:write",
        "redirects:read",
        "redirects:write",
      ],
      isActive: true,
      loginAttempts: 0,
      isLocked: false,
    },
  ]);
  console.log("👤  Admin users seeded");

  // ── 2. Age Ranges ─────────────────────────────────────────────────────────
  const ageRanges = await AgeRange.insertMany([
    {
      label: "7th Century",
      slug: "7th-century",
      startYear: 600,
      endYear: 699,
      displayOrder: 1,
      isActive: true,
      productCount: 0,
    },
    {
      label: "7th–8th Century",
      slug: "7th-8th-century",
      startYear: 600,
      endYear: 799,
      displayOrder: 2,
      isActive: true,
      productCount: 0,
    },
    {
      label: "8th Century",
      slug: "8th-century",
      startYear: 700,
      endYear: 799,
      displayOrder: 3,
      isActive: true,
      productCount: 0,
    },
    {
      label: "8th–9th Century",
      slug: "8th-9th-century",
      startYear: 700,
      endYear: 899,
      displayOrder: 4,
      isActive: true,
      productCount: 0,
    },
    {
      label: "9th Century",
      slug: "9th-century",
      startYear: 800,
      endYear: 899,
      displayOrder: 5,
      isActive: true,
      productCount: 0,
    },
    {
      label: "9th–10th Century",
      slug: "9th-10th-century",
      startYear: 800,
      endYear: 999,
      displayOrder: 6,
      isActive: true,
      productCount: 0,
    },
    {
      label: "10th Century",
      slug: "10th-century",
      startYear: 900,
      endYear: 999,
      displayOrder: 7,
      isActive: true,
      productCount: 0,
    },
    {
      label: "10th–11th Century",
      slug: "10th-11th-century",
      startYear: 900,
      endYear: 1099,
      displayOrder: 8,
      isActive: true,
      productCount: 0,
    },
    {
      label: "11th Century",
      slug: "11th-century",
      startYear: 1000,
      endYear: 1099,
      displayOrder: 9,
      isActive: true,
      productCount: 0,
    },
    {
      label: "11th–12th Century",
      slug: "11th-12th-century",
      startYear: 1000,
      endYear: 1199,
      displayOrder: 10,
      isActive: true,
      productCount: 0,
    },
    {
      label: "12th Century",
      slug: "12th-century",
      startYear: 1100,
      endYear: 1199,
      displayOrder: 11,
      isActive: true,
      productCount: 0,
    },
    {
      label: "12th–13th Century",
      slug: "12th-13th-century",
      startYear: 1100,
      endYear: 1299,
      displayOrder: 12,
      isActive: true,
      productCount: 0,
    },
    {
      label: "13th Century",
      slug: "13th-century",
      startYear: 1200,
      endYear: 1299,
      displayOrder: 13,
      isActive: true,
      productCount: 0,
    },
    {
      label: "13th–14th Century",
      slug: "13th-14th-century",
      startYear: 1200,
      endYear: 1399,
      displayOrder: 14,
      isActive: true,
      productCount: 0,
    },
    {
      label: "15th Century",
      slug: "15th-century",
      startYear: 1400,
      endYear: 1499,
      displayOrder: 15,
      isActive: true,
      productCount: 0,
    },
    {
      label: "15th–16th Century",
      slug: "15th-16th-century",
      startYear: 1400,
      endYear: 1599,
      displayOrder: 16,
      isActive: true,
      productCount: 0,
    },
    {
      label: "16th Century",
      slug: "16th-century",
      startYear: 1500,
      endYear: 1599,
      displayOrder: 17,
      isActive: true,
      productCount: 0,
    },
    {
      label: "17th Century",
      slug: "17th-century",
      startYear: 1600,
      endYear: 1699,
      displayOrder: 18,
      isActive: true,
      productCount: 0,
    },
    {
      label: "17th–18th Century",
      slug: "17th-18th-century",
      startYear: 1600,
      endYear: 1799,
      displayOrder: 19,
      isActive: true,
      productCount: 0,
    },
    {
      label: "18th Century",
      slug: "18th-century",
      startYear: 1700,
      endYear: 1799,
      displayOrder: 20,
      isActive: true,
      productCount: 0,
    },
    {
      label: "18th–19th Century",
      slug: "18th-19th-century",
      startYear: 1700,
      endYear: 1899,
      displayOrder: 21,
      isActive: true,
      productCount: 0,
    },
    {
      label: "19th Century",
      slug: "19th-century",
      startYear: 1800,
      endYear: 1899,
      displayOrder: 22,
      isActive: true,
      productCount: 0,
    },
    {
      label: "4th–5th Century",
      slug: "4th-5th-century",
      startYear: 300,
      endYear: 499,
      displayOrder: 23,
      isActive: true,
      productCount: 0,
    },
    {
      label: "5th Century",
      slug: "5th-century",
      startYear: 400,
      endYear: 499,
      displayOrder: 24,
      isActive: true,
      productCount: 0,
    },
    {
      label: "5th–6th Century",
      slug: "5th-6th-century",
      startYear: 400,
      endYear: 599,
      displayOrder: 25,
      isActive: true,
      productCount: 0,
    },
    {
      label: "6th–7th Century",
      slug: "6th-7th-century",
      startYear: 500,
      endYear: 699,
      displayOrder: 26,
      isActive: true,
      productCount: 0,
    },
    {
      label: "6th–4th Century BC",
      slug: "6th-4th-century-bc",
      startYear: -600,
      endYear: -300,
      displayOrder: 27,
      isActive: true,
      productCount: 0,
    },
    {
      label: "1st Century",
      slug: "1st-century",
      startYear: 0,
      endYear: 99,
      displayOrder: 28,
      isActive: true,
      productCount: 0,
    },
    {
      label: "1st–5th Century",
      slug: "1st-5th-century",
      startYear: 0,
      endYear: 499,
      displayOrder: 29,
      isActive: true,
      productCount: 0,
    },
  ]);

  // Helper: find age range by slug
  const ar = (slug: string) => ageRanges.find((a) => a.slug === slug)!;
  console.log("📅  Age ranges seeded");

  // ── 3. Categories ─────────────────────────────────────────────────────────
  const [catAntiques, catJewelry, catCoins] = await Category.insertMany([
    {
      name: "Antiques",
      slug: "antiques",
      description:
        "A curated collection of rare and historically significant Islamic, Mughal, and Persian antiques spanning ceramics, metalwork, glass, and arms.",
      displayOrder: 1,
      isActive: true,
      productCount: 0,
      subcategoryCount: 5,
    },
    {
      name: "Jewelry",
      slug: "jewelry",
      description:
        "Exquisite ancient and medieval jewelry including jade pendants, gold rings, seals, and ornate pieces from the Islamic and Mughal worlds.",
      displayOrder: 2,
      isActive: true,
      productCount: 0,
      subcategoryCount: 3,
    },
    {
      name: "Coins",
      slug: "coins",
      description:
        "Authenticated Islamic coins from the Umayyad, Abbasid, and Mughal caliphates and empires.",
      displayOrder: 3,
      isActive: true,
      productCount: 0,
      subcategoryCount: 3,
    },
  ]);
  console.log("🗂️   Categories seeded");

  // ── 4. Subcategories ──────────────────────────────────────────────────────
  const subcategories = await Subcategory.insertMany([
    // Antiques subcategories
    {
      name: "Ceramics & Pottery",
      slug: "ceramics-pottery",
      categoryId: catAntiques._id,
      categoryName: "Antiques",
      displayOrder: 1,
      isActive: true,
      productCount: 0,
    },
    {
      name: "Metalwork",
      slug: "metalwork",
      categoryId: catAntiques._id,
      categoryName: "Antiques",
      displayOrder: 2,
      isActive: true,
      productCount: 0,
    },
    {
      name: "Glass",
      slug: "glass",
      categoryId: catAntiques._id,
      categoryName: "Antiques",
      displayOrder: 3,
      isActive: true,
      productCount: 0,
    },
    {
      name: "Arms & Armour",
      slug: "arms-armour",
      categoryId: catAntiques._id,
      categoryName: "Antiques",
      displayOrder: 4,
      isActive: true,
      productCount: 0,
    },
    {
      name: "Stonework & Jade",
      slug: "stonework-jade",
      categoryId: catAntiques._id,
      categoryName: "Antiques",
      displayOrder: 5,
      isActive: true,
      productCount: 0,
    },
    // Jewelry subcategories
    {
      name: "Rings & Seals",
      slug: "rings-seals",
      categoryId: catJewelry._id,
      categoryName: "Jewelry",
      displayOrder: 1,
      isActive: true,
      productCount: 0,
    },
    {
      name: "Pendants & Amulets",
      slug: "pendants-amulets",
      categoryId: catJewelry._id,
      categoryName: "Jewelry",
      displayOrder: 2,
      isActive: true,
      productCount: 0,
    },
    {
      name: "Bangles & Bracelets",
      slug: "bangles-bracelets",
      categoryId: catJewelry._id,
      categoryName: "Jewelry",
      displayOrder: 3,
      isActive: true,
      productCount: 0,
    },
    // Coins subcategories
    {
      name: "Umayyad Coinage",
      slug: "umayyad-coinage",
      categoryId: catCoins._id,
      categoryName: "Coins",
      displayOrder: 1,
      isActive: true,
      productCount: 0,
    },
    {
      name: "Abbasid Coinage",
      slug: "abbasid-coinage",
      categoryId: catCoins._id,
      categoryName: "Coins",
      displayOrder: 2,
      isActive: true,
      productCount: 0,
    },
    {
      name: "Mughal Coinage",
      slug: "mughal-coinage",
      categoryId: catCoins._id,
      categoryName: "Coins",
      displayOrder: 3,
      isActive: true,
      productCount: 0,
    },
  ]);

  const sub = (slug: string) => subcategories.find((s) => s.slug === slug)!;
  console.log("📁  Subcategories seeded");

  // ── 5. Products ───────────────────────────────────────────────────────────
  const placeholder = (n: number) =>
    `https://placehold.co/800x600?text=Product+${n}`;

  const productDocs = [
    // ── ANTIQUES / Metalwork ──────────────────────────────────────────────
    {
      title:
        "A Khorassan Copper Inlaid Bronze Incense Burner in the Form of a Dove",
      description:
        "A remarkable Khorassan bronze incense burner cast in the form of a dove with intricate copper inlay detailing the feathers. The hollow body served as an incense chamber with smoke escaping through pierced wing joints. An exceptional example of Islamic animal-form metalwork.",
      itemNumber: "ANT-001",
      productType: "antique",
      categoryId: catAntiques._id,
      categoryName: "Antiques",
      subcategoryId: sub("metalwork")._id,
      subcategoryName: "Metalwork",
      images: [
        {
          url: placeholder(1),
          caption: "Front view",
          isPrimary: true,
          displayOrder: 0,
        },
      ],
      specifications: {
        material: "Bronze with copper inlay",
        origin: "Khorasan, Eastern Iran",
        condition: "Very good",
      },
      price: 18500,
      priceDisplay: "$18,500",
      isAvailable: true,
      slug: "khorassan-copper-inlaid-bronze-incense-burner-dove",
      isFeatured: true,
      isHighlight: true,
      displayOrder: 1,
    },
    {
      title: "An Early Islamic Bronze Ewer",
      description:
        "A beautifully proportioned early Islamic bronze ewer with a slender neck, globular body, and elegant handle. Surface decorated with engraved geometric and floral bands. Provenance from a European private collection.",
      itemNumber: "ANT-002",
      productType: "antique",
      categoryId: catAntiques._id,
      categoryName: "Antiques",
      subcategoryId: sub("metalwork")._id,
      subcategoryName: "Metalwork",
      images: [
        {
          url: placeholder(2),
          caption: "Side view",
          isPrimary: true,
          displayOrder: 0,
        },
      ],
      specifications: {
        material: "Cast bronze",
        origin: "Iraq or Iran",
        condition: "Good, minor patina",
      },
      price: 22000,
      priceDisplay: "$22,000",
      isAvailable: true,
      ageRangeId: ar("9th-10th-century")._id,
      ageRangeLabel: "9th–10th Century",
      yearEstimate: { startYear: 850, endYear: 975 },
      slug: "early-islamic-bronze-ewer",
      isFeatured: true,
      isHighlight: false,
      displayOrder: 2,
    },
    {
      title: "A Khorasan Silver Inlaid Bronze",
      description:
        "A significant Khorasan bronze object with rich silver inlay depicting arabesque scrollwork and calligraphic cartouches. The careful craftsmanship is representative of the high point of Khorasan metalwork during the 12th century.",
      itemNumber: "ANT-003",
      productType: "antique",
      categoryId: catAntiques._id,
      categoryName: "Antiques",
      subcategoryId: sub("metalwork")._id,
      subcategoryName: "Metalwork",
      images: [
        {
          url: placeholder(3),
          caption: "Detail view",
          isPrimary: true,
          displayOrder: 0,
        },
      ],
      specifications: {
        material: "Bronze, silver inlay",
        origin: "Khorasan",
        condition: "Good",
      },
      price: 34000,
      priceDisplay: "$34,000",
      isAvailable: true,
      ageRangeId: ar("12th-century")._id,
      ageRangeLabel: "12th Century",
      yearEstimate: { startYear: 1100, endYear: 1199 },
      slug: "khorasan-silver-inlaid-bronze",
      isFeatured: false,
      isHighlight: true,
      displayOrder: 3,
    },
    {
      title: "A Khorasan Openwork Bronze Incense Burner in the Form of a Bird",
      description:
        "A pierced openwork bronze incense burner fashioned as a stylised bird with outstretched wings. The entire surface is covered with elaborate geometric and vegetal openwork, allowing fragrant smoke to billow through. Khorasan, 12th century.",
      itemNumber: "ANT-004",
      productType: "antique",
      categoryId: catAntiques._id,
      categoryName: "Antiques",
      subcategoryId: sub("metalwork")._id,
      subcategoryName: "Metalwork",
      images: [{ url: placeholder(4), isPrimary: true, displayOrder: 0 }],
      specifications: { material: "Cast bronze, openwork", origin: "Khorasan" },
      price: 27500,
      priceDisplay: "$27,500",
      isAvailable: true,
      ageRangeId: ar("12th-century")._id,
      ageRangeLabel: "12th Century",
      yearEstimate: { startYear: 1100, endYear: 1199 },
      slug: "khorasan-openwork-bronze-incense-burner-bird",
      isFeatured: false,
      isHighlight: false,
      displayOrder: 4,
    },
    {
      title: "A Timurid Bronze Jug (Mashrabah)",
      description:
        "An elegant Timurid bronze jug with a wide flat base, tapering body, and tall neck. Engraved with continuous bands of interlaced arabesque and inscriptions with benedictory phrases. 15th–16th century.",
      itemNumber: "ANT-005",
      productType: "antique",
      categoryId: catAntiques._id,
      categoryName: "Antiques",
      subcategoryId: sub("metalwork")._id,
      subcategoryName: "Metalwork",
      images: [{ url: placeholder(5), isPrimary: true, displayOrder: 0 }],
      specifications: { material: "Bronze", origin: "Timurid Central Asia" },
      price: 19800,
      priceDisplay: "$19,800",
      isAvailable: true,
      ageRangeId: ar("15th-16th-century")._id,
      ageRangeLabel: "15th–16th Century",
      yearEstimate: { startYear: 1400, endYear: 1580 },
      slug: "timurid-bronze-jug-mashrabah",
      isFeatured: false,
      isHighlight: false,
      displayOrder: 5,
    },
    {
      title: "A Ghaznavid Engraved High Tin Bronze Ewer",
      description:
        "A rare Ghaznavid high-tin bronze ewer with a bright silvery finish resulting from its elevated tin content. Decorated with engraved hunting scenes and vegetal bands around the neck and shoulder. 11th century.",
      itemNumber: "ANT-006",
      productType: "antique",
      categoryId: catAntiques._id,
      categoryName: "Antiques",
      subcategoryId: sub("metalwork")._id,
      subcategoryName: "Metalwork",
      images: [{ url: placeholder(6), isPrimary: true, displayOrder: 0 }],
      specifications: {
        material: "High-tin bronze",
        origin: "Ghaznavid Afghanistan/Iran",
      },
      price: 31000,
      priceDisplay: "$31,000",
      isAvailable: true,
      ageRangeId: ar("11th-century")._id,
      ageRangeLabel: "11th Century",
      yearEstimate: { startYear: 1000, endYear: 1099 },
      slug: "ghaznavid-engraved-high-tin-bronze-ewer",
      isFeatured: false,
      isHighlight: true,
      displayOrder: 6,
    },
    {
      title:
        "An Extremely Rare Mamluk Calligraphic Brass Silver Inlaid Candlestick",
      description:
        "An exceptional Mamluk brass candlestick with lavish silver inlay covering the entire surface with thuluth calligraphic inscriptions, interlaced strapwork, and medallion arabesques. A museum-quality piece from the golden age of Mamluk metalwork.",
      itemNumber: "ANT-007",
      productType: "antique",
      categoryId: catAntiques._id,
      categoryName: "Antiques",
      subcategoryId: sub("metalwork")._id,
      subcategoryName: "Metalwork",
      images: [{ url: placeholder(7), isPrimary: true, displayOrder: 0 }],
      specifications: {
        material: "Brass, silver inlay",
        origin: "Egypt or Syria, Mamluk period",
      },
      price: 85000,
      priceDisplay: "$85,000",
      isAvailable: true,
      ageRangeId: ar("13th-14th-century")._id,
      ageRangeLabel: "13th–14th Century",
      yearEstimate: { startYear: 1250, endYear: 1390 },
      slug: "mamluk-calligraphic-brass-silver-inlaid-candlestick",
      isFeatured: true,
      isHighlight: true,
      displayOrder: 7,
    },

    // ── ANTIQUES / Ceramics & Pottery ─────────────────────────────────────
    {
      title: "A Samarqand Large Dish with Floral Motif",
      description:
        "A large and impressive Samarqand earthenware dish decorated in manganese black slip with a central multi-petal rosette surrounded by a Kufic inscription band. Cream slip ground. 10th century.",
      itemNumber: "ANT-008",
      productType: "antique",
      categoryId: catAntiques._id,
      categoryName: "Antiques",
      subcategoryId: sub("ceramics-pottery")._id,
      subcategoryName: "Ceramics & Pottery",
      images: [{ url: placeholder(8), isPrimary: true, displayOrder: 0 }],
      specifications: {
        material: "Earthenware, slip-painted",
        origin: "Samarqand, Transoxiana",
      },
      price: 16500,
      priceDisplay: "$16,500",
      isAvailable: true,
      ageRangeId: ar("10th-century")._id,
      ageRangeLabel: "10th Century",
      yearEstimate: { startYear: 900, endYear: 999 },
      slug: "samarqand-large-dish-floral-motif",
      isFeatured: true,
      isHighlight: false,
      displayOrder: 8,
    },
    {
      title: "A Calligraphic Samanid Pottery Bowl",
      description:
        "A fine Samanid earthenware bowl with bold black calligraphic inscription on a cream slip ground. The powerful Kufic script reads benedictory phrases. Outstanding graphic quality. 10th century.",
      itemNumber: "ANT-009",
      productType: "antique",
      categoryId: catAntiques._id,
      categoryName: "Antiques",
      subcategoryId: sub("ceramics-pottery")._id,
      subcategoryName: "Ceramics & Pottery",
      images: [{ url: placeholder(9), isPrimary: true, displayOrder: 0 }],
      specifications: {
        material: "Earthenware, slip-painted",
        origin: "Nishapur or Samarqand",
      },
      price: 14000,
      priceDisplay: "$14,000",
      isAvailable: true,
      ageRangeId: ar("10th-century")._id,
      ageRangeLabel: "10th Century",
      yearEstimate: { startYear: 900, endYear: 999 },
      slug: "calligraphic-samanid-pottery-bowl",
      isFeatured: false,
      isHighlight: false,
      displayOrder: 9,
    },
    {
      title: "A Highly Important Samanid Calligraphic Pottery Bowl",
      description:
        "An exceptionally important Samanid bowl bearing a lengthy calligraphic inscription in a refined angular Kufic. The quality of the script and the size of the vessel place it among the finest examples of Samanid pottery known. 10th century.",
      itemNumber: "ANT-010",
      productType: "antique",
      categoryId: catAntiques._id,
      categoryName: "Antiques",
      subcategoryId: sub("ceramics-pottery")._id,
      subcategoryName: "Ceramics & Pottery",
      images: [{ url: placeholder(10), isPrimary: true, displayOrder: 0 }],
      specifications: {
        material: "Earthenware, slip-painted",
        origin: "Nishapur or Samarqand",
      },
      price: 48000,
      priceDisplay: "$48,000",
      isAvailable: true,
      ageRangeId: ar("10th-century")._id,
      ageRangeLabel: "10th Century",
      yearEstimate: { startYear: 900, endYear: 999 },
      slug: "highly-important-samanid-calligraphic-pottery-bowl",
      isFeatured: true,
      isHighlight: true,
      displayOrder: 10,
    },
    {
      title: "An Abbasid Lustre Pottery Bowl",
      description:
        "A striking Abbasid lusterware bowl with metallic golden-brown lustre decoration on a white tin glaze. The interior decorated with a large central roundel containing an animal figure surrounded by scrolling vegetal motifs. 9th–10th century.",
      itemNumber: "ANT-011",
      productType: "antique",
      categoryId: catAntiques._id,
      categoryName: "Antiques",
      subcategoryId: sub("ceramics-pottery")._id,
      subcategoryName: "Ceramics & Pottery",
      images: [{ url: placeholder(11), isPrimary: true, displayOrder: 0 }],
      specifications: {
        material: "Fritware, lustre decoration",
        origin: "Iraq, Basra or Samarra",
      },
      price: 38000,
      priceDisplay: "$38,000",
      isAvailable: true,
      ageRangeId: ar("9th-10th-century")._id,
      ageRangeLabel: "9th–10th Century",
      yearEstimate: { startYear: 850, endYear: 975 },
      slug: "abbasid-lustre-pottery-bowl",
      isFeatured: false,
      isHighlight: true,
      displayOrder: 11,
    },
    {
      title: "A Nishapur Calligraphic Bowl",
      description:
        "A superb Nishapur earthenware bowl with powerful Kufic calligraphy executed in manganese purple and red ochre on a cream slip. The inscription reads a popular benedictory aphorism. 10th century.",
      itemNumber: "ANT-012",
      productType: "antique",
      categoryId: catAntiques._id,
      categoryName: "Antiques",
      subcategoryId: sub("ceramics-pottery")._id,
      subcategoryName: "Ceramics & Pottery",
      images: [{ url: placeholder(12), isPrimary: true, displayOrder: 0 }],
      specifications: {
        material: "Earthenware, slip-painted",
        origin: "Nishapur, Khorasan",
      },
      price: 21000,
      priceDisplay: "$21,000",
      isAvailable: true,
      ageRangeId: ar("10th-century")._id,
      ageRangeLabel: "10th Century",
      yearEstimate: { startYear: 900, endYear: 999 },
      slug: "nishapur-calligraphic-bowl",
      isFeatured: false,
      isHighlight: false,
      displayOrder: 12,
    },

    // ── ANTIQUES / Glass ──────────────────────────────────────────────────
    {
      title: "A Facet-Cut Glass Bottle",
      description:
        "A fine early Islamic glass bottle with deeply cut hexagonal facets covering the lower body and shoulder. The faceting technique, inherited from Sasanian glassmaking, reached its peak refinement in this period. 9th–10th century.",
      itemNumber: "ANT-013",
      productType: "antique",
      categoryId: catAntiques._id,
      categoryName: "Antiques",
      subcategoryId: sub("glass")._id,
      subcategoryName: "Glass",
      images: [{ url: placeholder(13), isPrimary: true, displayOrder: 0 }],
      specifications: {
        material: "Blown and cut glass",
        origin: "Iraq or Iran",
        color: "Pale green",
      },
      price: 29000,
      priceDisplay: "$29,000",
      isAvailable: true,
      ageRangeId: ar("9th-10th-century")._id,
      ageRangeLabel: "9th–10th Century",
      yearEstimate: { startYear: 850, endYear: 975 },
      slug: "facet-cut-glass-bottle",
      isFeatured: false,
      isHighlight: true,
      displayOrder: 13,
    },
    {
      title: "An Extremely Beautiful Early Islamic Glass Blue Bowl",
      description:
        "An intact early Islamic cobalt blue glass bowl of exceptional quality, free-blown with a slight pinch to create a gentle footing. The deep blue colour is among the finest examples of early Islamic glass. 10th–11th century.",
      itemNumber: "ANT-014",
      productType: "antique",
      categoryId: catAntiques._id,
      categoryName: "Antiques",
      subcategoryId: sub("glass")._id,
      subcategoryName: "Glass",
      images: [{ url: placeholder(14), isPrimary: true, displayOrder: 0 }],
      specifications: {
        material: "Free-blown glass",
        origin: "Iran or Iraq",
        color: "Deep cobalt blue",
      },
      price: 42000,
      priceDisplay: "$42,000",
      isAvailable: true,
      ageRangeId: ar("10th-11th-century")._id,
      ageRangeLabel: "10th–11th Century",
      yearEstimate: { startYear: 950, endYear: 1075 },
      slug: "early-islamic-glass-blue-bowl",
      isFeatured: true,
      isHighlight: true,
      displayOrder: 14,
    },
    {
      title: "A Rare Cameo Glass Bowl with Hares Decoration",
      description:
        "An extremely rare Islamic cameo glass bowl with white overlay cut to reveal an amber ground, depicting a continuous frieze of running hares within scrolling vegetal borders. Very few comparable examples are known. 9th–10th century.",
      itemNumber: "ANT-015",
      productType: "antique",
      categoryId: catAntiques._id,
      categoryName: "Antiques",
      subcategoryId: sub("glass")._id,
      subcategoryName: "Glass",
      images: [{ url: placeholder(15), isPrimary: true, displayOrder: 0 }],
      specifications: {
        material: "Cameo glass, white on amber",
        origin: "Iran or Iraq",
      },
      price: 95000,
      priceDisplay: "$95,000",
      isAvailable: true,
      ageRangeId: ar("9th-10th-century")._id,
      ageRangeLabel: "9th–10th Century",
      yearEstimate: { startYear: 850, endYear: 975 },
      slug: "cameo-glass-bowl-hares-decoration",
      isFeatured: true,
      isHighlight: true,
      displayOrder: 15,
    },
    {
      title: "Seven Roman Glass Vessels",
      description:
        "A collection of seven Roman glass vessels in various forms including unguentaria, flasks, and bottles. Each piece retains beautiful iridescent weathering patina. 1st–5th century AD.",
      itemNumber: "ANT-016",
      productType: "antique",
      categoryId: catAntiques._id,
      categoryName: "Antiques",
      subcategoryId: sub("glass")._id,
      subcategoryName: "Glass",
      images: [{ url: placeholder(16), isPrimary: true, displayOrder: 0 }],
      specifications: {
        material: "Blown glass",
        origin: "Roman Empire, Eastern Mediterranean",
      },
      price: 12500,
      priceDisplay: "$12,500",
      isAvailable: true,
      ageRangeId: ar("1st-5th-century")._id,
      ageRangeLabel: "1st–5th Century",
      yearEstimate: { startYear: 0, endYear: 499 },
      slug: "seven-roman-glass-vessels",
      isFeatured: false,
      isHighlight: false,
      displayOrder: 16,
    },

    // ── ANTIQUES / Arms & Armour ──────────────────────────────────────────
    {
      title: "A Watered-Steel Dagger (Kard) with Lapis-Lazuli Hilt",
      description:
        "A fine Persian kard with a single-edged watered-steel blade displaying prominent wootz patterning. The hilt is crafted from solid lapis lazuli with a silver bolster, making this an exceptional example of Islamic arms. 18th century.",
      itemNumber: "ANT-017",
      productType: "antique",
      categoryId: catAntiques._id,
      categoryName: "Antiques",
      subcategoryId: sub("arms-armour")._id,
      subcategoryName: "Arms & Armour",
      images: [{ url: placeholder(17), isPrimary: true, displayOrder: 0 }],
      specifications: {
        material: "Wootz steel, lapis lazuli, silver",
        origin: "Persia",
      },
      price: 24500,
      priceDisplay: "$24,500",
      isAvailable: true,
      ageRangeId: ar("18th-century")._id,
      ageRangeLabel: "18th Century",
      yearEstimate: { startYear: 1700, endYear: 1799 },
      slug: "watered-steel-dagger-kard-lapis-lazuli-hilt",
      isFeatured: false,
      isHighlight: false,
      displayOrder: 17,
    },
    {
      title: "A Fine Watered-Steel Curved Sword (Shamshir)",
      description:
        "A magnificent Persian shamshir with a deeply curved single-edged watered-steel blade of exceptional quality. The hilt features carved ivory grip panels with gold koftgari decoration. With original scabbard. 17th–18th century.",
      itemNumber: "ANT-018",
      productType: "antique",
      categoryId: catAntiques._id,
      categoryName: "Antiques",
      subcategoryId: sub("arms-armour")._id,
      subcategoryName: "Arms & Armour",
      images: [{ url: placeholder(18), isPrimary: true, displayOrder: 0 }],
      specifications: {
        material: "Wootz steel, ivory, gold koftgari",
        origin: "Persia",
      },
      price: 55000,
      priceDisplay: "$55,000",
      isAvailable: true,
      ageRangeId: ar("17th-18th-century")._id,
      ageRangeLabel: "17th–18th Century",
      yearEstimate: { startYear: 1650, endYear: 1780 },
      slug: "fine-watered-steel-curved-sword-shamshir",
      isFeatured: true,
      isHighlight: true,
      displayOrder: 18,
    },
    {
      title: "A Mughal Jade and Gold-Inlaid Jade-Hilted Dagger (Khanjar)",
      description:
        "A superb Mughal khanjar with a curved double-edged blade and an exquisitely carved jade hilt inlaid with gold and set with rubies and emeralds in kundan technique. An exceptional example of Mughal court craftsmanship. 18th century.",
      itemNumber: "ANT-019",
      productType: "antique",
      categoryId: catAntiques._id,
      categoryName: "Antiques",
      subcategoryId: sub("arms-armour")._id,
      subcategoryName: "Arms & Armour",
      images: [{ url: placeholder(19), isPrimary: true, displayOrder: 0 }],
      specifications: {
        material: "Steel, jade, gold, rubies, emeralds",
        origin: "Mughal India",
      },
      price: 72000,
      priceDisplay: "$72,000",
      isAvailable: true,
      ageRangeId: ar("18th-century")._id,
      ageRangeLabel: "18th Century",
      yearEstimate: { startYear: 1700, endYear: 1799 },
      slug: "mughal-jade-gold-inlaid-dagger-khanjar",
      isFeatured: true,
      isHighlight: true,
      displayOrder: 19,
    },

    // ── JEWELRY / Rings & Seals ───────────────────────────────────────────
    {
      title:
        "A Rare Post-Sassanian or Early Islamic Sapphire Iconographic Gold Ring",
      description:
        "An extraordinary gold finger ring set with a large natural sapphire engraved with an iconographic scene in the Sassanian tradition. The gold hoop is finely worked with beaded borders. A transitional piece bridging the Sassanian and early Islamic periods.",
      itemNumber: "JWL-001",
      productType: "jewelry",
      categoryId: catJewelry._id,
      categoryName: "Jewelry",
      subcategoryId: sub("rings-seals")._id,
      subcategoryName: "Rings & Seals",
      images: [{ url: placeholder(20), isPrimary: true, displayOrder: 0 }],
      specifications: { material: "Gold, sapphire", origin: "Iran or Iraq" },
      price: 68000,
      priceDisplay: "$68,000",
      isAvailable: true,
      slug: "post-sassanian-sapphire-iconographic-gold-ring",
      isFeatured: true,
      isHighlight: true,
      displayOrder: 1,
    },
    {
      title: "A Sasanian Gold and Garnet Finger Ring",
      description:
        "A fine Sasanian gold finger ring with an oval bezel set with a deep red garnet intaglio engraved with a royal bust in profile. The hoop is decorated with granulation and twisted wire borders. 5th–6th century.",
      itemNumber: "JWL-002",
      productType: "jewelry",
      categoryId: catJewelry._id,
      categoryName: "Jewelry",
      subcategoryId: sub("rings-seals")._id,
      subcategoryName: "Rings & Seals",
      images: [{ url: placeholder(21), isPrimary: true, displayOrder: 0 }],
      specifications: {
        material: "Gold, garnet intaglio",
        origin: "Sasanian Iran",
      },
      price: 32000,
      priceDisplay: "$32,000",
      isAvailable: true,
      ageRangeId: ar("5th-6th-century")._id,
      ageRangeLabel: "5th–6th Century",
      yearEstimate: { startYear: 400, endYear: 599 },
      slug: "sasanian-gold-garnet-finger-ring",
      isFeatured: false,
      isHighlight: true,
      displayOrder: 2,
    },
    {
      title: "Six Timurid and Early Safavid Engraved Jade Seals",
      description:
        "A fine group of six jade seals spanning the Timurid and early Safavid periods, each engraved with calligraphic inscriptions including names, titles, and religious phrases. Ranging in colour from pale celadon to rich spinach green. 15th–16th century.",
      itemNumber: "JWL-003",
      productType: "jewelry",
      categoryId: catJewelry._id,
      categoryName: "Jewelry",
      subcategoryId: sub("rings-seals")._id,
      subcategoryName: "Rings & Seals",
      images: [{ url: placeholder(22), isPrimary: true, displayOrder: 0 }],
      specifications: {
        material: "Nephrite jade",
        origin: "Timurid/Safavid Central Asia or Iran",
      },
      price: 28000,
      priceDisplay: "$28,000",
      isAvailable: true,
      ageRangeId: ar("15th-16th-century")._id,
      ageRangeLabel: "15th–16th Century",
      yearEstimate: { startYear: 1400, endYear: 1599 },
      slug: "timurid-safavid-engraved-jade-seals",
      isFeatured: false,
      isHighlight: false,
      displayOrder: 3,
    },

    // ── JEWELRY / Pendants & Amulets ──────────────────────────────────────
    {
      title: "A Timurid Inscribed Jade Amulet",
      description:
        "A finely carved Timurid jade amulet of rectangular form with pierced suspension loop, engraved on both faces with Quranic verses in naskh script. Pale celadon jade with subtle inclusions. 15th century.",
      itemNumber: "JWL-004",
      productType: "jewelry",
      categoryId: catJewelry._id,
      categoryName: "Jewelry",
      subcategoryId: sub("pendants-amulets")._id,
      subcategoryName: "Pendants & Amulets",
      images: [{ url: placeholder(23), isPrimary: true, displayOrder: 0 }],
      specifications: {
        material: "Nephrite jade",
        origin: "Timurid Central Asia",
      },
      price: 19500,
      priceDisplay: "$19,500",
      isAvailable: true,
      ageRangeId: ar("15th-century")._id,
      ageRangeLabel: "15th Century",
      yearEstimate: { startYear: 1400, endYear: 1499 },
      slug: "timurid-inscribed-jade-amulet",
      isFeatured: false,
      isHighlight: false,
      displayOrder: 4,
    },
    {
      title: "A Fatimid Carved Rock Crystal Pendant",
      description:
        "A remarkable Fatimid rock crystal pendant of ovoid form with a carved crescent and star motif on the obverse and calligraphic inscription on the reverse. Rock crystal was highly prized in the Fatimid court. 10th century.",
      itemNumber: "JWL-005",
      productType: "jewelry",
      categoryId: catJewelry._id,
      categoryName: "Jewelry",
      subcategoryId: sub("pendants-amulets")._id,
      subcategoryName: "Pendants & Amulets",
      images: [{ url: placeholder(24), isPrimary: true, displayOrder: 0 }],
      specifications: { material: "Rock crystal", origin: "Fatimid Egypt" },
      price: 45000,
      priceDisplay: "$45,000",
      isAvailable: true,
      ageRangeId: ar("10th-century")._id,
      ageRangeLabel: "10th Century",
      yearEstimate: { startYear: 900, endYear: 999 },
      slug: "fatimid-carved-rock-crystal-pendant",
      isFeatured: true,
      isHighlight: true,
      displayOrder: 5,
    },
    {
      title: "A Mughal White Jade Pendant",
      description:
        "A refined Mughal white jade pendant of teardrop form with gold wire inlay creating a delicate floral design set with tiny rubies and emeralds. Pierced at the top for suspension. 16th century.",
      itemNumber: "JWL-006",
      productType: "jewelry",
      categoryId: catJewelry._id,
      categoryName: "Jewelry",
      subcategoryId: sub("pendants-amulets")._id,
      subcategoryName: "Pendants & Amulets",
      images: [{ url: placeholder(25), isPrimary: true, displayOrder: 0 }],
      specifications: {
        material: "White jade, gold, rubies, emeralds",
        origin: "Mughal India",
      },
      price: 38500,
      priceDisplay: "$38,500",
      isAvailable: true,
      ageRangeId: ar("16th-century")._id,
      ageRangeLabel: "16th Century",
      yearEstimate: { startYear: 1500, endYear: 1599 },
      slug: "mughal-white-jade-pendant",
      isFeatured: false,
      isHighlight: true,
      displayOrder: 6,
    },

    // ── JEWELRY / Bangles & Bracelets ─────────────────────────────────────
    {
      title: "A Seljuk Gold Bracelet",
      description:
        "A substantial Seljuk gold bracelet with a hinged bangle construction, the exterior decorated with repoussé roundels alternating with geometric borders. A fine example of Seljuk goldsmithing at its most exuberant. 11th–12th century.",
      itemNumber: "JWL-007",
      productType: "jewelry",
      categoryId: catJewelry._id,
      categoryName: "Jewelry",
      subcategoryId: sub("bangles-bracelets")._id,
      subcategoryName: "Bangles & Bracelets",
      images: [{ url: placeholder(26), isPrimary: true, displayOrder: 0 }],
      specifications: {
        material: "Gold, repoussé",
        origin: "Seljuk Iran or Central Asia",
      },
      price: 56000,
      priceDisplay: "$56,000",
      isAvailable: true,
      ageRangeId: ar("11th-12th-century")._id,
      ageRangeLabel: "11th–12th Century",
      yearEstimate: { startYear: 1050, endYear: 1175 },
      slug: "seljuk-gold-bracelet",
      isFeatured: true,
      isHighlight: true,
      displayOrder: 7,
    },
    {
      title: "A Fine Seljuk Turquoise-Set Gold Bangle",
      description:
        "A beautifully worked Seljuk gold bangle of circular cross-section, set at regular intervals with bezel-set turquoise cabochons within granulated surrounds. The spaces between set with fine twisted wire filigree. 12th century.",
      itemNumber: "JWL-008",
      productType: "jewelry",
      categoryId: catJewelry._id,
      categoryName: "Jewelry",
      subcategoryId: sub("bangles-bracelets")._id,
      subcategoryName: "Bangles & Bracelets",
      images: [{ url: placeholder(27), isPrimary: true, displayOrder: 0 }],
      specifications: {
        material: "Gold, turquoise, filigree",
        origin: "Seljuk Iran",
      },
      price: 43000,
      priceDisplay: "$43,000",
      isAvailable: true,
      ageRangeId: ar("12th-century")._id,
      ageRangeLabel: "12th Century",
      yearEstimate: { startYear: 1100, endYear: 1199 },
      slug: "seljuk-turquoise-set-gold-bangle",
      isFeatured: false,
      isHighlight: true,
      displayOrder: 8,
    },

    // ── COINS / Umayyad ───────────────────────────────────────────────────
    {
      title: "Islamic, Umayyad Caliphate – Gold Dinar (8th Century)",
      description:
        "A well-preserved Umayyad gold dinar with clear epigraphic legends in angular Kufic on both obverse and reverse. The coin follows the purely calligraphic reformed coinage introduced by Abd al-Malik. Certified and encapsulated.",
      itemNumber: "COIN-001",
      productType: "coin",
      categoryId: catCoins._id,
      categoryName: "Coins",
      subcategoryId: sub("umayyad-coinage")._id,
      subcategoryName: "Umayyad Coinage",
      images: [{ url: placeholder(28), isPrimary: true, displayOrder: 0 }],
      specifications: {
        metal: "Gold",
        denomination: "Dinar",
        dynasty: "Umayyad Caliphate",
        weight: "4.25g",
        diameter: "20mm",
      },
      price: 8500,
      priceDisplay: "$8,500",
      isAvailable: true,
      ageRangeId: ar("8th-century")._id,
      ageRangeLabel: "8th Century",
      yearEstimate: { startYear: 700, endYear: 799 },
      slug: "umayyad-caliphate-gold-dinar-8th-century",
      isFeatured: false,
      isHighlight: false,
      displayOrder: 1,
    },
    {
      title: "Islamic, Umayyad Caliphate – Silver Dirham (7th–8th Century)",
      description:
        "A fine Umayyad silver dirham of the reformed type, with Kufic inscriptions proclaiming Islamic faith on both sides. Struck at a major mint of the eastern caliphate. Sharp strike with much original lustre.",
      itemNumber: "COIN-002",
      productType: "coin",
      categoryId: catCoins._id,
      categoryName: "Coins",
      subcategoryId: sub("umayyad-coinage")._id,
      subcategoryName: "Umayyad Coinage",
      images: [{ url: placeholder(29), isPrimary: true, displayOrder: 0 }],
      specifications: {
        metal: "Silver",
        denomination: "Dirham",
        dynasty: "Umayyad Caliphate",
        weight: "2.85g",
      },
      price: 3200,
      priceDisplay: "$3,200",
      isAvailable: true,
      ageRangeId: ar("7th-8th-century")._id,
      ageRangeLabel: "7th–8th Century",
      yearEstimate: { startYear: 661, endYear: 750 },
      slug: "umayyad-caliphate-silver-dirham-7th-8th-century",
      isFeatured: false,
      isHighlight: false,
      displayOrder: 2,
    },

    // ── COINS / Abbasid ───────────────────────────────────────────────────
    {
      title:
        "Islamic, Abbasid Caliphate – al-Mu'tadid Gold Dinar (9th–10th Century)",
      description:
        "A prestigious gold dinar struck during the reign of the Abbasid Caliph al-Mu'tadid, renowned for restoring Abbasid power. The coin bears the caliph's name alongside the standard Shahada in fine Kufic. Exceptional condition.",
      itemNumber: "COIN-003",
      productType: "coin",
      categoryId: catCoins._id,
      categoryName: "Coins",
      subcategoryId: sub("abbasid-coinage")._id,
      subcategoryName: "Abbasid Coinage",
      images: [{ url: placeholder(30), isPrimary: true, displayOrder: 0 }],
      specifications: {
        metal: "Gold",
        denomination: "Dinar",
        dynasty: "Abbasid Caliphate",
        caliph: "al-Mu'tadid",
        weight: "4.23g",
      },
      price: 12500,
      priceDisplay: "$12,500",
      isAvailable: true,
      ageRangeId: ar("9th-10th-century")._id,
      ageRangeLabel: "9th–10th Century",
      yearEstimate: { startYear: 892, endYear: 902 },
      slug: "abbasid-al-mutadid-gold-dinar",
      isFeatured: true,
      isHighlight: false,
      displayOrder: 3,
    },

    // ── COINS / Mughal ────────────────────────────────────────────────────
    {
      title:
        "India, Mughal Empire – Nur al-Din Muhammad Jahangir Gold Mohur (17th Century)",
      description:
        "A superb Mughal gold mohur of the Emperor Jahangir, struck with his regnal name and titles in naskh script surrounded by a floral border. Jahangir's coins are celebrated for their artistic refinement.",
      itemNumber: "COIN-004",
      productType: "coin",
      categoryId: catCoins._id,
      categoryName: "Coins",
      subcategoryId: sub("mughal-coinage")._id,
      subcategoryName: "Mughal Coinage",
      images: [{ url: placeholder(31), isPrimary: true, displayOrder: 0 }],
      specifications: {
        metal: "Gold",
        denomination: "Mohur",
        dynasty: "Mughal Empire",
        ruler: "Jahangir",
        weight: "10.95g",
      },
      price: 18000,
      priceDisplay: "$18,000",
      isAvailable: true,
      ageRangeId: ar("17th-century")._id,
      ageRangeLabel: "17th Century",
      yearEstimate: { startYear: 1605, endYear: 1627 },
      slug: "mughal-jahangir-gold-mohur",
      isFeatured: false,
      isHighlight: true,
      displayOrder: 4,
    },
    {
      title:
        "India, Mughal Empire – Shihab al-Din Muhammad Shah Jahan Silver Rupee (17th Century)",
      description:
        "A beautifully struck Mughal silver rupee of Shah Jahan, the emperor who built the Taj Mahal. The coin bears his name and titles in elegant naskh, struck at the Akbarabad (Agra) mint.",
      itemNumber: "COIN-005",
      productType: "coin",
      categoryId: catCoins._id,
      categoryName: "Coins",
      subcategoryId: sub("mughal-coinage")._id,
      subcategoryName: "Mughal Coinage",
      images: [{ url: placeholder(32), isPrimary: true, displayOrder: 0 }],
      specifications: {
        metal: "Silver",
        denomination: "Rupee",
        dynasty: "Mughal Empire",
        ruler: "Shah Jahan",
        mint: "Akbarabad (Agra)",
      },
      price: 4500,
      priceDisplay: "$4,500",
      isAvailable: true,
      ageRangeId: ar("17th-century")._id,
      ageRangeLabel: "17th Century",
      yearEstimate: { startYear: 1628, endYear: 1658 },
      slug: "mughal-shah-jahan-silver-rupee",
      isFeatured: false,
      isHighlight: false,
      displayOrder: 5,
    },
  ];

  const products = await Product.insertMany(productDocs);
  console.log(`📦  ${products.length} products seeded`);

  // ── 6. Page SEO ───────────────────────────────────────────────────────────
  const seoPages = await PageSEO.insertMany([
    {
      entityType: "page",
      pageSlug: "/",
      metaTitle:
        "Aatiq – Rare Islamic, Mughal & Persian Antiques, Jewelry & Coins",
      metaDescription:
        "Discover museum-quality Islamic antiques, Mughal jewelry, ancient coins and rare Persian artifacts at Aatiq. Centuries of history, curated for collectors worldwide.",
      metaKeywords: [
        "Islamic antiques",
        "Mughal jewelry",
        "ancient coins",
        "Persian artifacts",
        "rare antiques",
      ],
      ogTitle: "Aatiq – Rare Islamic & Mughal Antiques",
      ogDescription:
        "Museum-quality Islamic antiques, Mughal jewelry, ancient coins and Persian artifacts for the discerning collector.",
      ogType: "website",
      twitterCard: "summary_large_image",
      h1: "Aatiq Antiques",
      h2s: ["Our Collection", "Featured Pieces", "Contact Us"],
    },
    {
      entityType: "page",
      pageSlug: "/antiques",
      metaTitle: "Islamic & Mughal Antiques | Aatiq",
      metaDescription:
        "Browse our collection of rare Islamic and Mughal antiques including bronze metalwork, ceramics, glass, and arms from the 7th to 19th centuries.",
      metaKeywords: [
        "Islamic antiques",
        "Mughal antiques",
        "bronze metalwork",
        "Islamic ceramics",
      ],
      ogTitle: "Islamic & Mughal Antiques – Aatiq",
      ogType: "website",
      twitterCard: "summary_large_image",
      h1: "Antiques",
    },
    {
      entityType: "page",
      pageSlug: "/jewelry",
      metaTitle: "Ancient & Islamic Jewelry | Aatiq",
      metaDescription:
        "Explore exquisite Islamic and Mughal jewelry: jade pendants, gold rings, Seljuk bangles, and more. Each piece is authenticated and of museum quality.",
      metaKeywords: [
        "Islamic jewelry",
        "Mughal jewelry",
        "jade pendants",
        "Seljuk gold",
      ],
      ogTitle: "Ancient & Islamic Jewelry – Aatiq",
      ogType: "website",
      twitterCard: "summary_large_image",
      h1: "Jewelry",
    },
    {
      entityType: "page",
      pageSlug: "/coins",
      metaTitle: "Islamic & Mughal Coins | Aatiq",
      metaDescription:
        "Authenticated Umayyad, Abbasid and Mughal coins for collectors. Gold dinars, silver dirhams and Mughal mohurs with full provenance.",
      metaKeywords: [
        "Umayyad coins",
        "Abbasid coins",
        "Mughal coins",
        "Islamic numismatics",
      ],
      ogTitle: "Islamic & Mughal Coins – Aatiq",
      ogType: "website",
      twitterCard: "summary_large_image",
      h1: "Coins",
    },
    {
      entityType: "page",
      pageSlug: "/contact",
      metaTitle: "Contact Us | Aatiq Antiques",
      metaDescription:
        "Get in touch with Aatiq to enquire about specific pieces, consignment, or to arrange a private viewing.",
      metaKeywords: ["contact Aatiq", "antique enquiry"],
      ogTitle: "Contact Aatiq Antiques",
      ogType: "website",
      twitterCard: "summary",
      h1: "Contact Us",
    },
  ]);
  console.log("🔍  Page SEO records seeded");

  // ── 7. Page Content ────────────────────────────────────────────────────────
  await PageContent.insertMany([
    {
      pageSlug: "/about",
      pageTitle: "About Aatiq",
      content: `<h1>About Aatiq</h1>
<p>Aatiq is a specialist dealership dedicated to the study and sale of rare Islamic, Mughal, Persian, and Central Asian antiques, jewelry, and coins. With decades of experience in the field, our curators work tirelessly to source pieces of exceptional quality and provenance.</p>
<p>Every object in our collection is carefully researched, authenticated, and documented. We work with leading auction houses, private collections, and academic institutions to ensure the highest standards of scholarship and integrity.</p>
<p>Whether you are a seasoned collector, museum curator, or first-time buyer, we welcome your enquiries and are happy to share our knowledge of each piece.</p>`,
      seoId: seoPages[4]._id,
      isPublished: true,
    },
    {
      pageSlug: "/contact",
      pageTitle: "Contact Us",
      content: `<h1>Contact Us</h1>
<p>We welcome enquiries about any of the pieces in our collection, as well as potential consignments and private viewings.</p>
<p>Please use the form below or reach us directly by email or phone. We aim to respond to all enquiries within 24 hours.</p>`,
      seoId: seoPages[4]._id,
      isPublished: true,
    },
  ]);
  console.log("📄  Page content seeded");

  // ── 8. Homepage Content ────────────────────────────────────────────────────
  const featuredProductIds = products
    .filter((p: any) => p.isFeatured)
    .map((p: any) => p._id);

  await HomepageContent.create({
    heroSlideshow: [
      {
        image: "https://placehold.co/1600x700?text=Hero+1+Antiques",
        title: "Rare Islamic Antiques",
        subtitle: "Centuries of artistry, curated for today",
        displayOrder: 0,
      },
      {
        image: "https://placehold.co/1600x700?text=Hero+2+Jewelry",
        title: "Exquisite Mughal Jewelry",
        subtitle: "Gold, jade and precious stones from the imperial court",
        displayOrder: 1,
      },
      {
        image: "https://placehold.co/1600x700?text=Hero+3+Coins",
        title: "Authenticated Islamic Coins",
        subtitle: "Umayyad, Abbasid & Mughal numismatics",
        displayOrder: 2,
      },
    ],
    sections: [
      {
        title: "Our Collection",
        subtitle: "Three millennia of Islamic civilisation",
        description:
          "From pre-Islamic Sassanian metalwork to Ottoman silver, Aatiq presents objects of extraordinary historical and aesthetic significance.",
        sectionType: "featured_intro",
        displayOrder: 0,
        isVisible: true,
      },
      {
        title: "Why Collect with Aatiq",
        subtitle: "Expertise, authenticity, and trust",
        description:
          "Every piece we offer has been thoroughly researched and authenticated. We provide full provenance documentation and are happy to assist with import, export, and insurance valuations.",
        sectionType: "trust_block",
        displayOrder: 1,
        isVisible: true,
      },
    ],
    featuredProductIds,
    ctaButtons: [
      { text: "Browse All Antiques", url: "/antiques", style: "primary" },
      { text: "Contact Us", url: "/contact", style: "secondary" },
    ],
    seoId: seoPages[0]._id,
  });
  console.log("🏠  Homepage content seeded");

  // ── 9. Site Settings ───────────────────────────────────────────────────────
  await SiteSettings.create({
    businessName: "Aatiq",
    businessDescription:
      "Specialist dealers in rare Islamic, Mughal, Persian and Central Asian antiques, jewelry and coins.",
    email: "info@aatiq.com",
    phone: "+1 (800) 000-0001",
    alternatePhone: "+44 20 0000 0001",
    address: "123 Antiquities Row",
    city: "London",
    country: "United Kingdom",
    zipCode: "W1S 2AA",
    socialLinks: [
      { platform: "instagram", url: "https://instagram.com/aatiq_antiques" },
      { platform: "facebook", url: "https://facebook.com/aatiqantiques" },
    ],
    supportEmail: "support@aatiq.com",
    supportPhone: "+1 (800) 000-0002",
    supportHours: "Monday–Friday, 9am–6pm GMT",
    businessHours: [
      { day: "Monday", openTime: "09:00", closeTime: "18:00", isClosed: false },
      {
        day: "Tuesday",
        openTime: "09:00",
        closeTime: "18:00",
        isClosed: false,
      },
      {
        day: "Wednesday",
        openTime: "09:00",
        closeTime: "18:00",
        isClosed: false,
      },
      {
        day: "Thursday",
        openTime: "09:00",
        closeTime: "18:00",
        isClosed: false,
      },
      { day: "Friday", openTime: "09:00", closeTime: "18:00", isClosed: false },
      {
        day: "Saturday",
        openTime: "10:00",
        closeTime: "16:00",
        isClosed: false,
      },
      { day: "Sunday", openTime: "00:00", closeTime: "00:00", isClosed: true },
    ],
    logoUrl: "https://placehold.co/200x60?text=Aatiq",
    faviconUrl: "https://placehold.co/32x32?text=A",
  });
  console.log("⚙️   Site settings seeded");

  // ── 10. SEO Settings ───────────────────────────────────────────────────────
  await SEOSettings.create({
    siteTitle: "Aatiq – Rare Islamic & Mughal Antiques, Jewelry & Coins",
    siteDescription:
      "Museum-quality Islamic antiques, Mughal jewelry, ancient coins and Persian artifacts for the discerning collector.",
    siteKeywords: [
      "Islamic antiques",
      "Mughal jewelry",
      "ancient coins",
      "Persian artifacts",
      "rare antiques",
      "Aatiq",
    ],
    siteAuthor: "Aatiq",
    siteLanguage: "en",
    baseUrl: "https://www.aatiq.com",
    canonicalUrl: "https://www.aatiq.com",
    ogImage: "https://placehold.co/1200x630?text=Aatiq",
    ogTitle: "Aatiq – Rare Islamic & Mughal Antiques",
    ogDescription: "Discover museum-quality antiques at Aatiq.",
    twitterHandle: "@aatiq_antiques",
    enableSitemap: true,
    enableRobotsTxt: true,
    indexingEnabled: true,
  });
  console.log("🔎  SEO settings seeded");

  // ── 11. Redirects ──────────────────────────────────────────────────────────
  await Redirect.insertMany([
    { fromUrl: "/shop", toUrl: "/antiques", type: "301", isActive: true },
    { fromUrl: "/collection", toUrl: "/antiques", type: "301", isActive: true },
    { fromUrl: "/rings", toUrl: "/jewelry", type: "301", isActive: true },
  ]);
  console.log("↩️   Redirects seeded");

  // ── 12. Internal Links ─────────────────────────────────────────────────────
  await InternalLink.insertMany([
    {
      fromUrl: "/antiques",
      toUrl: "/jewelry",
      anchorText: "Browse Our Jewelry",
      rel: "follow",
      isActive: true,
    },
    {
      fromUrl: "/jewelry",
      toUrl: "/coins",
      anchorText: "Explore Our Coins",
      rel: "follow",
      isActive: true,
    },
    {
      fromUrl: "/coins",
      toUrl: "/antiques",
      anchorText: "View All Antiques",
      rel: "follow",
      isActive: true,
    },
  ]);
  console.log("🔗  Internal links seeded");

  // ── 13. Sample Enquiry ─────────────────────────────────────────────────────
  await Enquiry.create({
    firstName: "James",
    lastName: "Collector",
    email: "james.collector@example.com",
    phone: "+44 7700 900000",
    message:
      "I am very interested in the Mamluk candlestick. Could you please provide more details about its provenance and condition report?",
    productId: products.find((p) => p.itemNumber === "ANT-007")?._id,
    productTitle:
      "An Extremely Rare Mamluk Calligraphic Brass Silver Inlaid Candlestick",
    status: "new",
    isRead: false,
  });
  console.log("📬  Sample enquiry seeded");

  // ── 14. Sitemap placeholder ────────────────────────────────────────────────
  const urls = [
    "/",
    "/antiques",
    "/jewelry",
    "/coins",
    "/contact",
    ...products.map((p) => `/products/${p.slug}`),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>https://www.aatiq.com${u}</loc></url>`).join("\n")}
</urlset>`;

  await Sitemap.create({ xml, generatedAt: new Date(), urlCount: urls.length });
  console.log("🗺️   Sitemap seeded");

  // ── Done ──────────────────────────────────────────────────────────────────
  console.log("\n✅  Seed complete!");
  console.log(`   Admin login → admin@aatiq.com / Admin@123`);
  await mongoose.disconnect();
}

export default seed;

// seed().catch((err) => {
//   console.error("❌  Seed failed:", err);
//   process.exit(1);
// });
