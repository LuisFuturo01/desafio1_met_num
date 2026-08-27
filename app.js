/* ================================================
   APP.JS — Desafío Integrador Cálculo I
   Real-Time Dynamic Recalculations & Interactive Charts
   ================================================ */

let chartEj1, chartEj2, chartEj2Errors, chartEj3, chartEj3Errors;
let mathJaxTimer = null;

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initScrollAnimations();
    initStickyNav();
    initModal();
    initCharts();
    initParamListeners();
});

/* Helper for debouncing MathJax typesetting */
function triggerMathJax() {
    if (mathJaxTimer) clearTimeout(mathJaxTimer);
    mathJaxTimer = setTimeout(() => {
        if (window.MathJax && window.MathJax.typesetPromise) {
            window.MathJax.typesetPromise().catch(err => console.log('MathJax error:', err));
        }
    }, 150);
}

/* ================================================
   FLOATING PARTICLES
   ================================================ */
function initParticles() {
    const container = document.getElementById('particles');
    if (!container) return;

    const PARTICLE_COUNT = 35;
    for (let i = 0; i < PARTICLE_COUNT; i++) {
        const dot = document.createElement('div');
        const size = Math.random() * 4 + 1;
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const duration = Math.random() * 6 + 4;
        const delay = Math.random() * 4;
        const opacity = Math.random() * 0.4 + 0.1;

        Object.assign(dot.style, {
            position: 'absolute',
            width: `${size}px`,
            height: `${size}px`,
            borderRadius: '50%',
            background: `rgba(129, 140, 248, ${opacity})`,
            left: `${x}%`,
            top: `${y}%`,
            animation: `particleFloat ${duration}s ease-in-out ${delay}s infinite alternate`,
            pointerEvents: 'none',
        });

        container.appendChild(dot);
    }
}

/* ================================================
   SCROLL ANIMATIONS & NAV
   ================================================ */
function initScrollAnimations() {
    const steps = document.querySelectorAll('.step');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

    steps.forEach(step => observer.observe(step));
}

function initStickyNav() {
    const nav = document.getElementById('stickyNav');
    const links = document.querySelectorAll('.nav-sticky__link');
    const sections = document.querySelectorAll('.exercise');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) nav.classList.add('scrolled');
        else nav.classList.remove('scrolled');

        let current = '';
        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            if (rect.top <= 150 && rect.bottom > 150) current = section.id;
        });

        links.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-target') === current) link.classList.add('active');
        });
    });
}

function initModal() {
    const overlay = document.getElementById('modalOverlay');
    const btnFab = document.getElementById('btnIntegrantesFab');
    const btnHero = document.getElementById('btnIntegrantesHero');
    const btnClose = document.getElementById('btnCloseModal');

    if (!overlay) return;
    function openModal() { overlay.classList.add('active'); document.body.style.overflow = 'hidden'; }
    function closeModal() { overlay.classList.remove('active'); document.body.style.overflow = ''; }

    if (btnFab) btnFab.addEventListener('click', openModal);
    if (btnHero) btnHero.addEventListener('click', openModal);
    if (btnClose) btnClose.addEventListener('click', closeModal);

    overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && overlay.classList.contains('active')) closeModal();
    });
}

/* ================================================
   PARAM LISTENERS & RECALCULATIONS
   ================================================ */
