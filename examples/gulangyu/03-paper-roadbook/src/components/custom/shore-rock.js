// 岸边石块，自然填充。
import { T, ball, finish } from '../paperkit.js';

export default {
  type: 'shore-rock',
  make(_opts, theme) {
    const g = new T.Group();
    ball(g, [0.34, 0.16, 0.26], [0, 0.12, 0], theme.beige);
    ball(g, [0.18, 0.12, 0.16], [0.08, 0.26, 0.02], theme.coffee);
    return finish(g);
  },
};
