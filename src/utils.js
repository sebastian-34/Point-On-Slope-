// Utility to generate random slope formula and point
export function generateRandomSlopeAndPoint() {
  // m: slope in [-5, 5] excluding 0
  let m = 0;
  while (m === 0) m = Math.floor(Math.random() * 11) - 5;
  // b: y-intercept in [-10, 10]
  const b = Math.floor(Math.random() * 21) - 10;
  // x: random x in [-10, 10]
  const x = Math.floor(Math.random() * 21) - 10;
  // y: either on the line or off by random int in [-3,3] (not 0)
  const onLine = Math.random() < 0.5;
  let y;
  if (onLine) {
    y = m * x + b;
  } else {
    let offset = 0;
    while (offset === 0) offset = Math.floor(Math.random() * 7) - 3;
    y = m * x + b + offset;
  }
  return {
    m, b, x, y, onLine
  };
}

export function slopeLatex(m, b) {
  let mStr = m === 1 ? '' : m === -1 ? '-' : m;
  let bStr = b === 0 ? '' : (b > 0 ? `+ ${b}` : `- ${-b}`);
  return `y = ${mStr}x ${bStr}`.replace('  ', ' ');
}

export function pointLatex(x, y) {
  // Only a comma between x and y, no colon or semicolon
  return `(${x},\;${y})`.replace(':', '').replace(';', '');
}