function initParamListeners() {
    // Ejercicio 1 inputs
    const inpXa = document.getElementById('inp-ej1-xa');
    const inpXv = document.getElementById('inp-ej1-xv');
    const btnReset1 = document.getElementById('btn-reset-ej1');

    if (inpXa && inpXv) {
        [inpXa, inpXv].forEach(inp => inp.addEventListener('input', recalcEj1));
        if (btnReset1) {
            btnReset1.addEventListener('click', () => {
                inpXa.value = 12.4;
                inpXv.value = 12.5;
                recalcEj1();
            });
        }
    }

    // Ejercicio 2 inputs
    const inpEj2X = document.getElementById('inp-ej2-x');
    const inpEj2A = document.getElementById('inp-ej2-a');
    const btnReset2 = document.getElementById('btn-reset-ej2');

    if (inpEj2X && inpEj2A) {
        [inpEj2X, inpEj2A].forEach(inp => inp.addEventListener('input', recalcEj2));
        if (btnReset2) {
            btnReset2.addEventListener('click', () => {
                inpEj2X.value = 0.3;
                inpEj2A.value = 0;
                recalcEj2();
            });
        }
    }

    // Ejercicio 3 inputs
    const inpEj3L = document.getElementById('inp-ej3-L');
    const inpEj3DL = document.getElementById('inp-ej3-dL');
    const inpEj3T = document.getElementById('inp-ej3-T');
    const inpEj3DT = document.getElementById('inp-ej3-dT');
    const inpEj3Greal = document.getElementById('inp-ej3-greal');
    const btnReset3 = document.getElementById('btn-reset-ej3');

    if (inpEj3L && inpEj3DL && inpEj3T && inpEj3DT && inpEj3Greal) {
        [inpEj3L, inpEj3DL, inpEj3T, inpEj3DT, inpEj3Greal].forEach(inp => inp.addEventListener('input', recalcEj3));
        if (btnReset3) {
            btnReset3.addEventListener('click', () => {
                inpEj3L.value = 1.000;
                inpEj3DL.value = 0.002;
                inpEj3T.value = 2.006;
                inpEj3DT.value = 0.004;
                inpEj3Greal.value = 9.8;
                recalcEj3();
            });
        }
    }
}

/* ---------- RECALC EJERCICIO 1 ---------- */
function recalcEj1() {
    const xa = parseFloat(document.getElementById('inp-ej1-xa').value) || 0;
    const xv = parseFloat(document.getElementById('inp-ej1-xv').value) || 0.0001;

    const ea = Math.abs(xv - xa);
    const er = (ea / Math.abs(xv)) * 100;
    const da = Math.abs(2 * xv) * ea;
    const areal = xv * xv;
    const era = (da / areal) * 100;

    // Statement displays
    document.getElementById('disp-ej1-xa').textContent = xa.toFixed(2);
    document.getElementById('disp-ej1-xv').textContent = xv.toFixed(2);
    document.getElementById('svg-ej1-xa').textContent = xa.toFixed(1);
    document.getElementById('svg-ej1-xv').textContent = xv.toFixed(1);
    document.getElementById('svg-ej1-dx').textContent = ea.toFixed(3);

    // Step formulas & badges
    document.getElementById('box-ej1-ea').innerHTML = `\\[ E_a = |x_v - x_a| = |${xv} - ${xa}| = ${ea.toFixed(4)} \\text{ cm} \\]`;
    document.getElementById('badge-ej1-ea').innerHTML = `\\( E_a = ${ea.toFixed(4)} \\text{ cm} \\)`;

    document.getElementById('box-ej1-er').innerHTML = `\\[ E_r(\\%) = \\frac{E_a}{|x_v|} \\times 100\\% = \\frac{${ea.toFixed(4)}}{${xv}} \\times 100\\% = ${er.toFixed(4)}\\% \\]`;
    document.getElementById('badge-ej1-er').innerHTML = `\\( E_r(\\%) = ${er.toFixed(4)}\\% \\)`;

    document.getElementById('box-ej1-da').innerHTML = `\\[ \\Delta A \\approx |A'(x_v)| \\cdot \\Delta x = |2 \\times ${xv}| \\times ${ea.toFixed(4)} = ${(2 * xv).toFixed(2)} \\times ${ea.toFixed(4)} = ${da.toFixed(4)} \\text{ cm}^2 \\]`;
    document.getElementById('badge-ej1-da').innerHTML = `\\( \\Delta A = ${da.toFixed(4)} \\text{ cm}^2 \\)`;

    document.getElementById('val-ej1-areal').textContent = areal.toFixed(4);
    document.getElementById('box-ej1-era').innerHTML = `\\[ E_r(A)(\\%) = \\frac{\\Delta A}{A} \\times 100\\% = \\frac{${da.toFixed(4)}}{${areal.toFixed(4)}} \\times 100\\% = ${era.toFixed(4)}\\% \\]`;
    document.getElementById('badge-ej1-era').innerHTML = `\\( E_r(A)(\\%) = ${era.toFixed(4)}\\% \\)`;

    document.getElementById('val-ej1-era-disp').textContent = era.toFixed(2);
    document.getElementById('val-ej1-er-disp').textContent = er.toFixed(2);

    // Update Chart 1
    if (chartEj1) {
        chartEj1.data.datasets[0].data = [parseFloat(ea.toFixed(4)), parseFloat(er.toFixed(4))];
        chartEj1.data.datasets[1].data = [parseFloat(da.toFixed(4)), parseFloat(era.toFixed(4))];
        chartEj1.update();
    }

    triggerMathJax();
}

