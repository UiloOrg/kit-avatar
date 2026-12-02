import type {
  Props as UAvatarProps,
  Emits as UAvatarEmits,
  Slots as UAvatarSlots,
} from './UAvatar.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UAvatar?: UiloComponentDefault<UAvatarProps, UAvatarEmits, UAvatarSlots>;
  }
}
