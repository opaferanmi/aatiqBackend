import { BaseRepository } from "../BaseRepository";
import { Product, IProduct } from "@/models/Product";

export class AdminProductRepository extends BaseRepository<IProduct> {
  constructor() { super(Product); }
}