/* ---------- RECALC EJERCICIO 2 ---------- */
function recalcEj2() {
    const x = parseFloat(document.getElementById('inp-ej2-x').value) || 0;
    const a = parseFloat(document.getElementById('inp-ej2-a').value) || 0;

    const ereal = Math.exp(x);
    const deltaX = x - a;
    const p1 = Math.exp(a) * (1 + deltaX);
    const p2 = Math.exp(a) * (1 + deltaX + Math.pow(deltaX, 2) / 2);

    const eaP1 = Math.abs(ereal - p1);
    const erP1 = (eaP1 / ereal) * 100;
    const eaP2 = Math.abs(ereal - p2);
    const erP2 = (eaP2 / ereal) * 100;
    const lagrange = (ereal / 6) * Math.pow(Math.abs(deltaX), 3);

    // Statement displays
    document.getElementById('disp-ej2-a').textContent = a;
    const exHtml = `\\( e^{${x}} \\)`;
    const elEx = document.getElementById('disp-ej2-ex'); if (elEx) elEx.innerHTML = exHtml;
    const elEx2 = document.getElementById('disp-ej2-ex2'); if (elEx2) elEx2.innerHTML = exHtml;
    const elEx3 = document.getElementById('disp-ej2-ex3'); if (elEx3) elEx3.innerHTML = exHtml;
    const elRange = document.getElementById('disp-ej2-range'); if (elRange) elRange.innerHTML = `\\( \\xi \\in (0, ${x}) \\)`;
    const elP2x = document.getElementById('disp-ej2-p2x'); if (elP2x) elP2x.innerHTML = `\\( P_2(${x}) \\)`;


    // Step formulas & badges
    document.getElementById('box-ej2-p1-eval').innerHTML = `\\[ P_1(${x}) = 1 + ${x} = ${p1.toFixed(5)} \\]`;
    document.getElementById('box-ej2-p2-eval').innerHTML = `\\[ P_2(${x}) = 1 + ${x} + \\frac{(${x})^2}{2} = 1 + ${x} + ${(Math.pow(x,2)/2).toFixed(5)} = ${p2.toFixed(5)} \\]`;
    document.getElementById('badge-ej2-ereal').innerHTML = `\\( e^{${x}} = ${ereal.toFixed(7)} \\)`;

    document.getElementById('box-ej2-p1-err').innerHTML = `\\[ E_a(P_1) = |e^{${x}} - P_1(${x})| = |${ereal.toFixed(5)} - ${p1.toFixed(5)}| = ${eaP1.toFixed(5)} \\] \\[ E_r(P_1) = \\frac{${eaP1.toFixed(5)}}{${ereal.toFixed(5)}} \\times 100\\% = ${erP1.toFixed(4)}\\% \\]`;
    document.getElementById('box-ej2-p2-err').innerHTML = `\\[ E_a(P_2) = |e^{${x}} - P_2(${x})| = |${ereal.toFixed(5)} - ${p2.toFixed(5)}| = ${eaP2.toFixed(5)} \\] \\[ E_r(P_2) = \\frac{${eaP2.toFixed(5)}}{${ereal.toFixed(5)}} \\times 100\\% = ${erP2.toFixed(4)}\\% \\]`;

    document.getElementById('tbl-ej2-p1-val').textContent = p1.toFixed(5);
    document.getElementById('tbl-ej2-p1-ea').textContent = eaP1.toFixed(5);
    document.getElementById('tbl-ej2-p1-er').textContent = `${erP1.toFixed(4)}%`;
    document.getElementById('tbl-ej2-p2-val').textContent = p2.toFixed(5);
    document.getElementById('tbl-ej2-p2-ea').textContent = eaP2.toFixed(5);
    document.getElementById('tbl-ej2-p2-er').textContent = `${erP2.toFixed(4)}%`;

    document.getElementById('box-ej2-lagrange-eval').innerHTML = `\\[ |R_2(${x})| \\leq \\frac{e^{${x}}}{3!} \\cdot (${x})^3 = \\frac{${ereal.toFixed(5)}}{6} \\times ${Math.pow(x,3).toFixed(5)} = ${lagrange.toFixed(6)} \\]`;
    document.getElementById('badge-ej2-lagrange').innerHTML = `\\( |R_2| \\leq ${lagrange.toFixed(6)} \\)`;

    document.getElementById('val-ej2-ea-disp').textContent = eaP2.toFixed(5);
    document.getElementById('val-ej2-lagrange-disp').textContent = lagrange.toFixed(6);

    // Update Chart 2
    if (chartEj2) {
        const xVals = [];
        const yExp = [];
        const yP1Arr = [];
        const yP2Arr = [];
        const minX = Math.min(-0.5, x - 0.5);
        const maxX = Math.max(1.5, x + 0.5);
        const step = (maxX - minX) / 100;

        for (let ix = minX; ix <= maxX; ix += step) {
            xVals.push(ix.toFixed(2));
            yExp.push(Math.exp(ix));
            yP1Arr.push(1 + ix);
            yP2Arr.push(1 + ix + (ix * ix) / 2);
        }

        chartEj2.data.labels = xVals;
        chartEj2.data.datasets[0].data = yExp;
        chartEj2.data.datasets[1].data = yP1Arr;
        chartEj2.data.datasets[2].data = yP2Arr;
        chartEj2.update();
    }

    // Update Chart 3
    if (chartEj2Errors) {
        chartEj2Errors.data.datasets[0].data = [
            parseFloat(eaP1.toFixed(5)),
            parseFloat(eaP2.toFixed(5)),
            parseFloat(lagrange.toFixed(6))
        ];
        chartEj2Errors.update();
    }

    triggerMathJax();
}

