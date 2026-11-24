/** 头像尺寸档位，对应 32 / 40 / 56px。 */
export type AvatarSize = 'sm' | 'md' | 'lg';

/** 头像形状。 */
export type AvatarShape = 'circle' | 'square';

/** 头像在线状态。 */
export type AvatarStatus = 'online' | 'offline' | 'busy';

/** 图片填充方式。 */
export type AvatarFit = 'cover' | 'contain' | 'fill' | 'none';

/** 头像属性。 */
export interface Props {
  /**
   * 图片地址；加载失败时回退到文字或插槽。
   * @en Image source; falls back to text or slots when loading fails.
   */
  src?: string;
  /**
   * 图片替代文本；为空时整块按装饰性内容处理。
   * @en Alternative text; empty avatars are treated as decorative.
   */
  alt?: string;
  /**
   * 显示名称，用于无图时生成回退文字（取名称后两字）。
   * @en Display name used to derive fallback text (last two characters).
   */
  name?: string;
  /**
   * 尺寸档位或像素值；档位未传入时跟随全局配置，未配置回退 md。
   * @default 'md'
   * @en Size token or pixel value; falls back to the global config, then md.
   */
  size?: AvatarSize | number;
  /**
   * 形状。
   * @default 'circle'
   * @en Shape.
   */
  shape?: AvatarShape;
  /**
   * 图片填充方式。
   * @default 'cover'
   * @en Image fit.
   */
  fit?: AvatarFit;
  /**
   * 在线状态点；不传时不渲染。
   * @en Presence dot; omitted when not provided.
   */
  status?: AvatarStatus;
}

/** 头像插槽。 */
export interface Slots {
  /** 无图片时的自定义内容。 */
  default?: () => unknown;
  /** 图片失败或缺失时的回退内容。 */
  fallback?: () => unknown;
  /** 自定义状态点。 */
  status?: () => unknown;
}
