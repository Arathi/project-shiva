interface Options {
  /**
   * 关键字
   */
  search?: string;

  /**
   * 输出字段
   */
  fields?: string;

  /**
   * 查询条件
   */
  where?: string;

  /**
   * 排序规则
   */
  sort?: string;

  /**
   * （分页）结果数量
   */
  limit?: number;

  /**
   * （分页）偏移量
   */
  offset?: number;
}

export class QueryBuilder {
  search?: string;
  fields?: string;
  where?: string;
  sort?: string;
  limit?: number;
  offset?: number;

  constructor({ search, fields, where, sort, limit, offset }: Options) {
    this.search = search;
    this.fields = fields;
    this.where = where;
    this.sort = sort;
    this.limit = limit;
    this.offset = offset;
  }

  toString(): string {
    const lines: string[] = [];

    if (this.search !== undefined && this.search.trim().length > 0) {
      lines.push(`search ${this.search};`);
    }

    if (this.fields !== undefined && this.fields.trim().length > 0) {
      lines.push(`fields ${this.fields};`);
    }

    if (this.where !== undefined && this.where.trim().length > 0) {
      lines.push(`where ${this.where};`);
    }

    if (this.sort !== undefined && this.sort.trim().length > 0) {
      lines.push(`sort ${this.sort};`);
    }

    if (this.limit !== undefined && this.limit > 0) {
      lines.push(`limit ${this.limit};`);
    }

    if (this.offset !== undefined && this.offset >= 0) {
      lines.push(`offset ${this.offset};`);
    }

    return lines.join("\n");
  }
}
