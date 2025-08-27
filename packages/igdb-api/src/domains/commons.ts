export type UUID = string;
export type Timestamp = number;

export interface Status {
  id: number;

  /**
   * 名称
   */
  name?: string;

  /**
   * 说明
   */
  description?: string;

  /**
   * 创建时间
   */
  created_at?: Timestamp;

  /**
   * 更新时间
   */
  updated_at?: Timestamp;

  /**
   * 校验码
   */
  checksum?: UUID;
}

export interface DateFormat {
  id: number;

  /**
   * 日期格式
   */
  format?: string;

  /**
   * 创建时间
   */
  created_at?: Timestamp;

  /**
   * 更新时间
   */
  updated_at?: Timestamp;

  /**
   * 校验码
   */
  checksum?: UUID;
}
