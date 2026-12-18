import { UiloConfigProvider } from '@uilo/kit-config';
import { h } from 'vue';
import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

import { UAvatar } from '../src';

const image = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" />';

describe('UAvatar', () => {
  it('渲染图片并按 alt 暴露可访问名称', () => {
    const wrapper = mount(UAvatar, { props: { src: image, alt: '张三' } });
    const img = wrapper.find('img');
    expect(img.exists()).toBe(true);
    expect(img.attributes('alt')).toBe('');
    expect(wrapper.attributes('role')).toBe('img');
    expect(wrapper.attributes('aria-label')).toBe('张三');
    expect(wrapper.attributes('aria-hidden')).toBeUndefined();
  });

  it('无 alt 时按装饰性内容处理', () => {
    const wrapper = mount(UAvatar, { props: { name: '李四' } });
    expect(wrapper.attributes('aria-hidden')).toBe('true');
    expect(wrapper.attributes('role')).toBeUndefined();
  });

  it('无图片时取名称后两字作为回退', () => {
    const wrapper = mount(UAvatar, { props: { name: '王小明' } });
    expect(wrapper.find('.u-avatar__text').text()).toBe('小明');

    const short = mount(UAvatar, { props: { name: '赵' } });
    expect(short.find('.u-avatar__text').text()).toBe('赵');
  });

  it('图片加载失败后回退到文字', async () => {
    const wrapper = mount(UAvatar, { props: { src: '/broken.png', name: '陈晨', alt: '陈晨' } });
    expect(wrapper.find('img').exists()).toBe(true);
    await wrapper.find('img').trigger('error');
    expect(wrapper.find('img').exists()).toBe(false);
    expect(wrapper.find('.u-avatar__text').text()).toBe('陈晨');
  });

  it('无名称时使用 alt 首字母回退，并触发 error 事件', async () => {
    const wrapper = mount(UAvatar, { props: { src: '/broken.png', alt: 'Ada Lovelace' } });
    await wrapper.find('img').trigger('error');
    expect(wrapper.find('.u-avatar__text').text()).toBe('A');
    expect(wrapper.emitted('error')).toHaveLength(1);
  });

  it('图片属性透传到内部 img', () => {
    const wrapper = mount(UAvatar, {
      props: {
        src: image,
        srcset: `${image} 1x`,
        sizes: '40px',
        draggable: false,
        crossOrigin: 'anonymous',
        loading: 'lazy',
      },
    });
    const img = wrapper.find('img');
    expect(img.attributes('srcset')).toBe(`${image} 1x`);
    expect(img.attributes('sizes')).toBe('40px');
    expect(img.attributes('draggable')).toBe('false');
    expect(img.attributes('crossorigin')).toBe('anonymous');
    expect(img.attributes('loading')).toBe('lazy');
  });

  it('尺寸档位映射到 32 / 40 / 56px，也支持像素值', () => {
    expect((mount(UAvatar, { props: { size: 'sm' } }).element as HTMLElement).style.width).toBe(
      'calc(32 * var(--uilo-unit))',
    );
    expect((mount(UAvatar, { props: { size: 'lg' } }).element as HTMLElement).style.width).toBe(
      'calc(56 * var(--uilo-unit))',
    );
    expect((mount(UAvatar, { props: { size: 72 } }).element as HTMLElement).style.width).toBe(
      'calc(72 * var(--uilo-unit))',
    );
  });

  it('应用形状与在线状态类名', () => {
    const wrapper = mount(UAvatar, { props: { shape: 'square', status: 'busy' } });
    expect(wrapper.classes()).toContain('u-avatar--square');
    expect(wrapper.find('.u-avatar__status--busy').exists()).toBe(true);
  });

  it('支持 fallback 与 status 插槽', () => {
    const wrapper = mount(UAvatar, {
      slots: {
        fallback: () => '无图',
        status: () => '自定义状态',
      },
    });
    expect(wrapper.text()).toContain('无图');
    expect(wrapper.text()).toContain('自定义状态');
  });

  it('src 变化后重置失败态并重新显示图片', async () => {
    const wrapper = mount(UAvatar, { props: { src: '/broken.png', name: '陈晨' } });
    await wrapper.find('img').trigger('error');
    expect(wrapper.find('img').exists()).toBe(false);

    await wrapper.setProps({ src: image });
    expect(wrapper.find('img').exists()).toBe(true);
    expect(wrapper.find('img').attributes('src')).toBe(image);
    expect(wrapper.find('.u-avatar__text').exists()).toBe(false);
  });

  it('未显式传 size 时跟随全局配置', () => {
    const wrapper = mount(UiloConfigProvider, {
      props: { config: { size: 'lg' } },
      slots: { default: () => h(UAvatar) },
    });
    const root = wrapper.find('.u-avatar');
    expect(root.classes()).toContain('u-avatar--lg');
    expect(root.attributes('style')).toContain('calc(56 * var(--uilo-unit))');
  });
});
