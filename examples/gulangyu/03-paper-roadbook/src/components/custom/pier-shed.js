// 三丘田一带的码头纸模型：平台、桩、低棚。不是某一班船。
import { T, box, cyl, finish } from '../paperkit.js';

export default {
  type: 'pier-shed',
  make(_opts, theme) {
    const g = new T.Group();
    box(g, [0.95, 0.06, 0.36], [0, 0.16, 0], theme.beige);
    for (const x of [-0.38, -0.12, 0.14, 0.38]) {
      cyl(g, 0.025, 0.03, 0.18, [x, 0.06, 0.12], theme.coffee, 6);
      cyl(g, 0.025, 0.03, 0.18, [x, 0.06, -0.12], theme.coffee, 6);
    }
    box(g, [0.42, 0.22, 0.28], [-0.1, 0.3, 0], theme.cream);
    box(g, [0.48, 0.05, 0.34], [-0.1, 0.43, 0], theme.brown);
    return finish(g);
  },
};
