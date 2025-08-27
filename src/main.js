import { generateRandomSlopeAndPoint, slopeLatex, pointLatex } from './utils.js';

const root = document.getElementById('root');

let state = {};

function render() {
  root.innerHTML = '';
  const title = document.createElement('h2');
  title.textContent = 'Point on Slope Quiz';
  root.appendChild(title);

  // Math display
  const formulaDiv = document.createElement('div');
  formulaDiv.className = 'latex';
  formulaDiv.id = 'formula';
  root.appendChild(formulaDiv);
  katex.render(slopeLatex(state.m, state.b), formulaDiv);

  const pointDiv = document.createElement('div');
  pointDiv.className = 'latex';
  pointDiv.id = 'point';
  root.appendChild(pointDiv);
  // Remove colon, only show comma
  katex.render(pointLatex(state.x, state.y), pointDiv);

  // Question
  const q = document.createElement('div');
  q.className = 'question';
  q.textContent = 'Is the point on the line?';
  root.appendChild(q);

  // Centered button row
  const buttonRow = document.createElement('div');
  buttonRow.className = 'button-row';

  // Yes/No buttons
  const btnYes = document.createElement('button');
  btnYes.className = 'btn';
  btnYes.textContent = 'Yes';
  btnYes.onclick = () => { state.userAnswer = true; render(); };
  btnYes.disabled = state.userAnswer !== undefined;
  buttonRow.appendChild(btnYes);

  const btnNo = document.createElement('button');
  btnNo.className = 'btn';
  btnNo.textContent = 'No';
  btnNo.onclick = () => { state.userAnswer = false; render(); };
  btnNo.disabled = state.userAnswer !== undefined;
  buttonRow.appendChild(btnNo);

  // Reveal button
  const revealBtn = document.createElement('button');
  revealBtn.className = 'btn';
  revealBtn.textContent = 'Reveal Answer & Graph';
  revealBtn.onclick = () => { state.revealed = true; render(); };
  revealBtn.disabled = !('userAnswer' in state) || state.revealed;
  buttonRow.appendChild(revealBtn);

  root.appendChild(buttonRow);

  // Result
  if (state.revealed) {
    const result = document.createElement('div');
    result.className = 'result';
    const correct = (state.onLine === state.userAnswer);
    result.textContent = correct ? 'Correct!' : 'Incorrect.';
    result.style.color = correct ? '#388e3c' : '#d32f2f';
    root.appendChild(result);

    // Show explanation
    const exp = document.createElement('div');
    exp.className = 'explanation';
    exp.innerHTML = '<b>Explanation:</b>';
    root.appendChild(exp);
    const expMath = document.createElement('div');
    expMath.className = 'latex';
    expMath.style.fontSize = '1.1em';
    const eq = `${state.y} = ${state.m} \\times ${state.x} ${state.b >= 0 ? '+ ' + state.b : '- ' + (-state.b)}`;
    katex.render(eq, expMath);
    root.appendChild(expMath);

    // Graph
    const canvas = document.createElement('canvas');
    canvas.id = 'graph';
    canvas.width = 440;
    canvas.height = 340;
    root.appendChild(canvas);
    plotGraph(canvas, state);

    // Centered new question button
    const againRow = document.createElement('div');
    againRow.className = 'button-row';
    const againBtn = document.createElement('button');
    againBtn.className = 'btn';
    againBtn.textContent = 'New Question';
    againBtn.onclick = () => { newQuestion(); };
    againRow.appendChild(againBtn);
    root.appendChild(againRow);
  }
}

function plotGraph(canvas, { m, b, x, y }) {
  // Plot line and point using Chart.js
  const ctx = canvas.getContext('2d');
  if (window._chart) window._chart.destroy();

  // Zoom in more closely on the point
  let minX = x - 4, maxX = x + 4;
  let lineYs = [m * minX + b, m * maxX + b];
  let minY = Math.min(y - 4, ...lineYs), maxY = Math.max(y + 4, ...lineYs);

  // Add a little padding
  const padX = (maxX - minX) * 0.08;
  const padY = (maxY - minY) * 0.12;
  minX -= padX; maxX += padX; minY -= padY; maxY += padY;

  // Line: y = mx + b for x in [minX, maxX]
  const xs = [];
  const ys = [];
  for (let xi = minX; xi <= maxX; xi += (maxX - minX) / 40) {
    xs.push(xi);
    ys.push(m * xi + b);
  }
  window._chart = new Chart(ctx, {
    type: 'scatter',
    data: {
      datasets: [
        {
          label: 'Line',
          data: xs.map((xi, i) => ({ x: xi, y: ys[i] })),
          showLine: true,
          borderColor: '#1976d2',
          backgroundColor: 'rgba(25,118,210,0.1)',
          pointRadius: 0,
          borderWidth: 2,
        },
        {
          label: 'Point',
          data: [{ x, y }],
          backgroundColor: '#d32f2f',
          pointRadius: 8,
          borderColor: '#fff',
          borderWidth: 2,
        },
      ],
    },
    options: {
      scales: {
        x: { min: minX, max: maxX, title: { display: true, text: 'x' }, grid: { color: '#e3eafc' } },
        y: { min: minY, max: maxY, title: { display: true, text: 'y' }, grid: { color: '#e3eafc' } },
      },
      plugins: {
        legend: { display: true },
        tooltip: { enabled: true },
      },
      animation: false,
    },
  });
}

function newQuestion() {
  state = generateRandomSlopeAndPoint();
  state.userAnswer = undefined;
  state.revealed = false;
  render();
}

newQuestion();
