// 黄荣远堂：方楼加前排柱廊，不是另一座红穹顶。
// 识别特征：楼身、四根柱、栏杆。动画：无。
import { T, box, cyl, finish } from '../paperkit.js';

export default {
  type: 'villa-porch',
  make(_opts, theme) {
    const g = new T.Group();
    box(g, [0.62, 0.55, 0.48], [0, 0.32, -0.06], theme.felt);
    box(g, [0.66, 0.05, 0.54], [0, 0.6, -0.04], theme.brown);
    for (let i = 0; i < 4; i++) cyl(g, 0.03, 0.035, 0.42, [-0.22 + i * 0.15, 0.28, 0.24], theme.ivory, 8);
    box(g, [0.62, 0.04, 0.08], [0, 0.5, 0.26], theme.coffee);
    for (let i = 0; i < 7; i++) box(g, [0.02, 0.08, 0.02], [-0.24 + i * 0.08, 0.56, 0.26], theme.beige);
    box(g, [0.14, 0.22, 0.02], [0, 0.2, 0.2], theme.brown);
    return finish(g);
  },
};
