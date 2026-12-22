(() => {
  const VALID_ROUTES = ["home", "binomial", "poisson", "geometric"];

  const state = {
    route: "home",
    n: 20,
    p: 0.35,
    k: 7,
  };

  // --- Navigation ---
  function setRoute(route) {
    if (!VALID_ROUTES.includes(route)) {
      route = "home";
    }
    state.route = route;

    document.querySelectorAll(".nav-link").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.route === route);
    });

    document.querySelectorAll(".view").forEach((section) => {
      const isMatch = section.id === `view-${route}`;
      section.hidden = !isMatch;
      section.classList.toggle("active", isMatch);
    });

    if (window.location.hash !== `#${route}`) {
      history.replaceState(null, "", `#${route}`);
    }
  }

  document.addEventListener("click", (event) => {
    const target = event.target.closest("[data-route]");
    if (target) {
      setRoute(target.dataset.route);
    }
  });

  window.addEventListener("hashchange", () => {
    const hashRoute = window.location.hash.replace("#", "");
    setRoute(hashRoute || "home");
  });

  // --- Binomial Math ---
  // Log-factorial table cache for numerical stability up to n = 100
  const logFactCache = [0];
  function logFactorial(num) {
    for (let i = logFactCache.length; i <= num; i += 1) {
      logFactCache[i] = logFactCache[i - 1] + Math.log(i);
    }
    return logFactCache[num];
  }

  function binomialPMF(n, p, k) {
    if (k < 0 || k > n) return 0;
    if (p === 0) return k === 0 ? 1 : 0;
    if (p === 1) return k === n ? 1 : 0;

    const logCoeff = logFactorial(n) - logFactorial(k) - logFactorial(n - k);
    const logProb = k * Math.log(p) + (n - k) * Math.log(1 - p);
    return Math.exp(logCoeff + logProb);
  }

  function computeBinomialDistribution(n, p) {
    const pmf = new Array(n + 1);
    for (let k = 0; k <= n; k += 1) {
      pmf[k] = binomialPMF(n, p, k);
    }
    return pmf;
  }

  // --- DOM Elements for Binomial ---
  const displayN = document.getElementById("display-n");
  const displayP = document.getElementById("display-p");
  const nSlider = document.getElementById("binom-n");
  const nInput = document.getElementById("binom-n-num");
  const nError = document.getElementById("binom-n-error");
  const pSlider = document.getElementById("binom-p");
  const pInput = document.getElementById("binom-p-num");
  const pError = document.getElementById("binom-p-error");
  const kSlider = document.getElementById("binom-k");
  const kInput = document.getElementById("binom-k-num");
  const kError = document.getElementById("binom-k-error");

  const statMean = document.getElementById("stat-mean");
  const statVar = document.getElementById("stat-var");
  const statStd = document.getElementById("stat-std");
  const statMoment2 = document.getElementById("stat-moment2");
  const statSkew = document.getElementById("stat-skew");
  const selectedKLabel = document.getElementById("selected-k-label");
  const probEq = document.getElementById("prob-eq");
  const probLe = document.getElementById("prob-le");
  const probGe = document.getElementById("prob-ge");
  const pmfKLabel = document.getElementById("pmf-k-label");
  const pmfResultVal = document.getElementById("pmf-result-val");
  const pmfSubstituted = document.getElementById("pmf-substituted");
  const pmfMeaning = document.getElementById("pmf-meaning");
  const cdfKLabel = document.getElementById("cdf-k-label");
  const cdfGtKLabel = document.getElementById("cdf-gt-k-label");
  const cdfLeVal = document.getElementById("cdf-le-val");
  const cdfGtVal = document.getElementById("cdf-gt-val");
  const chartHoverInfo = document.getElementById("chart-hover-info");
  const chartTooltip = document.getElementById("chart-tooltip");
  const chartWrapper = document.querySelector(".chart-wrapper");
  const chartSvg = document.getElementById("binomial-chart");

  function clamp(val, min, max) {
    return Math.min(Math.max(val, min), max);
  }

  function setFieldError(inputEl, errorEl, message) {
    if (message) {
      inputEl.classList.add("input-invalid");
      errorEl.textContent = message;
      errorEl.hidden = false;
    } else {
      inputEl.classList.remove("input-invalid");
      errorEl.textContent = "";
      errorEl.hidden = true;
    }
  }

  function validateN(raw) {
    const trimmed = String(raw).trim();
    if (!trimmed) {
      return { valid: false, error: "Please enter a positive integer for n." };
    }
    const num = Number(trimmed);
    if (!Number.isInteger(num) || num < 1) {
      return { valid: false, error: "n must be a positive integer (≥ 1)." };
    }
    if (num > 100) {
      return { valid: false, error: "n must be at most 100." };
    }
    return { valid: true, value: num };
  }

  function validateP(raw) {
    const trimmed = String(raw).trim();
    if (!trimmed) {
      return { valid: false, error: "Please enter a probability between 0 and 1." };
    }
    const num = Number(trimmed);
    if (Number.isNaN(num) || num < 0 || num > 1) {
      return { valid: false, error: "p must be between 0 and 1." };
    }
    return { valid: true, value: num };
  }

  function validateK(raw, n) {
    const trimmed = String(raw).trim();
    if (!trimmed) {
      return { valid: false, error: `Please enter an integer k between 0 and ${n}.` };
    }
    const num = Number(trimmed);
    if (!Number.isInteger(num) || num < 0 || num > n) {
      return { valid: false, error: `k must be an integer with 0 ≤ k ≤ ${n}.` };
    }
    return { valid: true, value: num };
  }

  function syncInputs() {
    displayN.textContent = state.n;
    displayP.textContent = state.p.toFixed(2);

    nSlider.value = state.n;
    if (document.activeElement !== nInput) {
      nInput.value = state.n;
    }
    setFieldError(nInput, nError, "");

    pSlider.value = state.p;
    if (document.activeElement !== pInput) {
      pInput.value = state.p.toFixed(2);
    }
    setFieldError(pInput, pError, "");

    kSlider.max = state.n;
    kInput.max = state.n;
    state.k = clamp(state.k, 0, state.n);
    kSlider.value = state.k;
    if (document.activeElement !== kInput) {
      kInput.value = state.k;
    }
    setFieldError(kInput, kError, "");
  }

  function formatStat(value) {
    if (!Number.isFinite(value)) return "Undefined";
    return String(Number(value.toFixed(4)));
  }

  function renderBinomial() {
    syncInputs();

    const { n, p, k } = state;
    const pmf = computeBinomialDistribution(n, p);

    // Summary statistics
    const mean = n * p;
    const variance = n * p * (1 - p);
    const stdDev = Math.sqrt(variance);
    const secondMoment = variance + mean * mean;
    const skewness = stdDev === 0 ? NaN : (1 - 2 * p) / stdDev;

    statMean.textContent = formatStat(mean);
    statVar.textContent = formatStat(variance);
    statStd.textContent = formatStat(stdDev);
    statMoment2.textContent = formatStat(secondMoment);
    statSkew.textContent = formatStat(skewness);

    // Probabilities at k
    let pLe = 0;
    for (let i = 0; i <= k; i += 1) {
      pLe += pmf[i];
    }
    let pGe = 0;
    for (let i = k; i <= n; i += 1) {
      pGe += pmf[i];
    }

    const cdf = Math.min(pLe, 1);
    const pGt = Math.max(0, 1 - cdf);

    selectedKLabel.textContent = k;
    probEq.textContent = pmf[k].toFixed(4);
    probLe.textContent = cdf.toFixed(4);
    probGe.textContent = Math.min(pGe, 1).toFixed(4);

    pmfKLabel.textContent = k;
    pmfResultVal.textContent = pmf[k].toFixed(6);
    pmfSubstituted.textContent = `P(X = ${k}) = C(${n}, ${k}) · (${p.toFixed(2)})^${k} · (${(1 - p).toFixed(2)})^${n - k}`;
    const successWord = k === 1 ? "success" : "successes";
    const trialWord = n === 1 ? "trial" : "trials";
    pmfMeaning.textContent = `This is the probability of getting exactly ${k} ${successWord} in ${n} independent ${trialWord} when each trial has a ${p.toFixed(2)} probability of success.`;

    cdfKLabel.textContent = k;
    cdfGtKLabel.textContent = k;
    cdfLeVal.textContent = cdf.toFixed(6);
    cdfGtVal.textContent = pGt.toFixed(6);

    chartHoverInfo.textContent = `X = ${k}, P(X=${k}) = ${pmf[k].toFixed(6)}`;

    renderChart(pmf, n, k, mean);
  }

  function createSvgEl(tag, attrs = {}) {
    const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    Object.entries(attrs).forEach(([key, value]) => {
      el.setAttribute(key, String(value));
    });
    return el;
  }

  function showTooltip(event, xVal, prob) {
    chartTooltip.textContent = `X = ${xVal}\nP(X=${xVal}) = ${prob.toFixed(6)}`;
    chartTooltip.hidden = false;

    const wrapperRect = chartWrapper.getBoundingClientRect();
    const offsetX = event.clientX - wrapperRect.left + 12;
    const offsetY = event.clientY - wrapperRect.top - 12;
    const maxLeft = Math.max(8, wrapperRect.width - chartTooltip.offsetWidth - 8);
    chartTooltip.style.left = `${Math.min(Math.max(8, offsetX), maxLeft)}px`;
    chartTooltip.style.top = `${Math.max(8, offsetY - chartTooltip.offsetHeight)}px`;
  }

  function hideTooltip() {
    chartTooltip.hidden = true;
  }

  function renderChart(pmf, n, selectedK, mean) {
    const width = 720;
    const height = 400;
    const margin = { top: 28, right: 20, bottom: 48, left: 60 };
    const plotW = width - margin.left - margin.right;
    const plotH = height - margin.top - margin.bottom;

    chartSvg.replaceChildren();
    hideTooltip();

    const maxProb = Math.max(...pmf, 0.05);
    const yMax = Math.min(1, maxProb * 1.15);

    // Horizontal grid lines & Y-axis labels
    const ticks = 5;
    for (let i = 0; i <= ticks; i += 1) {
      const val = (yMax * i) / ticks;
      const y = margin.top + plotH - (val / yMax) * plotH;

      chartSvg.appendChild(
        createSvgEl("line", {
          x1: margin.left,
          y1: y,
          x2: width - margin.right,
          y2: y,
          stroke: "#e2e8f0",
          "stroke-width": 1,
        })
      );

      const label = createSvgEl("text", {
        x: margin.left - 8,
        y: y + 4,
        "text-anchor": "end",
        "font-size": 11,
        fill: "#5a667a",
        "font-family": "ui-monospace, SFMono-Regular, Menlo, monospace",
      });
      label.textContent = val.toFixed(2);
      chartSvg.appendChild(label);
    }

    // Axes
    chartSvg.appendChild(
      createSvgEl("line", {
        x1: margin.left,
        y1: margin.top,
        x2: margin.left,
        y2: margin.top + plotH,
        stroke: "#94a3b8",
        "stroke-width": 1.2,
      })
    );
    chartSvg.appendChild(
      createSvgEl("line", {
        x1: margin.left,
        y1: margin.top + plotH,
        x2: width - margin.right,
        y2: margin.top + plotH,
        stroke: "#94a3b8",
        "stroke-width": 1.2,
      })
    );

    // Bars
    const count = n + 1;
    const step = plotW / count;
    const barW = Math.max(2, step * 0.72);
    const xLabelEvery = count <= 20 ? 1 : Math.ceil(count / 15);

    for (let i = 0; i <= n; i += 1) {
      const prob = pmf[i];
      const barH = (prob / yMax) * plotH;
      const x = margin.left + i * step + (step - barW) / 2;
      const y = margin.top + plotH - barH;
      const isSelected = i === selectedK;

      const rect = createSvgEl("rect", {
        x,
        y,
        width: barW,
        height: Math.max(barH, 1),
        rx: barW > 6 ? 2 : 0,
        fill: isSelected ? "#2563eb" : "#93c5fd",
        class: "chart-bar",
      });

      const title = createSvgEl("title");
      title.textContent = `X = ${i}\nP(X=${i}) = ${prob.toFixed(6)}`;
      rect.appendChild(title);

      rect.addEventListener("mouseenter", (event) => {
        chartHoverInfo.textContent = `X = ${i}, P(X=${i}) = ${prob.toFixed(6)}`;
        showTooltip(event, i, prob);
      });

      rect.addEventListener("mousemove", (event) => {
        showTooltip(event, i, prob);
      });

      rect.addEventListener("mouseleave", () => {
        chartHoverInfo.textContent = `X = ${state.k}, P(X=${state.k}) = ${pmf[state.k].toFixed(6)}`;
        hideTooltip();
      });

      rect.addEventListener("click", () => {
        state.k = i;
        renderBinomial();
      });

      chartSvg.appendChild(rect);

      // X-axis tick labels
      if (i % xLabelEvery === 0 || i === n) {
        const xLabel = createSvgEl("text", {
          x: x + barW / 2,
          y: margin.top + plotH + 18,
          "text-anchor": "middle",
          "font-size": 11,
          fill: isSelected ? "#2563eb" : "#5a667a",
          "font-weight": isSelected ? "700" : "400",
          "font-family": "ui-monospace, SFMono-Regular, Menlo, monospace",
        });
        xLabel.textContent = i;
        chartSvg.appendChild(xLabel);
      }
    }

    // Vertical dashed reference line at the mean
    const meanX = margin.left + (mean + 0.5) * step;
    chartSvg.appendChild(
      createSvgEl("line", {
        x1: meanX,
        y1: margin.top,
        x2: meanX,
        y2: margin.top + plotH,
        stroke: "#dc2626",
        "stroke-width": 2,
        "stroke-dasharray": "6 4",
      })
    );

    const placeRight = mean <= n / 2;
    const meanLabel = createSvgEl("text", {
      x: placeRight ? meanX + 6 : meanX - 6,
      y: margin.top + 14,
      "text-anchor": placeRight ? "start" : "end",
      "font-size": 11,
      "font-weight": "700",
      fill: "#dc2626",
      "font-family": "ui-monospace, SFMono-Regular, Menlo, monospace",
    });
    meanLabel.textContent = `Mean = ${formatStat(mean)}`;
    chartSvg.appendChild(meanLabel);

    // Axis titles
    const xTitle = createSvgEl("text", {
      x: margin.left + plotW / 2,
      y: height - 8,
      "text-anchor": "middle",
      "font-size": 12,
      fill: "#475569",
      "font-weight": "600",
    });
    xTitle.textContent = "Number of successes X";
    chartSvg.appendChild(xTitle);

    const yTitle = createSvgEl("text", {
      x: 16,
      y: margin.top + plotH / 2,
      "text-anchor": "middle",
      "font-size": 12,
      fill: "#475569",
      "font-weight": "600",
      transform: `rotate(-90 16 ${margin.top + plotH / 2})`,
    });
    yTitle.textContent = "Probability P(X)";
    chartSvg.appendChild(yTitle);
  }

  // --- Event Listeners ---
  nSlider.addEventListener("input", () => {
    const result = validateN(nSlider.value);
    if (result.valid) {
      state.n = result.value;
      renderBinomial();
    }
  });

  nInput.addEventListener("input", () => {
    const result = validateN(nInput.value);
    if (!result.valid) {
      setFieldError(nInput, nError, result.error);
      return;
    }
    state.n = result.value;
    renderBinomial();
  });

  nInput.addEventListener("blur", () => {
    const result = validateN(nInput.value);
    if (!result.valid) {
      syncInputs();
    }
  });

  pSlider.addEventListener("input", () => {
    const result = validateP(pSlider.value);
    if (result.valid) {
      state.p = result.value;
      renderBinomial();
    }
  });

  pInput.addEventListener("input", () => {
    const result = validateP(pInput.value);
    if (!result.valid) {
      setFieldError(pInput, pError, result.error);
      return;
    }
    state.p = result.value;
    renderBinomial();
  });

  pInput.addEventListener("blur", () => {
    const result = validateP(pInput.value);
    if (!result.valid) {
      syncInputs();
    }
  });

  kSlider.addEventListener("input", () => {
    const result = validateK(kSlider.value, state.n);
    if (result.valid) {
      state.k = result.value;
      renderBinomial();
    }
  });

  kInput.addEventListener("input", () => {
    const result = validateK(kInput.value, state.n);
    if (!result.valid) {
      setFieldError(kInput, kError, result.error);
      return;
    }
    state.k = result.value;
    renderBinomial();
  });

  kInput.addEventListener("blur", () => {
    const result = validateK(kInput.value, state.n);
    if (!result.valid) {
      syncInputs();
    }
  });

  // --- Initialize ---
  const initialRoute = window.location.hash.replace("#", "") || "home";
  setRoute(initialRoute);
  renderBinomial();
})();
