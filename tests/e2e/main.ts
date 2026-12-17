import { createApp, defineComponent, h } from 'vue';

import BasicDemo from '../../examples/BasicDemo.vue';
import FeaturesDemo from '../../examples/FeaturesDemo.vue';
import StatesDemo from '../../examples/StatesDemo.vue';

import CoverageDemo from './CoverageDemo.vue';

const App = defineComponent({
  setup() {
    const showCoverage = new URLSearchParams(window.location.search).has('coverage');
    return () =>
      h('main', { class: 'e2e-page' }, [
        h('section', { id: 'basic' }, [h(BasicDemo)]),
        h('section', { id: 'features' }, [h(FeaturesDemo)]),
        h('section', { id: 'states' }, [h(StatesDemo)]),
        ...(showCoverage ? [h('section', { id: 'coverage' }, [h(CoverageDemo)])] : []),
      ]);
  },
});

createApp(App).mount('#app');
