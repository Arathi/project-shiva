import type { DateFormat, Status, Timestamp, UUID } from "./commons";
import type { Game } from "./game";
import type { Platform } from "./platform";

export interface ReleaseDate {
  id: number;

  /**
   * 分类
   *
   * 已废弃，使用 `date_format` 替代
   */
  category?: number;

  /**
   * 创建时间
   */
  created_at?: Timestamp;

  /**
   * 发行日期
   */
  date?: Timestamp;

  /**
   * 游戏信息
   */
  game?: number | Game;

  /**
   * 可读日期
   */
  human?: string;

  /**
   * 月份
   */
  m?: number;

  /**
   * 平台
   */
  platform?: number | Platform;

  /**
   * 地区（已废弃）
   */
  region?: number;

  /**
   * 更新日期
   */
  updated_at?: Timestamp;

  /**
   * 年份
   */
  y?: number;

  /**
   * 校验码
   *
   * 大部分情况下不用输出
   */
  checksum?: UUID;

  /**
   * 状态
   *
   * 一般情况只需要 name 字段
   */
  status?: number | Status;

  /**
   * 日期格式类型
   *
   * 大部分情况下不用输出
   */
  date_format?: number | DateFormat;

  /**
   * 发行地区
   *
   * 一般情况只需要 `id` 或者 `region` 字段
   */
  release_region?: number | ReleaseRegion;
}

export interface ReleaseRegion {
  id: number;

  /**
   * 地区名称
   */
  regrion: string;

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
