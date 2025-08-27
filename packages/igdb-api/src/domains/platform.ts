import type { Timestamp, UUID } from "./commons";

export interface Platform {
  id: number;

  /**
   * 缩写
   */
  abbreviation?: string;

  /**
   * 别名
   */
  alternative_name?: string;

  /**
   * 分类
   *
   * 已废弃
   */
  category?: number;

  /**
   * 创建时间
   */
  created_at?: Timestamp;

  /**
   * 平台名称
   */
  name?: string;

  /**
   * 平台Logo
   */
  platform_logo?: number;

  /**
   * Slug
   */
  slug?: string;

  /**
   * 更新日期
   */
  updated_at?: Timestamp;

  /**
   * 版本
   */
  versions?: number[];

  /**
   * 网站
   */
  websites?: number[];

  /**
   * 校验码
   *
   * 大部分情况下不用输出
   */
  checksum?: UUID;

  /**
   * 平台类型
   */
  platform_type?: number;
}
