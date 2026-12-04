# 手势提示图 v1

PNG 为 1536 × 1024 的六格整图，依次为 idle、pinch、fist、pour、roll、palm。米白纸底，墨绿线稿，朱红动作箭头，中英双语标签。由 OpenAI 图像生成制作，作为游戏提示插画。

每格 512 × 512，可直接用 p5.js 的源区域绘制，无需拆图。sprite-regions.json 提供各区域；gesture-sprites.js 提供 drawGestureHint(p, sheet, id, x, y, width)。

```js
// preload 中加载整图
sheet = p.loadImage('/assets/gestures/gesture-guide-v1.png');
// draw 中绘制某一个手势
// imported drawGestureHint from gesture-sprites.js
drawGestureHint(p, sheet, 'fist', 24, 24, 160);
```

说明：这是动作提示图，不是用于训练的真人手势照片。握杵的上下箭头表示捣药；回旋研磨时仍使用同一握姿。伸掌的上下箭头表示回调水位、润水或调火，具体作用由当前关卡决定。待机画面表示手移出镜头。

当前仅保存素材与预览，尚未改变游戏提示界面。
