import { Model, Document, FilterQuery, UpdateQuery } from "mongoose";
type PopulateOptions = string | string[] | Record<string, any>;
type SelectOptions = string | Record<string, any>;

export abstract class BaseRepository<T extends Document> {
  constructor(protected model: Model<T>) {}

  async findById(id: string): Promise<T | null> {
    return this.model.findById(id).exec();
  }

  async findOne(filter: FilterQuery<T>): Promise<T | null> {
    return this.model.findOne(filter).exec();
  }

  async find(
    filter: FilterQuery<T>,
    projection?: Record<string, any>,
    skip?: number,
    limit?: number,
    sort?: Record<string, any>,
    limitCount?: number,
    populate?: PopulateOptions,
    select?: SelectOptions,
  ): Promise<T[]> {
    let q: any = this.model.find(filter, projection);
    if (sort) q = q.sort(sort);
    if (skip) q = q.skip(skip);
    if (limit) q = q.limit(limit);
    if (limitCount) q = q.limit(limitCount);
    if (populate) q = q.populate(populate);
    if (select) q = q.select(select);
    return q.exec();
  }

  async findWithPagination(
    filter: FilterQuery<T>,
    page: number = 1,
    limit: number = 12,
    sort: Record<string, any> = { createdAt: -1 },
    populate?: PopulateOptions,
    select?: SelectOptions,
  ): Promise<{ data: T[]; total: number }> {
    const skip = (page - 1) * limit;

    let dataQuery: any = this.model.find(filter).sort(sort).skip(skip).limit(limit);
    if (populate) dataQuery = dataQuery.populate(populate);
    if (select) dataQuery = dataQuery.select(select);

    const [data, total] = await Promise.all([
      dataQuery.exec(),
      this.model.countDocuments(filter).exec(),
    ]);
    return { data, total };
  }

  async create(data: Partial<T>): Promise<T> {
    return this.model.create(data);
  }

  async update(id: string, data: UpdateQuery<T>): Promise<T | null> {
    return this.model.findByIdAndUpdate(id, data, { new: true }).exec();
  }

  async updateOne(
    filter: FilterQuery<T>,
    data: UpdateQuery<T>,
  ): Promise<T | null> {
    return this.model.findOneAndUpdate(filter, data, { new: true }).exec();
  }

  async delete(id: string): Promise<T | null> {
    return this.model.findByIdAndDelete(id).exec();
  }

  async softDelete(id: string): Promise<T | null> {
    return this.model
      .findByIdAndUpdate(id, { deletedAt: new Date() } as any, { new: true })
      .exec();
  }

  async countDocuments(filter: FilterQuery<T>): Promise<number> {
    return this.model.countDocuments(filter).exec();
  }
}
