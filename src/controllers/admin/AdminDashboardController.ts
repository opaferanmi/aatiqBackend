import { Request, Response, NextFunction } from "express";
import { Product } from "@/models/Product";
import { Category } from "@/models/Category";
import { Subcategory } from "@/models/Subcategory";
import { Enquiry } from "@/models/Enquiry";
import { AdminUser } from "@/models/AdminUser";
import { sendSuccessResponse } from "@/utils/helpers";

export class AdminDashboardController {
  stats = async (_req: Request, res: Response, next: NextFunction) => {
    try {
      const [
        productsTotal, productsAvailable, productsFeatured,
        categoriesTotal, subcategoriesTotal,
        enquiriesTotal, enquiriesNew, enquiriesUnread,
        adminUsersTotal,
      ] = await Promise.all([
        Product.countDocuments({ deletedAt: null }),
        Product.countDocuments({ deletedAt: null, isAvailable: true }),
        Product.countDocuments({ deletedAt: null, isFeatured: true }),
        Category.countDocuments({ deletedAt: null }),
        Subcategory.countDocuments({ deletedAt: null }),
        Enquiry.countDocuments({}),
        Enquiry.countDocuments({ status: "new" }),
        Enquiry.countDocuments({ isRead: false }),
        AdminUser.countDocuments({ deletedAt: null }),
      ]);

      const recentEnquiries = await Enquiry.find({})
        .sort({ createdAt: -1 }).limit(5)
        .select("firstName lastName email status productTitle createdAt")
        .exec();

      return sendSuccessResponse(res, {
        products: { total: productsTotal, available: productsAvailable, featured: productsFeatured },
        categories: { total: categoriesTotal, subcategories: subcategoriesTotal },
        enquiries: { total: enquiriesTotal, new: enquiriesNew, unread: enquiriesUnread },
        adminUsers: { total: adminUsersTotal },
        recentEnquiries,
      });
    } catch (err) { next(err); }
  };
}
