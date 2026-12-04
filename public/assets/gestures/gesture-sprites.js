export const regions = {"idle": {"name": "待机", "rect": [0, 0, 512, 512]}, "pinch": {"name": "捏取", "rect": [512, 0, 512, 512]}, "fist": {"name": "握杵", "rect": [1024, 0, 512, 512]}, "pour": {"name": "倾倒", "rect": [0, 512, 512, 512]}, "roll": {"name": "搓丸", "rect": [512, 512, 512, 512]}, "palm": {"name": "伸掌", "rect": [1024, 512, 512, 512]}};
export function drawGestureHint(p, sheet, id, x, y, width=160) {
 const region=regions[id]; if(!region) return;
 p.image(sheet, x, y, width, width, ...region.rect);
}
