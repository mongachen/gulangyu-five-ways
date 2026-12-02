# 鼓浪屿虚拟参观

官方 paper-roadbook 工程。这不是一次旅行记录，没有门票、花费、住宿或私人日程。

方位真实，距离已压缩，比例不按真实。页面底部保留这句说明。

```bash
cd cases/02-paper-roadbook
npm install
npm run dev
# 或直接打开构建结果：npx serve dist
```

站点：三丘田码头、八卦楼（风琴博物馆，同一栋）、日光岩、黄荣远堂（中国唱片博物馆在这栋楼里）、观海路岸线。坐标和照片署名在 `src/data/trip.json`。

骨架来自 `scripts/geo_scan.py`（高程 Terrarium、OSRM 路形、Overpass）。河流和山名那次没取到。杏林湾、筼筜湖、马銮湾在岛外，没有画进微缩图。没有添加动物、船或车：清单和 brief 没有确认过具体的活物。
