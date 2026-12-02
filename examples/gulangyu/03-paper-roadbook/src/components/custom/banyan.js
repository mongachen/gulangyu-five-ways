// 榕树，自然填充。识别特征：粗干、铺开的冠、气根。
import { T, cyl, ball, rod, finish } from '../paperkit.js';

export default {
  type: 'banyan',
  make(_opts, theme) {
    const g = new T.Group();
    cyl(g, 0.06, 0.1, 0.42, [0, 0.21, 0], theme.brown, 8);
    ball(g, [0.28, 0.16, 0.24], [0, 0.52, 0], theme.pine);
    ball(g, [0.16, 0.1, 0.14], [0.16, 0.58, 0.06], theme.frost);
    ball(g, [0.14, 0.09, 0.12], [-0.14, 0.56, -0.04], theme.pine);
    rod(g, [0.08, 0.48, 0.05], [0.12, 0.02, 0.1], 0.012, theme.log1);
    rod(g, [-0.06, 0.46, -0.02], [-0.1, 0.02, 0.02], 0.012, theme.log2);
    return finish(g);
  },
};
