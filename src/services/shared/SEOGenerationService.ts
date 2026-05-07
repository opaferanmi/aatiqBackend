import { generateMetaDescription, buildCanonicalUrl } from "@/utils/seoHelpers";
import { env } from "@/config/env";

export class SEOGenerationService {
  generateProductMeta(product: any) {
    return {
      metaTitle: `${product.title} | ${product.categoryName}`,
      metaDescription: generateMetaDescription(product.description),
      canonicalUrl: buildCanonicalUrl(env.BASE_URL, `/products/${product.slug}`),
      ogImage: product.images?.[0]?.url,
      ogType: "product",
    };
  }

  generateCategoryMeta(category: any) {
    return {
      metaTitle: `${category.name} - Luxury Antiques`,
      metaDescription: generateMetaDescription(category.description || category.name),
      canonicalUrl: buildCanonicalUrl(env.BASE_URL, `/categories/${category.slug}`),
    };
  }

  generateStructuredData(product: any) {
    return {
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.title,
      description: product.description,
      image: product.images?.map((i: any) => i.url),
      sku: product.itemNumber,
      offers: {
        "@type": "Offer",
        price: product.price,
        priceCurrency: "USD",
        availability: product.isAvailable ? "InStock" : "OutOfStock",
      },
    };
  }
}

export const seoGenerationService = new SEOGenerationService();