/* ---------- RECALC EJERCICIO 3 ---------- */
function recalcEj3() {
    const L = parseFloat(document.getElementById('inp-ej3-L').value) || 1.000;
    const dL = parseFloat(document.getElementById('inp-ej3-dL').value) || 0.002;
    const T = parseFloat(document.getElementById('inp-ej3-T').value) || 2.006;
    const dT = parseFloat(document.getElementById('inp-ej3-dT').value) || 0.004;
    const greal = parseFloat(document.getElementById('inp-ej3-greal').value) || 9.8;

    const pi2 = Math.PI * Math.PI;
    const gexp = (4 * pi2 * L) / (T * T);
    const ea = Math.abs(greal - gexp);
    const er = (ea / greal) * 100;

    const dgl = (4 * pi2) / (T * T);
    const dgt = -(8 * pi2 * L) / Math.pow(T, 3);
    const deltag = Math.abs(dgl) * dL + Math.abs(dgt) * dT;

    // Taylor around T0 = 2.0
    const T0 = 2.0;
    const gT0 = (4 * pi2 * L) / (T0 * T0);
    const dgT0 = -(8 * pi2 * L) / Math.pow(T0, 3);
    const taylorVal = gT0 + dgT0 * (T - T0);

    // Statement displays
    document.getElementById('disp-ej3-L').textContent = L.toFixed(3);
    document.getElementById('disp-ej3-dL').textContent = dL.toFixed(3);
    document.getElementById('disp-ej3-T').textContent = T.toFixed(3);
    document.getElementById('disp-ej3-dT').textContent = dT.toFixed(3);
    document.getElementById('disp-ej3-greal').textContent = greal;

    document.getElementById('svg-ej3-L').textContent = L.toFixed(3);
    document.getElementById('svg-ej3-T').textContent = T.toFixed(3);

    // Step formulas
    document.getElementById('box-ej3-gexp').innerHTML = `\\[ g_{exp} = \\frac{4\\pi^2 (${L})}{(${T})^2} = \\frac{${(4*pi2*L).toFixed(4)}}{${(T*T).toFixed(4)}} = ${gexp.toFixed(5)} \\text{ m/s}^2 \\]`;
    document.getElementById('badge-ej3-gexp').innerHTML = `\\( g_{exp} = ${gexp.toFixed(5)} \\text{ m/s}^2 \\)`;

    document.getElementById('box-ej3-errors').innerHTML = `\\[ E_a = |g_{real} - g_{exp}| = |${greal} - ${gexp.toFixed(5)}| = ${ea.toFixed(5)} \\text{ m/s}^2 \\] \\[ E_r(\\%) = \\frac{${ea.toFixed(5)}}{${greal}} \\times 100\\% = ${er.toFixed(4)}\\% \\]`;

    document.getElementById('box-ej3-dgl').innerHTML = `\\[ \\frac{\\partial g}{\\partial L} = \\frac{4\\pi^2}{(${T})^2} = \\frac{39.4784}{${(T*T).toFixed(4)}} = ${dgl.toFixed(4)} \\text{ s}^{-2} \\]`;
    document.getElementById('box-ej3-dgt').innerHTML = `\\[ \\frac{\\partial g}{\\partial T} = -\\frac{8\\pi^2 (${L})}{(${T})^3} = -\\frac{${(8*pi2*L).toFixed(4)}}{${(Math.pow(T,3)).toFixed(4)}} = ${dgt.toFixed(4)} \\text{ m/s}^3 \\]`;

    document.getElementById('box-ej3-deltag').innerHTML = `\\[ \\Delta g = |${dgl.toFixed(4)}| \\times (${dL}) + |${dgt.toFixed(4)}| \\times (${dT}) = ${deltag.toFixed(5)} \\text{ m/s}^2 \\]`;
    document.getElementById('badge-ej3-deltag').innerHTML = `\\( \\Delta g = ${deltag.toFixed(5)} \\text{ m/s}^2 \\)`;

    document.getElementById('val-ej3-ea-disp').textContent = ea.toFixed(5);
    document.getElementById('val-ej3-deltag-disp').textContent = deltag.toFixed(5);

    const verdictEl = document.getElementById('val-ej3-coherence-verdict');
    if (verdictEl) {
        if (deltag >= ea) {
            verdictEl.innerHTML = `<strong>Conclusión de coherencia:</strong> Como <strong>\\( \\Delta g (${deltag.toFixed(5)}) \\geq E_a (${ea.toFixed(5)}) \\)</strong>, la discrepancia observada se encuentra dentro del margen de error instrumental. ¡El resultado experimental es plenamente coherente!`;
        } else {
            verdictEl.innerHTML = `<strong>Conclusión de coherencia:</strong> Como <strong>\\( \\Delta g (${deltag.toFixed(5)}) < E_a (${ea.toFixed(5)}) \\)</strong>, la discrepancia observada supera la incertidumbre estimada, lo que sugiere errores adicionales no contemplados.`;
        }
    }

    document.getElementById('box-ej3-taylor-eval').innerHTML = `\\[ g(2) = \\pi^2 (${L}) = ${gT0.toFixed(5)} \\text{ m/s}^2, \\quad g'(2) = -\\pi^2 (${L}) = ${dgT0.toFixed(5)} \\text{ m/s}^3 \\]`;
    document.getElementById('box-ej3-taylor-poly').innerHTML = `\\[ P_1(${T}) = ${gT0.toFixed(5)} + (${dgT0.toFixed(5)})(${T} - 2) = ${taylorVal.toFixed(5)} \\text{ m/s}^2 \\]`;
    document.getElementById('badge-ej3-taylor').innerHTML = `\\( P_1(${T}) \\approx ${taylorVal.toFixed(4)} \\text{ m/s}^2 \\)`;

    document.getElementById('val-ej3-gexp-disp').textContent = gexp.toFixed(5);
    document.getElementById('val-ej3-taylor-disp').textContent = taylorVal.toFixed(5);

    // Update Chart 4
    if (chartEj3) {
        const tVals = [];
        const yGrealArr = [];
        const yTaylorArr = [];
        const minT = Math.min(1.7, T - 0.3);
        const maxT = Math.max(2.3, T + 0.3);
        const stepT = (maxT - minT) / 100;

        for (let t = minT; t <= maxT; t += stepT) {
            tVals.push(t.toFixed(3));
            yGrealArr.push((4 * pi2 * L) / (t * t));
            yTaylorArr.push(gT0 + dgT0 * (t - 2));
        }

        chartEj3.data.labels = tVals;
        chartEj3.data.datasets[0].data = yGrealArr;
        chartEj3.data.datasets[1].data = yTaylorArr;
        chartEj3.update();
    }

    // Update Chart 5
    if (chartEj3Errors) {
        chartEj3Errors.data.datasets[0].data = [
            parseFloat(ea.toFixed(5)),
            parseFloat(deltag.toFixed(5))
        ];
        chartEj3Errors.update();
    }

    triggerMathJax();
}

