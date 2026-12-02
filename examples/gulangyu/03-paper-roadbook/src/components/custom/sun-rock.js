// 日光岩：高出周围的巨石，是点名的地点，不是岛外的山。
import { T, ball, finish } from '../paperkit.js';

export default {
  type: 'sun-rock',
  make(_opts, theme) {
    const g = new T.Group();
    ball(g, [0.42, 0.55, 0.36], [0, 0.4, 0], theme.felt);
    ball(g, [0.2, 0.14, 0.16], [0.1, 0.78, 0.02], theme.beige);
    return finish(g);
  },
};
