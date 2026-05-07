export const HTTP_STATUS = {
  OK: 200, CREATED: 201, ACCEPTED: 202, NO_CONTENT: 204,
  BAD_REQUEST: 400, UNAUTHORIZED: 401, FORBIDDEN: 403, NOT_FOUND: 404,
  CONFLICT: 409, UNPROCESSABLE_ENTITY: 422, TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500, SERVICE_UNAVAILABLE: 503,
} as const;

export const ERROR_CODES = {
  VALIDATION_ERROR: "VALIDATION_ERROR",
  AUTHENTICATION_ERROR: "AUTHENTICATION_ERROR",
  AUTHORIZATION_ERROR: "AUTHORIZATION_ERROR",
  UNAUTHORIZED: "UNAUTHORIZED",
  NOT_FOUND: "NOT_FOUND",
  DUPLICATE_ENTRY: "DUPLICATE_ENTRY",
  INVALID_CREDENTIALS: "INVALID_CREDENTIALS",
  TOKEN_EXPIRED: "TOKEN_EXPIRED",
  INVALID_TOKEN: "INVALID_TOKEN",
  TOKEN_REQUIRED: "TOKEN_REQUIRED",
  RATE_LIMIT_EXCEEDED: "RATE_LIMIT_EXCEEDED",
  INTERNAL_ERROR: "INTERNAL_ERROR",
  SERVICE_UNAVAILABLE: "SERVICE_UNAVAILABLE",
  PRODUCT_NOT_FOUND: "PRODUCT_NOT_FOUND",
  CATEGORY_NOT_FOUND: "CATEGORY_NOT_FOUND",
  SUBCATEGORY_NOT_FOUND: "SUBCATEGORY_NOT_FOUND",
  AGE_RANGE_NOT_FOUND: "AGE_RANGE_NOT_FOUND",
  INVALID_FILTER: "INVALID_FILTER",
  ENQUIRY_SUBMISSION_FAILED: "ENQUIRY_SUBMISSION_FAILED",
  SEO_CONFIG_ERROR: "SEO_CONFIG_ERROR",
} as const;

export const PRODUCT_TYPE = { ANTIQUE: "antique", JEWELRY: "jewelry", COIN: "coin" } as const;

export const ADMIN_ROLES = {
  SUPERADMIN: "superadmin",
  ADMIN: "admin",
  CONTENT_MANAGER: "content_manager",
  SEO_MANAGER: "seo_manager",
} as const;

export const ADMIN_PERMISSIONS = {
  VIEW_PRODUCTS: "view_products",
  CREATE_PRODUCT: "create_product",
  EDIT_PRODUCT: "edit_product",
  DELETE_PRODUCT: "delete_product",
  VIEW_CATEGORIES: "view_categories",
  CREATE_CATEGORY: "create_category",
  EDIT_CATEGORY: "edit_category",
  DELETE_CATEGORY: "delete_category",
  VIEW_SEO_SETTINGS: "view_seo_settings",
  EDIT_GLOBAL_SEO: "edit_global_seo",
  EDIT_PAGE_SEO: "edit_page_seo",
  EDIT_PRODUCT_SEO: "edit_product_seo",
  EDIT_CATEGORY_SEO: "edit_category_seo",
  MANAGE_REDIRECTS: "manage_redirects",
  MANAGE_INTERNAL_LINKS: "manage_internal_links",
  GENERATE_SITEMAP: "generate_sitemap",
  EDIT_HOMEPAGE: "edit_homepage",
  EDIT_STATIC_PAGES: "edit_static_pages",
  VIEW_CONTENT: "view_content",
  VIEW_ENQUIRIES: "view_enquiries",
  DELETE_ENQUIRY: "delete_enquiry",
  EXPORT_ENQUIRIES: "export_enquiries",
  MANAGE_SETTINGS: "manage_settings",
  MANAGE_ADMIN_USERS: "manage_admin_users",
} as const;

export const ROLE_PERMISSIONS: Record<string, string[]> = {
  [ADMIN_ROLES.SUPERADMIN]: Object.values(ADMIN_PERMISSIONS),
  [ADMIN_ROLES.ADMIN]: Object.values(ADMIN_PERMISSIONS),
  [ADMIN_ROLES.CONTENT_MANAGER]: [
    ADMIN_PERMISSIONS.VIEW_PRODUCTS,
    ADMIN_PERMISSIONS.EDIT_HOMEPAGE,
    ADMIN_PERMISSIONS.EDIT_STATIC_PAGES,
    ADMIN_PERMISSIONS.VIEW_CONTENT,
  ],
  [ADMIN_ROLES.SEO_MANAGER]: [
    ADMIN_PERMISSIONS.VIEW_SEO_SETTINGS,
    ADMIN_PERMISSIONS.EDIT_GLOBAL_SEO,
    ADMIN_PERMISSIONS.EDIT_PAGE_SEO,
    ADMIN_PERMISSIONS.EDIT_PRODUCT_SEO,
    ADMIN_PERMISSIONS.EDIT_CATEGORY_SEO,
    ADMIN_PERMISSIONS.MANAGE_REDIRECTS,
    ADMIN_PERMISSIONS.MANAGE_INTERNAL_LINKS,
    ADMIN_PERMISSIONS.GENERATE_SITEMAP,
  ],
};

export const CACHE_KEYS = {
  PRODUCT: (id: string) => `product:${id}`,
  PRODUCTS_BY_CATEGORY: (id: string) => `products:category:${id}`,
  PRODUCTS_BY_SUBCATEGORY: (id: string) => `products:subcategory:${id}`,
  PRODUCTS_BY_AGE: (id: string) => `products:age:${id}`,
  PRODUCTS_LIST: (hash: string) => `products:list:${hash}`,
  CATEGORY: (id: string) => `category:${id}`,
  CATEGORY_WITH_SUBS: (id: string) => `category:withsubs:${id}`,
  ALL_CATEGORIES: "categories:all",
  SUBCATEGORY: (id: string) => `subcategory:${id}`,
  ALL_AGE_RANGES: "ageranges:all",
  AGE_RANGE: (id: string) => `agerange:${id}`,
  PAGE_CONTENT: (slug: string) => `page:content:${slug}`,
  HOMEPAGE_CONTENT: "homepage:content",
  SITE_SETTINGS: "site:settings",
  SEO_GLOBAL: "seo:global",
  PAGE_SEO: (slug: string) => `seo:page:${slug}`,
  PRODUCT_SEO: (id: string) => `seo:product:${id}`,
  CATEGORY_SEO: (id: string) => `seo:category:${id}`,
  SUBCATEGORY_SEO: (id: string) => `seo:subcategory:${id}`,
  RATE_LIMIT: (key: string) => `rate_limit:${key}`,
  SITEMAP: "sitemap:xml",
} as const;

export const SEO_ENTITY_TYPE = {
  GLOBAL: "global", PAGE: "page", PRODUCT: "product",
  CATEGORY: "category", SUBCATEGORY: "subcategory",
} as const;

export const PAGE_SLUGS = {
  HOME: "home", ABOUT: "about", CONTACT: "contact",
  TERMS: "terms", PRIVACY: "privacy",
  ANTIQUES: "antiques", JEWELRY: "jewelry", COINS: "coins",
} as const;