/* ================================================
   INITIALIZE CHARTS
   ================================================ */
function initCharts() {
    Chart.defaults.color = '#94a3b8';
    Chart.defaults.font.family = "'Inter', sans-serif";
    Chart.defaults.font.size = 13;
    Chart.defaults.plugins.legend.labels.usePointStyle = true;
    Chart.defaults.plugins.legend.labels.padding = 16;

    createChartEj1();
    createChartEj2();
    createChartEj2Errors();
    createChartEj3();
    createChartEj3Errors();
}

function createChartEj1() {
    const ctx = document.getElementById('chart-ej1');
    if (!ctx) return;
    chartEj1 = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Error Absoluto', 'Error Relativo (%)'],
            datasets: [
                {
                    label: 'Medida del Lado',
                    data: [0.1, 0.8],
                    backgroundColor: 'rgba(129, 140, 248, 0.7)',
                    borderColor: '#818cf8',
                    borderWidth: 2,
                    borderRadius: 8,
                    barPercentage: 0.6,
                },
                {
                    label: 'Área Propagada',
                    data: [2.5, 1.6],
                    backgroundColor: 'rgba(52, 211, 153, 0.7)',
                    borderColor: '#34d399',
                    borderWidth: 2,
                    borderRadius: 8,
                    barPercentage: 0.6,
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                tooltip: {
                    backgroundColor: 'rgba(15, 23, 42, 0.95)',
                    padding: 12,
                    cornerRadius: 8,
                    borderColor: 'rgba(148, 163, 184, 0.15)',
                    borderWidth: 1,
                },
                legend: { position: 'top' }
            },
            scales: {
                x: { grid: { color: 'rgba(148, 163, 184, 0.08)' } },
                y: { grid: { color: 'rgba(148, 163, 184, 0.08)' }, beginAtZero: true }
            }
        }
    });
}

