// Πραγματικό ML playground με TensorFlow.js
// Διαλέγεις dataset → στήνεις μοντέλο → εκπαιδεύεις → προβλέπεις.

window.PlaygroundController = (function () {
  let currentData = null; // { X: [[]], y: [], type: 'regression'|'classification', features: [], labelName }
  let model = null;
  let stopFlag = false;
  let normalizer = null; // {xMean, xStd, yMean, yStd} για regression

  // ---------- Sample datasets ----------
  function genHouses() {
    const X = [], y = [];
    for (let i = 0; i < 120; i++) {
      const sqm = 50 + Math.random() * 200;
      const rooms = Math.max(1, Math.floor(sqm / 35) + (Math.random() < 0.3 ? 1 : 0));
      const year = 1960 + Math.floor(Math.random() * 65);
      const noise = (Math.random() - 0.5) * 30000;
      const price = sqm * 2200 + rooms * 12000 + (year - 1960) * 1500 + noise;
      X.push([sqm, rooms, year]);
      y.push(price);
    }
    return { X, y, type: 'regression', features: ['Τετραγωνικά', 'Δωμάτια', 'Έτος'], labelName: 'Τιμή €' };
  }

  function genCircles() {
    const X = [], y = [];
    for (let i = 0; i < 200; i++) {
      const r = Math.random() * 1.5;
      const theta = Math.random() * Math.PI * 2;
      X.push([r * Math.cos(theta), r * Math.sin(theta)]);
      y.push(r < 0.7 ? 0 : 1);
    }
    return { X, y, type: 'classification', features: ['x', 'y'], labelName: 'Κατηγορία', classes: 2 };
  }

  function genXor() {
    const X = [], y = [];
    for (let i = 0; i < 200; i++) {
      const x = (Math.random() - 0.5) * 2;
      const y_ = (Math.random() - 0.5) * 2;
      X.push([x, y_]);
      y.push((x > 0) === (y_ > 0) ? 0 : 1);
    }
    return { X, y, type: 'classification', features: ['x', 'y'], labelName: 'Κατηγορία', classes: 2 };
  }

  // ---------- CSV parsing ----------
  function parseCsv(text) {
    const lines = text.trim().split(/\r?\n/);
    if (lines.length < 2) throw new Error('CSV πολύ μικρό');
    const headers = lines[0].split(',').map(h => h.trim());
    const labelIdx = headers.findIndex(h => h.toLowerCase() === 'label');
    if (labelIdx === -1) throw new Error('Λείπει στήλη "label"');
    const featIdx = headers.map((_, i) => i).filter(i => i !== labelIdx);
    const X = [], y = [];
    const labelSet = new Set();
    for (let i = 1; i < lines.length; i++) {
      const cells = lines[i].split(',').map(c => c.trim());
      if (cells.length !== headers.length) continue;
      const row = featIdx.map(idx => parseFloat(cells[idx]));
      if (row.some(isNaN)) continue;
      X.push(row);
      const labelRaw = cells[labelIdx];
      const labelNum = parseFloat(labelRaw);
      if (!isNaN(labelNum) && labelRaw === String(labelNum)) {
        y.push(labelNum);
      } else {
        y.push(labelRaw);
        labelSet.add(labelRaw);
      }
    }
    // αν το label είναι strings → classification, mapping σε αριθμούς
    let type, classes;
    if (typeof y[0] === 'string') {
      const map = {};
      [...labelSet].forEach((c, i) => (map[c] = i));
      for (let i = 0; i < y.length; i++) y[i] = map[y[i]];
      type = 'classification';
      classes = labelSet.size;
    } else {
      // heuristic: αν λίγες μοναδικές ακέραιες τιμές → classification
      const unique = [...new Set(y)];
      if (unique.length <= 10 && unique.every(v => Number.isInteger(v) && v >= 0)) {
        type = 'classification';
        classes = unique.length;
      } else {
        type = 'regression';
      }
    }
    return {
      X, y, type,
      features: featIdx.map(i => headers[i]),
      labelName: headers[labelIdx],
      classes
    };
  }

  // ---------- Visualization ----------
  function drawData(canvas) {
    const ctx = canvas.getContext('2d');
    const w = canvas.width, h = canvas.height;
    ctx.fillStyle = '#1a2128'; ctx.fillRect(0, 0, w, h);
    if (!currentData) return;

    const { X, y, type, features } = currentData;
    if (X[0].length === 2) {
      // 2D scatter
      const xs = X.map(r => r[0]);
      const ys = X.map(r => r[1]);
      const xMin = Math.min(...xs), xMax = Math.max(...xs);
      const yMin = Math.min(...ys), yMax = Math.max(...ys);
      const pad = 30;
      const px = (v) => pad + ((v - xMin) / (xMax - xMin || 1)) * (w - pad * 2);
      const py = (v) => h - pad - ((v - yMin) / (yMax - yMin || 1)) * (h - pad * 2);

      // axes
      ctx.strokeStyle = '#2a3441'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(pad, h - pad); ctx.lineTo(w - pad, h - pad);
      ctx.moveTo(pad, h - pad); ctx.lineTo(pad, pad); ctx.stroke();
      ctx.fillStyle = '#8b98a9'; ctx.font = '12px sans-serif';
      ctx.fillText(features[0], w - 60, h - 8);
      ctx.fillText(features[1], 6, 18);

      const colors = ['#6ea8fe', '#ff5555', '#50fa7b', '#ffb86c', '#bd93f9'];
      for (let i = 0; i < X.length; i++) {
        if (type === 'classification') {
          ctx.fillStyle = colors[y[i] % colors.length];
        } else {
          ctx.fillStyle = '#6ea8fe';
        }
        ctx.beginPath(); ctx.arc(px(X[i][0]), py(X[i][1]), 4, 0, 6.283); ctx.fill();
      }
    } else {
      // multi-dimensional → δείξε 1ο feature vs y
      const feat = X.map(r => r[0]);
      const xMin = Math.min(...feat), xMax = Math.max(...feat);
      const yMin = Math.min(...y), yMax = Math.max(...y);
      const pad = 40;
      const px = (v) => pad + ((v - xMin) / (xMax - xMin || 1)) * (w - pad * 2);
      const py = (v) => h - pad - ((v - yMin) / (yMax - yMin || 1)) * (h - pad * 2);

      ctx.strokeStyle = '#2a3441'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(pad, h - pad); ctx.lineTo(w - pad, h - pad);
      ctx.moveTo(pad, h - pad); ctx.lineTo(pad, pad); ctx.stroke();
      ctx.fillStyle = '#8b98a9'; ctx.font = '12px sans-serif';
      ctx.fillText(features[0] + ' (πρώτο feature)', pad, h - 12);
      ctx.fillText(currentData.labelName, 6, 18);

      ctx.fillStyle = '#6ea8fe';
      for (let i = 0; i < X.length; i++) {
        ctx.beginPath(); ctx.arc(px(X[i][0]), py(y[i]), 3, 0, 6.283); ctx.fill();
      }
    }
  }

  function drawLoss(canvas, losses, total) {
    const ctx = canvas.getContext('2d');
    const w = canvas.width, h = canvas.height;
    ctx.fillStyle = '#1a2128'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#2a3441'; ctx.lineWidth = 1;
    for (let i = 1; i < 5; i++) {
      const y = (h / 5) * i;
      ctx.beginPath(); ctx.moveTo(40, y); ctx.lineTo(w - 10, y); ctx.stroke();
    }
    ctx.strokeStyle = '#8b98a9'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(40, 10); ctx.lineTo(40, h - 30); ctx.lineTo(w - 10, h - 30); ctx.stroke();
    ctx.fillStyle = '#8b98a9'; ctx.font = '12px sans-serif';
    ctx.fillText('loss', 8, 20);
    ctx.fillText('epoch', w - 50, h - 8);

    if (!losses || losses.length < 2) return;
    const maxLoss = Math.max(...losses);
    const px = (i) => 40 + (i / Math.max(1, total - 1)) * (w - 60);
    const py = (l) => 10 + (1 - l / (maxLoss || 1)) * (h - 50);

    ctx.strokeStyle = '#6ea8fe'; ctx.lineWidth = 2.5;
    ctx.beginPath();
    losses.forEach((l, i) => i === 0 ? ctx.moveTo(px(i), py(l)) : ctx.lineTo(px(i), py(l)));
    ctx.stroke();

    const last = losses[losses.length - 1];
    ctx.fillStyle = '#50fa7b';
    ctx.font = 'bold 13px sans-serif';
    ctx.fillText('loss = ' + last.toFixed(4), w - 140, 24);
    ctx.fillStyle = '#8b98a9';
    ctx.font = '12px sans-serif';
    ctx.fillText('epoch ' + losses.length + '/' + total, w - 140, 42);
  }

  // ---------- Build prediction inputs ----------
  function buildPredictInputs() {
    const container = document.getElementById('pg-predict-inputs');
    if (!container || !currentData) return;
    container.innerHTML = '';
    currentData.features.forEach((name, i) => {
      const vals = currentData.X.map(r => r[i]);
      const min = Math.min(...vals), max = Math.max(...vals);
      const mid = (min + max) / 2;
      const row = document.createElement('div');
      row.className = 'input-row';
      row.innerHTML = `
        <label>${name}:</label>
        <input type="number" data-pred-idx="${i}" value="${mid.toFixed(2)}" step="any" />
        <span style="color:var(--text-dim);font-size:12px">(εύρος: ${min.toFixed(1)} - ${max.toFixed(1)})</span>
      `;
      container.appendChild(row);
    });
  }

  // ---------- Init ----------
  function loadDataset(name) {
    if (name === 'houses') currentData = genHouses();
    else if (name === 'circles') currentData = genCircles();
    else if (name === 'xor') currentData = genXor();
    else return;
    showDataInfo();
    drawData(document.getElementById('pg-data-canvas'));
    buildPredictInputs();
  }

  function showDataInfo() {
    const info = document.getElementById('pg-data-info');
    if (!info || !currentData) return;
    const tag = currentData.type === 'regression'
      ? '<span class="tag tag-blue">Regression</span>'
      : `<span class="tag tag-purple">Classification (${currentData.classes || 2} κλάσεις)</span>`;
    info.innerHTML = `${tag} ${currentData.X.length} samples · ${currentData.features.length} features → <strong>${currentData.labelName}</strong>`;
  }

  function init() {
    const datasetSel = document.getElementById('pg-dataset');
    const csvRow = document.getElementById('pg-csv-row');
    const csvInput = document.getElementById('pg-csv');
    if (!datasetSel) return;

    // bind value displays
    ['layers', 'neurons', 'epochs'].forEach(key => {
      const slider = document.getElementById('pg-' + key);
      const val = document.getElementById('pg-' + key + '-val');
      if (slider && val) {
        slider.addEventListener('input', () => val.textContent = slider.value);
      }
    });

    datasetSel.addEventListener('change', () => {
      if (datasetSel.value === 'custom') {
        csvRow.style.display = 'flex';
      } else {
        csvRow.style.display = 'none';
        loadDataset(datasetSel.value);
      }
    });

    csvInput && csvInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        try {
          currentData = parseCsv(ev.target.result);
          showDataInfo();
          drawData(document.getElementById('pg-data-canvas'));
          buildPredictInputs();
        } catch (err) {
          alert('Σφάλμα CSV: ' + err.message + '\n\nΑναμενόμενη μορφή: στήλες με headers, μία στήλη να ονομάζεται "label".');
        }
      };
      reader.readAsText(file);
    });

    document.getElementById('pg-train').addEventListener('click', train);
    document.getElementById('pg-stop').addEventListener('click', () => { stopFlag = true; });
    document.getElementById('pg-predict-btn').addEventListener('click', predict);

    // initial
    loadDataset('houses');
  }

  // ---------- Train ----------
  async function train() {
    if (!currentData) { alert('Διάλεξε dataset πρώτα'); return; }
    if (typeof tf === 'undefined') { alert('Το TensorFlow.js δεν φόρτωσε'); return; }

    const trainBtn = document.getElementById('pg-train');
    const stopBtn = document.getElementById('pg-stop');
    const status = document.getElementById('pg-status');
    const lossCanvas = document.getElementById('pg-loss-canvas');

    const layers = +document.getElementById('pg-layers').value;
    const neurons = +document.getElementById('pg-neurons').value;
    const activation = document.getElementById('pg-activation').value;
    const lr = +document.getElementById('pg-lr').value;
    const epochs = +document.getElementById('pg-epochs').value;
    const batchSize = +document.getElementById('pg-batch').value;

    trainBtn.disabled = true;
    stopBtn.disabled = false;
    stopFlag = false;
    status.innerHTML = '⚙️ Προετοιμασία δεδομένων...';

    // Normalize
    const { X, y, type } = currentData;
    const xMatrix = X;
    const xCols = X[0].length;

    const xMean = Array(xCols).fill(0);
    const xStd = Array(xCols).fill(0);
    for (let j = 0; j < xCols; j++) {
      for (let i = 0; i < X.length; i++) xMean[j] += X[i][j];
      xMean[j] /= X.length;
      for (let i = 0; i < X.length; i++) xStd[j] += (X[i][j] - xMean[j]) ** 2;
      xStd[j] = Math.sqrt(xStd[j] / X.length) || 1;
    }
    const xNorm = X.map(row => row.map((v, j) => (v - xMean[j]) / xStd[j]));

    let yNorm, yMean = 0, yStd = 1, numClasses = 2;
    if (type === 'regression') {
      yMean = y.reduce((a, b) => a + b, 0) / y.length;
      yStd = Math.sqrt(y.reduce((a, b) => a + (b - yMean) ** 2, 0) / y.length) || 1;
      yNorm = y.map(v => (v - yMean) / yStd);
    } else {
      numClasses = currentData.classes || (Math.max(...y) + 1);
      yNorm = y;
    }
    normalizer = { xMean, xStd, yMean, yStd, type, numClasses };

    // Build model
    if (model) model.dispose();
    model = tf.sequential();
    model.add(tf.layers.dense({ inputShape: [xCols], units: neurons, activation }));
    for (let i = 1; i < layers; i++) {
      model.add(tf.layers.dense({ units: neurons, activation }));
    }
    if (type === 'regression') {
      model.add(tf.layers.dense({ units: 1 }));
      model.compile({ optimizer: tf.train.adam(lr), loss: 'meanSquaredError' });
    } else {
      model.add(tf.layers.dense({ units: numClasses, activation: 'softmax' }));
      model.compile({ optimizer: tf.train.adam(lr), loss: 'sparseCategoricalCrossentropy', metrics: ['accuracy'] });
    }

    const xTensor = tf.tensor2d(xNorm);
    const yTensor = type === 'regression' ? tf.tensor2d(yNorm.map(v => [v])) : tf.tensor1d(yNorm, 'int32');

    const losses = [];
    status.innerHTML = '🔥 Εκπαίδευση σε εξέλιξη...';

    try {
      await model.fit(xTensor, yTensor, {
        epochs, batchSize, shuffle: true, verbose: 0,
        callbacks: {
          onEpochEnd: async (epoch, logs) => {
            losses.push(logs.loss);
            drawLoss(lossCanvas, losses, epochs);
            const accVal = logs.acc !== undefined ? logs.acc : logs.accuracy;
            const acc = accVal !== undefined ? ` · acc: ${(accVal * 100).toFixed(1)}%` : '';
            status.innerHTML = `Epoch ${epoch + 1}/${epochs} · loss: ${logs.loss.toFixed(4)}${acc}`;
            await tf.nextFrame();
            if (stopFlag) model.stopTraining = true;
          }
        }
      });
      status.innerHTML = '✅ Ολοκληρώθηκε! Δοκίμασε προβλέψεις παρακάτω.';
    } catch (err) {
      status.innerHTML = '❌ Σφάλμα: ' + err.message;
    } finally {
      xTensor.dispose();
      yTensor.dispose();
      trainBtn.disabled = false;
      stopBtn.disabled = true;
      document.getElementById('pg-predict-btn').disabled = false;
    }
  }

  // ---------- Predict ----------
  async function predict() {
    if (!model || !normalizer) return;
    const inputs = document.querySelectorAll('#pg-predict-inputs input[data-pred-idx]');
    const row = Array.from(inputs).map(inp => parseFloat(inp.value));
    if (row.some(isNaN)) { alert('Συμπλήρωσε όλα τα πεδία'); return; }

    const { xMean, xStd, yMean, yStd, type, numClasses } = normalizer;
    const norm = row.map((v, j) => (v - xMean[j]) / xStd[j]);
    const t = tf.tensor2d([norm]);
    const out = model.predict(t);
    const arr = await out.data();
    t.dispose(); out.dispose();

    const resultBox = document.getElementById('pg-predict-result');
    resultBox.style.display = 'block';
    if (type === 'regression') {
      const pred = arr[0] * yStd + yMean;
      resultBox.innerHTML = `<div>Πρόβλεψη ${currentData.labelName}:</div>
        <div class="result-big">${pred.toLocaleString('el-GR', { maximumFractionDigits: 2 })}</div>`;
    } else {
      const probs = Array.from(arr);
      const maxIdx = probs.indexOf(Math.max(...probs));
      const list = probs.map((p, i) => `Κλάση ${i}: ${(p * 100).toFixed(1)}%`).join('<br/>');
      resultBox.innerHTML = `<div>Πιθανότητες:</div>
        <div style="margin:8px 0;font-size:13px">${list}</div>
        <div class="result-big">→ Κλάση ${maxIdx}</div>`;
    }
  }

  return { init };
})();
