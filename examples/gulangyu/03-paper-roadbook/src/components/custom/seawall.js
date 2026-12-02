// 观海路一侧的矮石堤，表示滨海，不写成某一家店。
import { T, box, finish } from '../paperkit.js';

export default {
  type: 'seawall',
  make(_opts, theme) {
    const g = new T.Group();
    box(g, [0.96, 0.16, 0.18], [0, 0.1, 0], theme.beige);
    box(g, [1.02, 0.05, 0.22], [0, 0.2, 0], theme.coffee);
    return finish(g);
  },
};
