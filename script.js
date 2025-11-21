const width = 1920;
const height = 1080;
const lineno = 100;
const nodeheight = 30;
const vspace = height / lineno;

const nodes = [
  [0.2, 0.2, 0.1],
  [0.35, 0.5, 0.3],
  [0.5, 0.8, 0.15],
  [0.7, 0.3, 0.5]
];

const svg = d3
  .select('body')
  .append('svg')
  .attr('width', width)
  .attr('height', height);

for (let i = 0; i < lineno; i++) {
  let startY = vspace * i;
  let currentX = 0;
  let currentY = startY;
  let pathString = `M${currentX},${currentY}`;

  for (let j = 0; j < nodes.length; j++) {
    const newX = nodes[j][0] * width;
    const nodeY = nodes[j][1] * height;
    const nodeH = nodes[j][2] * height;
    const newSpacing = (height - nodeH) / lineno;
    const newY = startY <= nodeY ? newSpacing * i : newSpacing * i + nodeH;
    pathString += ` C ${(currentX + newX) / 2} ${currentY}, ${
      (currentX + newX) / 2
    } ${newY}, ${newX} ${newY}`;
    currentX = newX;
    currentY = newY;
  }

  pathString += ` C ${(currentX + width) / 2} ${currentY}, ${
    (currentX + width) / 2
  } ${startY}, ${width} ${startY}`;

  svg
    .append('path')
    .attr('d', pathString)
    .attr('stroke', 'black')
    .attr('fill', 'transparent');
}
