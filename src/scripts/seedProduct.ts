import mongoose, { Types } from "mongoose";
import { Category } from "@/models/Category";
import { Subcategory } from "@/models/Subcategory";
import { AgeRange } from "@/models/AgeRange";
import { Product } from "@/models/Product";

const seedProducts = async () => {
  try {
    // Fetch categories by slug
    const antiquesCategory = await Category.findOne({ slug: "antiques" });
    const jewelryCategory = await Category.findOne({ slug: "jewelry" });
    const coinsCategory = await Category.findOne({ slug: "coins" });

    if (!antiquesCategory || !jewelryCategory || !coinsCategory) {
      throw new Error(
        "Categories not found. Please run seedGeneral.ts first to seed categories."
      );
    }

    // Fetch subcategories for antiques
    const metalworkSubcat = await Subcategory.findOne({
      slug: "metalwork",
      category: antiquesCategory._id,
    });
    const ceramicsPotterySubcat = await Subcategory.findOne({
      slug: "ceramics-pottery",
      category: antiquesCategory._id,
    });
    const glassSubcat = await Subcategory.findOne({
      slug: "glass",
      category: antiquesCategory._id,
    });
    const armsArmourSubcat = await Subcategory.findOne({
      slug: "arms-armour",
      category: antiquesCategory._id,
    });
    const stoneworkJadeSubcat = await Subcategory.findOne({
      slug: "stonework-jade",
      category: antiquesCategory._id,
    });

    // Fetch subcategories for jewelry
    const ringsSealsSubcat = await Subcategory.findOne({
      slug: "rings-seals",
      category: jewelryCategory._id,
    });
    const pendantsAmuletsSubcat = await Subcategory.findOne({
      slug: "pendants-amulets",
      category: jewelryCategory._id,
    });
    const banglesBraceletsSubcat = await Subcategory.findOne({
      slug: "bangles-bracelets",
      category: jewelryCategory._id,
    });

    // Fetch age ranges
    const ageRanges = await AgeRange.find({});
    const ageRangeMap: { [key: string]: mongoose.Types.ObjectId } = {};
    ageRanges.forEach((ar: any) => {
      ageRangeMap[ar.name] = ar._id;
    });

    // Helper function to get age range ID
    const getAgeRange = (name: string) => {
      return ageRangeMap[name] || ageRangeMap["Unspecified"];
    };

    // Helper function to generate slug
    const generateSlug = (title: string) => {
      return title
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-");
    };

    // 51 NEW PRODUCTS - NOT IN DATABASE
    const newProducts = [
      // ANTIQUES - METALWORK (ANT-020 to ANT-027)
      {
        itemNumber: "ANT-020",
        title: "A Silver-Inlaid High-Tin Bronze Footed Cup",
        description:
          "An exquisite bronze footed cup with silver inlay work, exemplifying the fine metalwork tradition of the Islamic world.",
        categoryId: antiquesCategory._id,
        categoryName: "Antiques",
        subcategoryId: new Types.ObjectId("69e81471f1b6a311d059101f"),
        subcategoryName: "Metalwork",
        productType: "antique",
        slug: generateSlug("A Silver-Inlaid High-Tin Bronze Footed Cup"),
        ageRangeId: getAgeRange("10th–12th Century"),
        ageRangeLabel: "10th–12th Century",
        priceDisplay: "On Request",
        yearEstimate: "10th–12th Century",
        specifications: {
          material: "Bronze with silver inlay",
          height: "8.5 cm",
          diameter: "10 cm",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/ANT-020.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: true,
        isHighlight: false,
      },
      {
        itemNumber: "ANT-021",
        title: "An Umayyad or Early Abbasid Bronze Ewer",
        description:
          "A bronze ewer from the early Islamic period, featuring a graceful spout and handle typical of Umayyad and early Abbasid craftsmanship.",
        categoryId: antiquesCategory._id,
        categoryName: "Antiques",
        subcategoryId: new Types.ObjectId("69e81471f1b6a311d059101f"),
        subcategoryName: "Metalwork",
        productType: "antique",
        slug: generateSlug("An Umayyad or Early Abbasid Bronze Ewer"),
        ageRangeId: getAgeRange("8th–9th Century"),
        ageRangeLabel: "8th–9th Century",
        priceDisplay: "On Request",
        yearEstimate: "8th–9th Century",
        specifications: {
          material: "Bronze",
          height: "22 cm",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/ANT-021.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: false,
        isHighlight: false,
      },
      {
        itemNumber: "ANT-022",
        title: "A Khorasan Silver Inlaid Bronze Jug (Kuze)",
        description:
          "A masterwork of Khorasan metalwork, this bronze jug features intricate silver inlay patterns characteristic of the region's artisanal tradition.",
        categoryId: antiquesCategory._id,
        categoryName: "Antiques",
        subcategoryId: new Types.ObjectId("69e81471f1b6a311d059101f"),
        subcategoryName: "Metalwork",
        productType: "antique",
        slug: generateSlug("A Khorasan Silver Inlaid Bronze Jug Kuze"),
        ageRangeId: getAgeRange("12th–13th Century"),
        ageRangeLabel: "12th–13th Century",
        priceDisplay: "On Request",
        yearEstimate: "12th–13th Century",
        specifications: {
          material: "Bronze with silver inlay",
          height: "28 cm",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/ANT-022.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: true,
        isHighlight: false,
      },
      {
        itemNumber: "ANT-023",
        title: "A Khorassan Pierced Bronze Lampstand",
        description:
          "A decorative bronze lampstand with intricate piercing, designed for holding oil lamps during the Seljuk period.",
        categoryId: antiquesCategory._id,
        categoryName: "Antiques",
        subcategoryId: new Types.ObjectId("69e81471f1b6a311d059101f"),
        subcategoryName: "Metalwork",
        productType: "antique",
        slug: generateSlug("A Khorassan Pierced Bronze Lampstand"),
        ageRangeId: getAgeRange("12th Century"),
        ageRangeLabel: "12th Century",
        priceDisplay: "On Request",
        yearEstimate: "12th Century",
        specifications: {
          material: "Bronze",
          height: "35 cm",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/ANT-023.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: false,
        isHighlight: false,
      },
      {
        itemNumber: "ANT-024",
        title: "Gilded & Engraved Ottoman Timurid-Style Silver Jug with Tughras",
        description:
          "An Ottoman jug with gilded silver and intricate tughra engravings, reflecting the sophistication of 18th century Ottoman metalwork.",
        categoryId: antiquesCategory._id,
        categoryName: "Antiques",
        subcategoryId: new Types.ObjectId("69e81471f1b6a311d059101f"),
        subcategoryName: "Metalwork",
        productType: "antique",
        slug: generateSlug("Gilded Engraved Ottoman Timurid-Style Silver Jug with Tughras"),
        ageRangeId: getAgeRange("18th Century"),
        ageRangeLabel: "18th Century",
        priceDisplay: "On Request",
        yearEstimate: "18th Century",
        specifications: {
          material: "Silver with gilding",
          height: "32 cm",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/ANT-024.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: true,
        isHighlight: false,
      },
      {
        itemNumber: "ANT-025",
        title: "An Ottoman Silver Ewer",
        description:
          "A classical Ottoman silver ewer with traditional proportions and refined detailing, exemplifying Ottoman court metalwork.",
        categoryId: antiquesCategory._id,
        categoryName: "Antiques",
        subcategoryId: new Types.ObjectId("69e81471f1b6a311d059101f"),
        subcategoryName: "Metalwork",
        productType: "antique",
        slug: generateSlug("An Ottoman Silver Ewer"),
        ageRangeId: getAgeRange("17th–18th Century"),
        ageRangeLabel: "17th–18th Century",
        priceDisplay: "On Request",
        yearEstimate: "17th–18th Century",
        specifications: {
          material: "Silver",
          height: "30 cm",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/ANT-025.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: false,
        isHighlight: false,
      },
      {
        itemNumber: "ANT-026",
        title: "Two Mughal Brass Ewers",
        description:
          "A pair of Mughal brass ewers, representing the dual traditions of Islamic metalwork and Indian brass craftsmanship.",
        categoryId: antiquesCategory._id,
        categoryName: "Antiques",
        subcategoryId: new Types.ObjectId("69e81471f1b6a311d059101f"),
        subcategoryName: "Metalwork",
        productType: "antique",
        slug: generateSlug("Two Mughal Brass Ewers"),
        ageRangeId: getAgeRange("17th Century"),
        ageRangeLabel: "17th Century",
        priceDisplay: "On Request",
        yearEstimate: "17th Century",
        specifications: {
          material: "Brass",
          height: "28 cm each",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/ANT-026.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: true,
        isHighlight: false,
      },
      {
        itemNumber: "ANT-027",
        title: "An Extremely Rare Mamluk Calligraphic Brass Silver Inlaid Candlestick",
        description:
          "A museum-quality Mamluk candlestick featuring intricate calligraphic silver inlay, a masterpiece of medieval Islamic metalwork.",
        categoryId: antiquesCategory._id,
        categoryName: "Antiques",
        subcategoryId: new Types.ObjectId("69e81471f1b6a311d059101f"),
        subcategoryName: "Metalwork",
        productType: "antique",
        slug: generateSlug("An Extremely Rare Mamluk Calligraphic Brass Silver Inlaid Candlestick"),
        ageRangeId: getAgeRange("13th–14th Century"),
        ageRangeLabel: "13th–14th Century",
        priceDisplay: "On Request",
        yearEstimate: "13th–14th Century",
        specifications: {
          material: "Brass with silver inlay",
          height: "42 cm",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/ANT-027.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: true,
        isHighlight: true,
      },

      // ANTIQUES - CERAMICS & POTTERY (ANT-028 to ANT-047)
      {
        itemNumber: "ANT-028",
        title: "Fritware Bowl with Moulded Decoration in Relief under a Turquoise Glaze",
        description:
          "A fine fritware bowl featuring moulded relief decoration beneath a vibrant turquoise glaze, typical of high-quality Islamic ceramics.",
        categoryId: antiquesCategory._id,
        categoryName: "Antiques",
        subcategoryId: new Types.ObjectId("69e81471f1b6a311d059101e"),
        subcategoryName: "Ceramics & Pottery",
        productType: "antique",
        slug: generateSlug("Fritware Bowl with Moulded Decoration in Relief under a Turquoise Glaze"),
        ageRangeId: getAgeRange("12th–13th Century"),
        ageRangeLabel: "12th–13th Century",
        priceDisplay: "On Request",
        yearEstimate: "12th–13th Century",
        specifications: {
          material: "Fritware",
          diameter: "18 cm",
          height: "8 cm",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/ANT-028.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: true,
        isHighlight: false,
      },
      {
        itemNumber: "ANT-029",
        title: "A Rare Umayyad or Early Abbasid Monochrome Moulded Pottery Jug",
        description:
          "An early Islamic pottery jug with moulded decoration, representing the transitional period between Umayyad and Abbasid ceramic traditions.",
        categoryId: antiquesCategory._id,
        categoryName: "Antiques",
        subcategoryId: new Types.ObjectId("69e81471f1b6a311d059101e"),
        subcategoryName: "Ceramics & Pottery",
        productType: "antique",
        slug: generateSlug("A Rare Umayyad or Early Abbasid Monochrome Moulded Pottery Jug"),
        ageRangeId: getAgeRange("8th–9th Century"),
        ageRangeLabel: "8th–9th Century",
        priceDisplay: "On Request",
        yearEstimate: "8th–9th Century",
        specifications: {
          material: "Pottery",
          height: "20 cm",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/ANT-029.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: false,
        isHighlight: false,
      },
      {
        itemNumber: "ANT-030",
        title: "An Umayyad Splashware Moulded Pottery Ewer",
        description:
          "A splashware ewer from the Umayyad period, featuring distinctive coloured splashes characteristic of early Islamic ceramic experimentation.",
        categoryId: antiquesCategory._id,
        categoryName: "Antiques",
        subcategoryId: new Types.ObjectId("69e81471f1b6a311d059101e"),
        subcategoryName: "Ceramics & Pottery",
        productType: "antique",
        slug: generateSlug("An Umayyad Splashware Moulded Pottery Ewer"),
        ageRangeId: getAgeRange("8th–9th Century"),
        ageRangeLabel: "8th–9th Century",
        priceDisplay: "On Request",
        yearEstimate: "8th–9th Century",
        specifications: {
          material: "Pottery with slip decoration",
          height: "24 cm",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/ANT-030.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: false,
        isHighlight: false,
      },
      {
        itemNumber: "ANT-031",
        title: "A Samanid Pottery Bowl",
        description:
          "A fine Samanid pottery bowl with elegant proportions and calligraphic decoration, exemplifying the refinement of 10th-century Islamic ceramics.",
        categoryId: antiquesCategory._id,
        categoryName: "Antiques",
        subcategoryId: new Types.ObjectId("69e81471f1b6a311d059101e"),
        subcategoryName: "Ceramics & Pottery",
        productType: "antique",
        slug: generateSlug("A Samanid Pottery Bowl"),
        ageRangeId: getAgeRange("10th Century"),
        ageRangeLabel: "10th Century",
        priceDisplay: "On Request",
        yearEstimate: "10th Century",
        specifications: {
          material: "Pottery",
          diameter: "20 cm",
          height: "9 cm",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/ANT-031.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: true,
        isHighlight: false,
      },
      {
        itemNumber: "ANT-032",
        title: "A Samarkand Pottery Dish",
        description:
          "A Samarkand ceramic dish with intricate design work, representing the height of Central Asian pottery craftsmanship.",
        categoryId: antiquesCategory._id,
        categoryName: "Antiques",
        subcategoryId: new Types.ObjectId("69e81471f1b6a311d059101e"),
        subcategoryName: "Ceramics & Pottery",
        productType: "antique",
        slug: generateSlug("A Samarkand Pottery Dish"),
        ageRangeId: getAgeRange("10th Century"),
        ageRangeLabel: "10th Century",
        priceDisplay: "On Request",
        yearEstimate: "10th Century",
        specifications: {
          material: "Pottery",
          diameter: "25 cm",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/ANT-032.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: false,
        isHighlight: false,
      },
      {
        itemNumber: "ANT-033",
        title: "A Samarkand Conical Bowl",
        description:
          "A conical bowl from Samarkand featuring characteristic slip-painted decoration and classical proportions.",
        categoryId: antiquesCategory._id,
        categoryName: "Antiques",
        subcategoryId: new Types.ObjectId("69e81471f1b6a311d059101e"),
        subcategoryName: "Ceramics & Pottery",
        productType: "antique",
        slug: generateSlug("A Samarkand Conical Bowl"),
        ageRangeId: getAgeRange("10th Century"),
        ageRangeLabel: "10th Century",
        priceDisplay: "On Request",
        yearEstimate: "10th Century",
        specifications: {
          material: "Pottery",
          diameter: "18 cm",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/ANT-033.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: false,
        isHighlight: false,
      },
      {
        itemNumber: "ANT-034",
        title: "A Green-Splashed Conical Pottery Bowl",
        description:
          "An early Islamic pottery bowl with characteristic green splashed decoration, showcasing the transition from Byzantine to Islamic ceramic traditions.",
        categoryId: antiquesCategory._id,
        categoryName: "Antiques",
        subcategoryId: new Types.ObjectId("69e81471f1b6a311d059101e"),
        subcategoryName: "Ceramics & Pottery",
        productType: "antique",
        slug: generateSlug("A Green-Splashed Conical Pottery Bowl"),
        ageRangeId: getAgeRange("9th Century"),
        ageRangeLabel: "9th Century",
        priceDisplay: "On Request",
        yearEstimate: "9th Century",
        specifications: {
          material: "Pottery with green slip",
          diameter: "17 cm",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/ANT-034.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: false,
        isHighlight: false,
      },
      {
        itemNumber: "ANT-035",
        title: "A Nishapur Pottery Bowl",
        description:
          "A fine Nishapur ceramic bowl with slip-painted calligraphic inscription, exemplifying 10th-century Persian pottery excellence.",
        categoryId: antiquesCategory._id,
        categoryName: "Antiques",
        subcategoryId: new Types.ObjectId("69e81471f1b6a311d059101e"),
        subcategoryName: "Ceramics & Pottery",
        productType: "antique",
        slug: generateSlug("A Nishapur Pottery Bowl"),
        ageRangeId: getAgeRange("10th Century"),
        ageRangeLabel: "10th Century",
        priceDisplay: "On Request",
        yearEstimate: "10th Century",
        specifications: {
          material: "Pottery",
          diameter: "22 cm",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/ANT-035.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: true,
        isHighlight: false,
      },
      {
        itemNumber: "ANT-036",
        title: "A Samanid Slip-Painted Pottery Cup",
        description:
          "A delicate Samanid pottery cup with slip-painted decoration, representing the refined taste of the Samanid court.",
        categoryId: antiquesCategory._id,
        categoryName: "Antiques",
        subcategoryId: new Types.ObjectId("69e81471f1b6a311d059101e"),
        subcategoryName: "Ceramics & Pottery",
        productType: "antique",
        slug: generateSlug("A Samanid Slip-Painted Pottery Cup"),
        ageRangeId: getAgeRange("10th Century"),
        ageRangeLabel: "10th Century",
        priceDisplay: "On Request",
        yearEstimate: "10th Century",
        specifications: {
          material: "Pottery",
          height: "7 cm",
          diameter: "12 cm",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/ANT-036.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: false,
        isHighlight: false,
      },
      {
        itemNumber: "ANT-037",
        title: "A Kashan Turquoise Pottery Openwork Vase",
        description:
          "A stunning Kashan vase with turquoise glaze and delicate openwork, representing the height of medieval Persian ceramic artistry.",
        categoryId: antiquesCategory._id,
        categoryName: "Antiques",
        subcategoryId: new Types.ObjectId("69e81471f1b6a311d059101e"),
        subcategoryName: "Ceramics & Pottery",
        productType: "antique",
        slug: generateSlug("A Kashan Turquoise Pottery Openwork Vase"),
        ageRangeId: getAgeRange("12th–13th Century"),
        ageRangeLabel: "12th–13th Century",
        priceDisplay: "On Request",
        yearEstimate: "12th–13th Century",
        specifications: {
          material: "Fritware with turquoise glaze",
          height: "28 cm",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/ANT-037.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: true,
        isHighlight: true,
      },
      {
        itemNumber: "ANT-038",
        title: "An Abbasid Tin Glazed Pottery Dish",
        description:
          "An Abbasid ceramic dish with tin glaze, representing the refinement of 9th-century Islamic pottery production.",
        categoryId: antiquesCategory._id,
        categoryName: "Antiques",
        subcategoryId: new Types.ObjectId("69e81471f1b6a311d059101e"),
        subcategoryName: "Ceramics & Pottery",
        productType: "antique",
        slug: generateSlug("An Abbasid Tin Glazed Pottery Dish"),
        ageRangeId: getAgeRange("9th Century"),
        ageRangeLabel: "9th Century",
        priceDisplay: "On Request",
        yearEstimate: "9th Century",
        specifications: {
          material: "Pottery with tin glaze",
          diameter: "24 cm",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/ANT-038.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: false,
        isHighlight: false,
      },
      {
        itemNumber: "ANT-039",
        title: "A Samanid Conical Pottery Bowl",
        description:
          "A characteristic Samanid conical bowl with slip-painted decoration, showcasing 10th-century ceramic refinement.",
        categoryId: antiquesCategory._id,
        categoryName: "Antiques",
        subcategoryId: new Types.ObjectId("69e81471f1b6a311d059101e"),
        subcategoryName: "Ceramics & Pottery",
        productType: "antique",
        slug: generateSlug("A Samanid Conical Pottery Bowl"),
        ageRangeId: getAgeRange("10th Century"),
        ageRangeLabel: "10th Century",
        priceDisplay: "On Request",
        yearEstimate: "10th Century",
        specifications: {
          material: "Pottery",
          diameter: "19 cm",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/ANT-039.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: false,
        isHighlight: false,
      },
      {
        itemNumber: "ANT-040",
        title: "A Composite Samanid Conical Bowl",
        description:
          "A Samanid bowl reconstructed from fragments, displaying the characteristic style and decoration of 10th-century Persian ceramics.",
        categoryId: antiquesCategory._id,
        categoryName: "Antiques",
        subcategoryId: new Types.ObjectId("69e81471f1b6a311d059101e"),
        subcategoryName: "Ceramics & Pottery",
        productType: "antique",
        slug: generateSlug("A Composite Samanid Conical Bowl"),
        ageRangeId: getAgeRange("10th Century"),
        ageRangeLabel: "10th Century",
        priceDisplay: "On Request",
        yearEstimate: "10th Century",
        specifications: {
          material: "Pottery (reconstructed)",
          diameter: "20 cm",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/ANT-040.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: false,
        isHighlight: false,
      },
      {
        itemNumber: "ANT-041",
        title: "An Abbasid Polychrome Lustre Pottery Bowl",
        description:
          "A spectacular Abbasid lustre bowl featuring polychrome decoration, exemplifying the luxury ceramics of the 9th-century Islamic world.",
        categoryId: antiquesCategory._id,
        categoryName: "Antiques",
        subcategoryId: new Types.ObjectId("69e81471f1b6a311d059101e"),
        subcategoryName: "Ceramics & Pottery",
        productType: "antique",
        slug: generateSlug("An Abbasid Polychrome Lustre Pottery Bowl"),
        ageRangeId: getAgeRange("9th Century"),
        ageRangeLabel: "9th Century",
        priceDisplay: "On Request",
        yearEstimate: "9th Century",
        specifications: {
          material: "Pottery with lustre decoration",
          diameter: "23 cm",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/ANT-041.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: true,
        isHighlight: true,
      },
      {
        itemNumber: "ANT-042",
        title: "A Turquoise-Blue Glazed Pottery Jug",
        description:
          "A Seljuk pottery jug with striking turquoise-blue glaze, demonstrating the mastery of colour in medieval Islamic ceramics.",
        categoryId: antiquesCategory._id,
        categoryName: "Antiques",
        subcategoryId: new Types.ObjectId("69e81471f1b6a311d059101e"),
        subcategoryName: "Ceramics & Pottery",
        productType: "antique",
        slug: generateSlug("A Turquoise-Blue Glazed Pottery Jug"),
        ageRangeId: getAgeRange("12th Century"),
        ageRangeLabel: "12th Century",
        priceDisplay: "On Request",
        yearEstimate: "12th Century",
        specifications: {
          material: "Pottery with turquoise glaze",
          height: "26 cm",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/ANT-042.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: true,
        isHighlight: false,
      },
      {
        itemNumber: "ANT-043",
        title: "A Bamiyan Turquoise Glazed Pottery Bowl",
        description:
          "A rare Bamiyan ceramic bowl with turquoise glaze, representing the ceramic traditions of ancient Bamiyan workshops.",
        categoryId: antiquesCategory._id,
        categoryName: "Antiques",
        subcategoryId: new Types.ObjectId("69e81471f1b6a311d059101e"),
        subcategoryName: "Ceramics & Pottery",
        productType: "antique",
        slug: generateSlug("A Bamiyan Turquoise Glazed Pottery Bowl"),
        ageRangeId: getAgeRange("12th–13th Century"),
        ageRangeLabel: "12th–13th Century",
        priceDisplay: "On Request",
        yearEstimate: "12th–13th Century",
        specifications: {
          material: "Pottery with turquoise glaze",
          diameter: "21 cm",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/ANT-043.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: false,
        isHighlight: false,
      },
      {
        itemNumber: "ANT-044",
        title: "A Mughal White and Green Jade Spoon",
        description:
          "An elegant Mughal jade spoon carved from white jade with green accents, exemplifying the refined taste of the Mughal court.",
        categoryId: antiquesCategory._id,
        categoryName: "Antiques",
        subcategoryId: new Types.ObjectId("69e81471f1b6a311d0591022"),
        subcategoryName: "Stonework & Jade",
        productType: "antique",
        slug: generateSlug("A Mughal White and Green Jade Spoon"),
        ageRangeId: getAgeRange("18th–19th Century"),
        ageRangeLabel: "18th–19th Century",
        priceDisplay: "On Request",
        yearEstimate: "18th–19th Century",
        specifications: {
          material: "Jade (white and green)",
          length: "15 cm",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/ANT-044.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: true,
        isHighlight: false,
      },
      {
        itemNumber: "ANT-045",
        title: "A Finely Carved Jade Spoon",
        description:
          "A masterwork of jade carving, this spoon demonstrates the exceptional skill of Islamic jade artisans.",
        categoryId: antiquesCategory._id,
        categoryName: "Antiques",
        subcategoryId: new Types.ObjectId("69e81471f1b6a311d0591022"),
        subcategoryName: "Stonework & Jade",
        productType: "antique",
        slug: generateSlug("A Finely Carved Jade Spoon"),
        ageRangeId: getAgeRange("18th Century"),
        ageRangeLabel: "18th Century",
        priceDisplay: "On Request",
        yearEstimate: "18th Century",
        specifications: {
          material: "Jade",
          length: "16 cm",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/ANT-045.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: false,
        isHighlight: false,
      },
      {
        itemNumber: "ANT-046",
        title: "A Highly Important Sapphire Seal with Kufic Inscription (Harith Ibn Shakir)",
        description:
          "A museum-quality sapphire seal bearing the name Harith Ibn Shakir in Kufic script, an exceptional example of early Islamic glyptic art.",
        categoryId: antiquesCategory._id,
        categoryName: "Antiques",
        subcategoryId: new Types.ObjectId("69e81471f1b6a311d0591022"),
        subcategoryName: "Stonework & Jade",
        productType: "antique",
        slug: generateSlug("A Highly Important Sapphire Seal with Kufic Inscription Harith Ibn Shakir"),
        ageRangeId: getAgeRange("6th–7th Century"),
        ageRangeLabel: "6th–7th Century",
        priceDisplay: "On Request",
        yearEstimate: "6th–7th Century",
        specifications: {
          material: "Sapphire",
          height: "2.5 cm",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/ANT-046.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: true,
        isHighlight: true,
      },

      // ANTIQUES - GLASS (ANT-047 to ANT-053)
      {
        itemNumber: "ANT-047",
        title: "A Facet-Cut Light Green Glass Bottle",
        description:
          "An Islamic glass bottle with facet-cut decoration, showcasing the sophisticated glassmaking techniques of the medieval Islamic world.",
        categoryId: antiquesCategory._id,
        categoryName: "Antiques",
        subcategoryId: new Types.ObjectId("69e81471f1b6a311d0591020"),
        subcategoryName: "Glass",
        productType: "antique",
        slug: generateSlug("A Facet-Cut Light Green Glass Bottle"),
        ageRangeId: getAgeRange("9th–10th Century"),
        ageRangeLabel: "9th–10th Century",
        priceDisplay: "On Request",
        yearEstimate: "9th–10th Century",
        specifications: {
          material: "Glass",
          height: "12 cm",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/ANT-047.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: false,
        isHighlight: false,
      },
      {
        itemNumber: "ANT-048",
        title: "A Moulded Glass Inkwell with Inscription",
        description:
          "A functional yet decorative glass inkwell with moulded decoration and calligraphic inscription, blending utility with artistry.",
        categoryId: antiquesCategory._id,
        categoryName: "Antiques",
        subcategoryId: new Types.ObjectId("69e81471f1b6a311d0591020"),
        subcategoryName: "Glass",
        productType: "antique",
        slug: generateSlug("A Moulded Glass Inkwell with Inscription"),
        ageRangeId: getAgeRange("9th–10th Century"),
        ageRangeLabel: "9th–10th Century",
        priceDisplay: "On Request",
        yearEstimate: "9th–10th Century",
        specifications: {
          material: "Glass",
          height: "8 cm",
          diameter: "6 cm",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/ANT-048.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: true,
        isHighlight: false,
      },
      {
        itemNumber: "ANT-049",
        title: "A Tall-Necked Blue Glass Bottle",
        description:
          "A striking Islamic glass bottle with tall neck and brilliant blue colour, exemplifying medieval glass-blowing expertise.",
        categoryId: antiquesCategory._id,
        categoryName: "Antiques",
        subcategoryId: new Types.ObjectId("69e81471f1b6a311d0591020"),
        subcategoryName: "Glass",
        productType: "antique",
        slug: generateSlug("A Tall-Necked Blue Glass Bottle"),
        ageRangeId: getAgeRange("11th–12th Century"),
        ageRangeLabel: "11th–12th Century",
        priceDisplay: "On Request",
        yearEstimate: "11th–12th Century",
        specifications: {
          material: "Blue glass",
          height: "18 cm",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/ANT-049.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: true,
        isHighlight: false,
      },
      {
        itemNumber: "ANT-050",
        title: "An Intact Mould-Blown Blue Glass Bowl",
        description:
          "A perfectly preserved mould-blown glass bowl in deep blue, demonstrating the advanced techniques of Islamic glassmakers.",
        categoryId: antiquesCategory._id,
        categoryName: "Antiques",
        subcategoryId: new Types.ObjectId("69e81471f1b6a311d0591020"),
        subcategoryName: "Glass",
        productType: "antique",
        slug: generateSlug("An Intact Mould-Blown Blue Glass Bowl"),
        ageRangeId: getAgeRange("10th–11th Century"),
        ageRangeLabel: "10th–11th Century",
        priceDisplay: "On Request",
        yearEstimate: "10th–11th Century",
        specifications: {
          material: "Blue glass",
          diameter: "15 cm",
          height: "8 cm",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/ANT-050.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: false,
        isHighlight: false,
      },
      {
        itemNumber: "ANT-051",
        title: "A Greek Core-Formed Glass Oinochoe",
        description:
          "An ancient Greek glass pouring vessel, representing the ancestor of Islamic glass traditions and early Mediterranean glasswork.",
        categoryId: antiquesCategory._id,
        categoryName: "Antiques",
        subcategoryId: new Types.ObjectId("69e81471f1b6a311d0591020"),
        subcategoryName: "Glass",
        productType: "antique",
        slug: generateSlug("A Greek Core-Formed Glass Oinochoe"),
        ageRangeId: getAgeRange("6th–4th Century BC"),
        ageRangeLabel: "6th–4th Century BC",
        priceDisplay: "On Request",
        yearEstimate: "6th–4th Century BC",
        specifications: {
          material: "Core-formed glass",
          height: "9 cm",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/ANT-051.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: true,
        isHighlight: false,
      },
      {
        itemNumber: "ANT-052",
        title: "Glass Two-Handled Bottle (Amphora)",
        description:
          "A Roman glass amphora with two handles, showcasing the evolution of glass forms in the ancient Mediterranean.",
        categoryId: antiquesCategory._id,
        categoryName: "Antiques",
        subcategoryId: new Types.ObjectId("69e81471f1b6a311d0591020"),
        subcategoryName: "Glass",
        productType: "antique",
        slug: generateSlug("Glass Two-Handled Bottle Amphora"),
        ageRangeId: getAgeRange("1st Century"),
        ageRangeLabel: "1st Century",
        priceDisplay: "On Request",
        yearEstimate: "1st Century",
        specifications: {
          material: "Glass",
          height: "16 cm",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/ANT-052.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: false,
        isHighlight: false,
      },
      {
        itemNumber: "ANT-053",
        title: "A Roman Colour-Band Blue Glass Bottle",
        description:
          "A Roman glass bottle with distinctive colour-band decoration, representing advanced glassmaking of the 1st century.",
        categoryId: antiquesCategory._id,
        categoryName: "Antiques",
        subcategoryId: new Types.ObjectId("69e81471f1b6a311d0591020"),
        subcategoryName: "Glass",
        productType: "antique",
        slug: generateSlug("A Roman Colour-Band Blue Glass Bottle"),
        ageRangeId: getAgeRange("1st Century"),
        ageRangeLabel: "1st Century",
        priceDisplay: "On Request",
        yearEstimate: "1st Century",
        specifications: {
          material: "Blue glass with bands",
          height: "13 cm",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/ANT-053.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: false,
        isHighlight: false,
      },

      // ANTIQUES - ARMS & ARMOUR (ANT-054 to ANT-059)
      {
        itemNumber: "ANT-054",
        title: "A Repoussé Silver-Gilt Mounted Short Sword (Yataghan)",
        description:
          "An Ottoman yataghan with repoussé silver-gilt mounts, combining functionality with artistic refinement.",
        categoryId: antiquesCategory._id,
        categoryName: "Antiques",
        subcategoryId: new Types.ObjectId("69e81471f1b6a311d0591021"),
        subcategoryName: "Arms & Armour",
        productType: "antique",
        slug: generateSlug("A Repoussé Silver-Gilt Mounted Short Sword Yataghan"),
        ageRangeId: getAgeRange("17th–18th Century"),
        ageRangeLabel: "17th–18th Century",
        priceDisplay: "On Request",
        yearEstimate: "17th–18th Century",
        specifications: {
          material: "Steel with silver-gilt mounts",
          length: "58 cm",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/ANT-054.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: true,
        isHighlight: false,
      },
      {
        itemNumber: "ANT-055",
        title: "A Curved Steel Dagger (Chilanum)",
        description:
          "An 18th-century Persian dagger with characteristic curved blade, exemplifying the elegant proportions of Islamic weaponry.",
        categoryId: antiquesCategory._id,
        categoryName: "Antiques",
        subcategoryId: new Types.ObjectId("69e81471f1b6a311d0591021"),
        subcategoryName: "Arms & Armour",
        productType: "antique",
        slug: generateSlug("A Curved Steel Dagger Chilanum"),
        ageRangeId: getAgeRange("18th Century"),
        ageRangeLabel: "18th Century",
        priceDisplay: "On Request",
        yearEstimate: "18th Century",
        specifications: {
          material: "Steel",
          length: "35 cm",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/ANT-055.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: false,
        isHighlight: false,
      },
      {
        itemNumber: "ANT-056",
        title: "A Bone-Hilted Dagger (Kard)",
        description:
          "A Persian kard with refined bone hilt, representing the elegance of Islamic personal weaponry.",
        categoryId: antiquesCategory._id,
        categoryName: "Antiques",
        subcategoryId: new Types.ObjectId("69e81471f1b6a311d0591021"),
        subcategoryName: "Arms & Armour",
        productType: "antique",
        slug: generateSlug("A Bone-Hilted Dagger Kard"),
        ageRangeId: getAgeRange("17th–18th Century"),
        ageRangeLabel: "17th–18th Century",
        priceDisplay: "On Request",
        yearEstimate: "17th–18th Century",
        specifications: {
          material: "Steel with bone hilt",
          length: "32 cm",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/ANT-056.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: false,
        isHighlight: false,
      },
      {
        itemNumber: "ANT-057",
        title: "A Damascened Steel Sword",
        description:
          "An 18th-century sword featuring damascene decoration, demonstrating the integration of precious metals into steel weaponry.",
        categoryId: antiquesCategory._id,
        categoryName: "Antiques",
        subcategoryId: new Types.ObjectId("69e81471f1b6a311d0591021"),
        subcategoryName: "Arms & Armour",
        productType: "antique",
        slug: generateSlug("A Damascened Steel Sword"),
        ageRangeId: getAgeRange("18th Century"),
        ageRangeLabel: "18th Century",
        priceDisplay: "On Request",
        yearEstimate: "18th Century",
        specifications: {
          material: "Damascus steel with gold inlay",
          length: "95 cm",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/ANT-057.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: true,
        isHighlight: false,
      },
      {
        itemNumber: "ANT-058",
        title: "Two Mughal Tulwars",
        description:
          "A pair of Mughal swords showcasing the martial traditions and aesthetic refinement of the Mughal court.",
        categoryId: antiquesCategory._id,
        categoryName: "Antiques",
        subcategoryId: new Types.ObjectId("69e81471f1b6a311d0591021"),
        subcategoryName: "Arms & Armour",
        productType: "antique",
        slug: generateSlug("Two Mughal Tulwars"),
        ageRangeId: getAgeRange("19th Century"),
        ageRangeLabel: "19th Century",
        priceDisplay: "On Request",
        yearEstimate: "19th Century",
        specifications: {
          material: "Steel with embossed hilts",
          length: "92 cm each",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/ANT-058.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: true,
        isHighlight: false,
      },
      {
        itemNumber: "ANT-059",
        title: "An Umayyad Monochrome Moulded Pottery Ewer",
        description:
          "An early Islamic pottery ewer with moulded decoration, bridging Sassanian and Islamic ceramic traditions.",
        categoryId: antiquesCategory._id,
        categoryName: "Antiques",
        subcategoryId: new Types.ObjectId("69e81471f1b6a311d059101e"),
        subcategoryName: "Ceramics & Pottery",
        productType: "antique",
        slug: generateSlug("An Umayyad Monochrome Moulded Pottery Ewer"),
        ageRangeId: getAgeRange("8th–9th Century"),
        ageRangeLabel: "8th–9th Century",
        priceDisplay: "On Request",
        yearEstimate: "8th–9th Century",
        specifications: {
          material: "Pottery",
          height: "25 cm",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/ANT-059.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: false,
        isHighlight: false,
      },

      // JEWELRY - PENDANTS & AMULETS (JWL-017 to JWL-021)
      {
        itemNumber: "JWL-017",
        title: "A Fatimid Carved Rock Crystal Pendant",
        description:
          "A rare Fatimid pendant carved from rock crystal, demonstrating the exceptional lapidary skills of medieval Islamic craftsmen.",
        categoryId: jewelryCategory._id,
        categoryName: "Jewelry",
        subcategoryId:new Types.ObjectId("69e81471f1b6a311d0591024"),
        subcategoryName: "Pendants & Amulets",
        productType: "jewelry",
        slug: generateSlug("A Fatimid Carved Rock Crystal Pendant"),
        ageRangeId: getAgeRange("10th Century"),
        ageRangeLabel: "10th Century",
        priceDisplay: "On Request",
        yearEstimate: "10th Century",
        specifications: {
          material: "Rock crystal",
          height: "4 cm",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/JWL-017.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: true,
        isHighlight: true,
      },
      {
        itemNumber: "JWL-018",
        title: "A Persian Carved Jade Pendant with Calligraphy",
        description:
          "An exquisite jade pendant bearing Persian calligraphy, merging the arts of lapidary work and calligraphic composition.",
        categoryId: jewelryCategory._id,
        categoryName: "Jewelry",
        subcategoryId:new Types.ObjectId("69e81471f1b6a311d0591024"),
        subcategoryName: "Pendants & Amulets",
        productType: "jewelry",
        slug: generateSlug("A Persian Carved Jade Pendant with Calligraphy"),
        ageRangeId: getAgeRange("13th Century"),
        ageRangeLabel: "13th Century",
        priceDisplay: "On Request",
        yearEstimate: "13th Century",
        specifications: {
          material: "Jade",
          height: "5 cm",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/JWL-018.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: true,
        isHighlight: false,
      },
      {
        itemNumber: "JWL-019",
        title: "A Mother-of-Pearl Powder Horns",
        description:
          "An ornamental powder horn inlaid with mother-of-pearl, representing the blend of utility and decoration in Islamic decorative arts.",
        categoryId: jewelryCategory._id,
        categoryName: "Jewelry",
        subcategoryId:new Types.ObjectId("69e81471f1b6a311d0591024"),
        subcategoryName: "Pendants & Amulets",
        productType: "jewelry",
        slug: generateSlug("A Mother-of-Pearl Powder Horns"),
        ageRangeId: getAgeRange("17th–18th Century"),
        ageRangeLabel: "17th–18th Century",
        priceDisplay: "On Request",
        yearEstimate: "17th–18th Century",
        specifications: {
          material: "Mother-of-pearl inlay",
          length: "12 cm",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/JWL-019.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: false,
        isHighlight: false,
      },
      {
        itemNumber: "JWL-020",
        title: "A Rare Large Timurid/Early Safavid Jade Pendant",
        description:
          "A magnificent jade pendant from the Timurid or early Safavid period, showcasing exceptional carving and refinement.",
        categoryId: jewelryCategory._id,
        categoryName: "Jewelry",
        subcategoryId:new Types.ObjectId("69e81471f1b6a311d0591024"),
        subcategoryName: "Pendants & Amulets",
        productType: "jewelry",
        slug: generateSlug("A Rare Large Timurid Early Safavid Jade Pendant"),
        ageRangeId: getAgeRange("15th–16th Century"),
        ageRangeLabel: "15th–16th Century",
        priceDisplay: "On Request",
        yearEstimate: "15th–16th Century",
        specifications: {
          material: "Jade",
          height: "7 cm",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/JWL-020.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: true,
        isHighlight: true,
      },
      {
        itemNumber: "JWL-021",
        title: "A Timurid Carved Jade Pendant",
        description:
          "A finely carved Timurid jade pendant, exemplifying the elegant taste of the Timurid court.",
        categoryId: jewelryCategory._id,
        categoryName: "Jewelry",
        subcategoryId:new Types.ObjectId("69e81471f1b6a311d0591024"),
        subcategoryName: "Pendants & Amulets",
        productType: "jewelry",
        slug: generateSlug("A Timurid Carved Jade Pendant"),
        ageRangeId: getAgeRange("15th Century"),
        ageRangeLabel: "15th Century",
        priceDisplay: "On Request",
        yearEstimate: "15th Century",
        specifications: {
          material: "Jade",
          height: "6 cm",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/JWL-021.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: false,
        isHighlight: false,
      },

      // JEWELRY - RINGS & SEALS (JWL-022 to JWL-025)
      {
        itemNumber: "JWL-022",
        title: "Five Sassanian Garnet Ring Stones",
        description:
          "A collection of five exceptional Sassanian garnet ring stones, showcasing pre-Islamic lapidary artistry.",
        categoryId: jewelryCategory._id,
        categoryName: "Jewelry",
        subcategoryId: new Types.ObjectId("69e81471f1b6a311d0591023"),
        subcategoryName: "Rings & Seals",
        productType: "jewelry",
        slug: generateSlug("Five Sassanian Garnet Ring Stones"),
        ageRangeId: getAgeRange("4th–5th Century"),
        ageRangeLabel: "4th–5th Century",
        priceDisplay: "On Request",
        yearEstimate: "4th–5th Century",
        specifications: {
          material: "Garnet",
          height: "1.5 cm average",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/JWL-022.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: false,
        isHighlight: false,
      },
      {
        itemNumber: "JWL-023",
        title: "A Collection of Roman and Sassanian Ring Stones",
        description:
          "An assembled collection of Roman and Sassanian ring stones, representing two major lapidary traditions.",
        categoryId: jewelryCategory._id,
        categoryName: "Jewelry",
        subcategoryId: new Types.ObjectId("69e81471f1b6a311d0591023"),
        subcategoryName: "Rings & Seals",
        productType: "jewelry",
        slug: generateSlug("A Collection of Roman and Sassanian Ring Stones"),
        ageRangeId: getAgeRange("5th Century"),
        ageRangeLabel: "5th Century",
        priceDisplay: "On Request",
        yearEstimate: "5th Century",
        specifications: {
          material: "Semi-precious stones",
          quantity: "Multiple pieces",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/JWL-023.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: false,
        isHighlight: false,
      },
      {
        itemNumber: "JWL-024",
        title: "A Seljuk Gold Ring Mounted with Spinel",
        description:
          "A Seljuk gold ring with a mounted spinel stone, combining metalwork and gemstone expertise.",
        categoryId: jewelryCategory._id,
        categoryName: "Jewelry",
        subcategoryId: new Types.ObjectId("69e81471f1b6a311d0591023"),
        subcategoryName: "Rings & Seals",
        productType: "jewelry",
        slug: generateSlug("A Seljuk Gold Ring Mounted with Spinel"),
        ageRangeId: getAgeRange("11th–12th Century"),
        ageRangeLabel: "11th–12th Century",
        priceDisplay: "On Request",
        yearEstimate: "11th–12th Century",
        specifications: {
          material: "Gold with spinel",
          size: "Ring size 8-9",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/JWL-024.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: true,
        isHighlight: false,
      },
      {
        itemNumber: "JWL-025",
        title: "A Mughal White Jade Pendant",
        description:
          "A refined Mughal jade pendant carved from white jade, representing the aesthetic refinement of the Mughal court.",
        categoryId: jewelryCategory._id,
        categoryName: "Jewelry",
        subcategoryId:new Types.ObjectId("69e81471f1b6a311d0591024"),
        subcategoryName: "Pendants & Amulets",
        productType: "jewelry",
        slug: generateSlug("A Mughal White Jade Pendant"),
        ageRangeId: getAgeRange("16th Century"),
        ageRangeLabel: "16th Century",
        priceDisplay: "On Request",
        yearEstimate: "16th Century",
        specifications: {
          material: "White jade",
          height: "4.5 cm",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/JWL-025.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: true,
        isHighlight: false,
      },

      // JEWELRY - BANGLES & BRACELETS (JWL-026)
      {
        itemNumber: "JWL-026",
        title: "An Extremely Rare Bukhara Enamel Silver & Gilt Nielloed Belt (Kamarband/Honor Belt)",
        description:
          "A museum-quality Bukhara belt with enamel work, gilding, and niello decoration, representing the pinnacle of Central Asian metalwork.",
        categoryId: jewelryCategory._id,
        categoryName: "Jewelry",
        subcategoryId: new Types.ObjectId("69e81471f1b6a311d0591025"),
        subcategoryName: "Bangles & Bracelets",
        productType: "jewelry",
        slug: generateSlug("An Extremely Rare Bukhara Enamel Silver Gilt Nielloed Belt Kamarband Honor Belt"),
        ageRangeId: getAgeRange("19th Century"),
        ageRangeLabel: "19th Century",
        priceDisplay: "On Request",
        yearEstimate: "19th Century",
        specifications: {
          material: "Silver with enamel, gilt, and niello",
          length: "90 cm",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/JWL-026.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: true,
        isHighlight: true,
      },

      // COINS (COIN-010)
      {
        itemNumber: "COIN-010",
        title: "P 2",
        description:
          "Islamic coinage specimen, a rare addition to numismatic collections.",
        categoryId: coinsCategory._id,
        categoryName: "Coins",
        subcategoryId: undefined,
        subcategoryName: undefined,
        productType: "coin",
        slug: generateSlug("P 2"),
        ageRangeId: getAgeRange("Islamic Period"),
        ageRangeLabel: "Islamic Period",
        priceDisplay: "On Request",
        yearEstimate: "Islamic Period",
        specifications: {
          material: "Metal",
          type: "Coin",
        },
        images: [
          {
            url: "https://res.cloudinary.com/dtcbirvxc/image/upload/v1000000000/products/COIN-010.png",
            isPrimary: true,
            displayOrder: 1,
          },
        ],
        isAvailable: true,
        isFeatured: false,
        isHighlight: false,
      },
    ];

    // Check for duplicates
    const existingProducts = await Product.find({
      itemNumber: { $in: newProducts.map((p) => p.itemNumber) },
    });

    if (existingProducts.length > 0) {
      console.log(
        `Skipping ${existingProducts.length} products that already exist in database`
      );
      const existingNumbers = existingProducts.map((p) => p.itemNumber);
      const productsToAdd = newProducts.filter(
        (p) => !existingNumbers.includes(p.itemNumber)
      );

      if (productsToAdd.length > 0) {
        await Product.insertMany(productsToAdd);
        console.log(`✅ Added ${productsToAdd.length} new products to database`);
      }
    } else {
      await Product.insertMany(newProducts);
      console.log(`✅ Added ${newProducts.length} new products to database`);
    }
  } catch (error) {
    console.error("❌ Error seeding products:", error);
    throw error;
  }
};

export default seedProducts;