function createChartEj2() {
    const ctx = document.getElementById('chart-ej2');
    if (!ctx) return;

    const xValues = [];
    const yExp = [];
    const yP1 = [];
    const yP2 = [];

    for (let x = -0.5; x <= 1.5; x += 0.02) {
        xValues.push(x.toFixed(2));
        yExp.push(Math.exp(x));
        yP1.push(1 + x);
        yP2.push(1 + x + (x * x) / 2);
    }

    chartEj2 = new Chart(ctx, {
        type: 'line',
        data: {
            labels: xValues,
            datasets: [
                {
                    label: 'eˣ (real)',
                    data: yExp,
                    borderColor: '#f43f5e',
                    borderWidth: 3,
                    pointRadius: 0,
                    fill: false,
                    tension: 0.4,
                },
                {
                    label: 'P₁(x) = 1 + x',
                    data: yP1,
                    borderColor: '#38bdf8',
                    borderWidth: 2,
                    pointRadius: 0,
                    borderDash: [6, 3],
                    fill: false,
                    tension: 0,
                },
                {
                    label: 'P₂(x) = 1 + x + x²/2',
                    data: yP2,
                    borderColor: '#34d399',
                    borderWidth: 2,
                    pointRadius: 0,
                    borderDash: [10, 4],
                    fill: false,
                    tension: 0.4,
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            plugins: {
                tooltip: {
                    backgroundColor: 'rgba(15, 23, 42, 0.95)',
                    padding: 12,
                    cornerRadius: 8,
                    borderColor: 'rgba(148, 163, 184, 0.15)',
                    borderWidth: 1,
                    callbacks: { title: (items) => `x = ${items[0].label}` }
                },
                legend: { position: 'top' }
            },
            scales: {
                x: { grid: { color: 'rgba(148, 163, 184, 0.06)' } },
                y: { grid: { color: 'rgba(148, 163, 184, 0.06)' } }
            }
        }
    });
}

function createChartEj2Errors() {
    const ctx = document.getElementById('chart-ej2-errors');
    if (!ctx) return;
    chartEj2Errors = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Error Abs. P₁', 'Error Abs. P₂', 'Cota Lagrange (P₂)'],
            datasets: [{
                label: 'Valor',
                data: [0.04986, 0.00486, 0.006074],
                backgroundColor: ['rgba(56, 189, 248, 0.7)', 'rgba(52, 211, 153, 0.7)', 'rgba(251, 191, 36, 0.7)'],
                borderColor: ['#38bdf8', '#34d399', '#fbbf24'],
                borderWidth: 2,
                borderRadius: 8,
                barPercentage: 0.5,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                x: { grid: { color: 'rgba(148, 163, 184, 0.08)' } },
                y: { grid: { color: 'rgba(148, 163, 184, 0.08)' }, beginAtZero: true }
            }
        }
    });
}

