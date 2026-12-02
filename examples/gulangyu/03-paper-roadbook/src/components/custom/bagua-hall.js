// 八卦楼纸模型
// 识别特征：红圆顶、一圈柱、圆鼓座
// 分层：石基 / 圆座 / 柱与柱头 / 红穹顶
// 颜色：米色主体，红顶作强调
// 动画：无。约 1 见方，底在 y=0
import { T, box, cyl, lathe, finish } from '../paperkit.js';

export default {
  type: 'bagua-hall',
  make(_opts, theme) {
    const g = new T.Group();
    box(g, [0.92, 0.08, 0.92], [0, 0.04, 0], theme.beige);
    cyl(g, 0.34, 0.38, 0.22, [0, 0.19, 0], theme.cream, 20);
    const n = 12;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const x = Math.cos(a) * 0.3, z = Math.sin(a) * 0.3;
      cyl(g, 0.028, 0.034, 0.34, [x, 0.42, z], theme.ivory, 8);
      cyl(g, 0.046, 0.04, 0.04, [x, 0.61, z], theme.beige, 8);
    }
    lathe(g, [[0.32, 0.62], [0.28, 0.68], [0.18, 0.8], [0.08, 0.9], [0, 0.96]], theme.red, { segments: 40 });
    cyl(g, 0.04, 0.04, 0.06, [0, 0.98, 0], theme.cream, 8);
    return finish(g);
  },
};