function createChartEj3() {
    const ctx = document.getElementById('chart-ej3');
    if (!ctx) return;

    const tValues = [];
    const yGreal = [];
    const yTaylor = [];
    const pi2 = Math.PI * Math.PI;

    for (let t = 1.7; t <= 2.3; t += 0.005) {
        tValues.push(t.toFixed(3));
        yGreal.push((4 * pi2) / (t * t));
        yTaylor.push(pi2 + (-pi2) * (t - 2));
    }

    chartEj3 = new Chart(ctx, {
        type: 'line',
        data: {
            labels: tValues,
            datasets: [
                {
                    label: 'g(T) = 4π²/T² (exacta)',
                    data: yGreal,
                    borderColor: '#f43f5e',
                    borderWidth: 3,
                    pointRadius: 0,
                    fill: false,
                    tension: 0.4,
                },
                {
                    label: 'P₁(T) = π² − π²(T − 2)',
                    data: yTaylor,
                    borderColor: '#818cf8',
                    borderWidth: 2,
                    pointRadius: 0,
                    borderDash: [8, 4],
                    fill: false,
                    tension: 0,
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            plugins: { legend: { position: 'top' } },
            scales: {
                x: { grid: { color: 'rgba(148, 163, 184, 0.06)' } },
                y: { grid: { color: 'rgba(148, 163, 184, 0.06)' } }
            }
        }
    });
}

function createChartEj3Errors() {
    const ctx = document.getElementById('chart-ej3-errors');
    if (!ctx) return;
    chartEj3Errors = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Discrepancia real |g_real − g_exp|', 'Incertidumbre propagada Δg'],
            datasets: [{
                label: 'Valor (m/s²)',
                data: [0.01060, 0.05875],
                backgroundColor: ['rgba(244, 63, 94, 0.7)', 'rgba(52, 211, 153, 0.7)'],
                borderColor: ['#f43f5e', '#34d399'],
                borderWidth: 2,
                borderRadius: 8,
                barPercentage: 0.45,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            indexAxis: 'y',
            plugins: { legend: { display: false } },
            scales: {
                x: { grid: { color: 'rgba(148, 163, 184, 0.08)' }, beginAtZero: true },
                y: { grid: { color: 'rgba(148, 163, 184, 0.08)' } }
            }
        }
    });
}
