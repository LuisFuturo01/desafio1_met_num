/* ================================================
   APP.JS — Desafío Integrador Cálculo I
   Interactive charts, scroll animations, particles
   ================================================ */

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initScrollAnimations();
    initStickyNav();
    initModal();
    initCharts();
});

/* ================================================
   FLOATING PARTICLES (Hero background)
   ================================================ */
function initParticles() {
    const container = document.getElementById('particles');
    if (!container) return;

    const PARTICLE_COUNT = 40;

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

    // Add the keyframes
    const style = document.createElement('style');
    style.textContent = `
        @keyframes particleFloat {
            0%   { transform: translate(0, 0) scale(1); opacity: 0.3; }
            50%  { transform: translate(${rand(-30, 30)}px, ${rand(-40, 40)}px) scale(1.3); opacity: 0.7; }
            100% { transform: translate(${rand(-20, 20)}px, ${rand(-30, 30)}px) scale(0.8); opacity: 0.2; }
        }
    `;
    document.head.appendChild(style);
}

function rand(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

/* ================================================
   SCROLL ANIMATIONS (Intersection Observer)
   ================================================ */
function initScrollAnimations() {
    const steps = document.querySelectorAll('.step');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    steps.forEach(step => observer.observe(step));
}

/* ================================================
   STICKY NAV — Active state tracking
   ================================================ */
function initStickyNav() {
    const nav = document.getElementById('stickyNav');
    const links = document.querySelectorAll('.nav-sticky__link');
    const sections = document.querySelectorAll('.exercise');

    // Scroll-based class
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }

        // Active section
        let current = '';
        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            if (rect.top <= 150 && rect.bottom > 150) {
                current = section.id;
            }
        });

        links.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-target') === current) {
                link.classList.add('active');
            }
        });
    });
}

/* ================================================
   MODAL — Open / Close Integrantes
   ================================================ */
function initModal() {
    const overlay = document.getElementById('modalOverlay');
    const btnFab = document.getElementById('btnIntegrantesFab');
    const btnHero = document.getElementById('btnIntegrantesHero');
    const btnClose = document.getElementById('btnCloseModal');

    if (!overlay) return;

    function openModal() {
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Open triggers
    if (btnFab) btnFab.addEventListener('click', openModal);
    if (btnHero) btnHero.addEventListener('click', openModal);

    // Close triggers
    if (btnClose) btnClose.addEventListener('click', closeModal);

    // Click outside modal to close
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal();
    });

    // Escape key to close
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && overlay.classList.contains('active')) {
            closeModal();
        }
    });
}

/* ================================================
   CHART.JS — All Interactive Charts
   ================================================ */
function initCharts() {
    // Global chart defaults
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

/* ---------- EJERCICIO 1: Comparación de Errores ---------- */
function createChartEj1() {
    const ctx = document.getElementById('chart-ej1');
    if (!ctx) return;

    new Chart(ctx, {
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
                    titleFont: { weight: '600' },
                    padding: 12,
                    cornerRadius: 8,
                    borderColor: 'rgba(148, 163, 184, 0.15)',
                    borderWidth: 1,
                },
                legend: {
                    position: 'top',
                }
            },
            scales: {
                x: {
                    grid: { color: 'rgba(148, 163, 184, 0.08)' },
                },
                y: {
                    grid: { color: 'rgba(148, 163, 184, 0.08)' },
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Valor',
                        color: '#94a3b8',
                    }
                }
            }
        }
    });
}

/* ---------- EJERCICIO 2: e^x vs P1 vs P2 ---------- */
function createChartEj2() {
    const ctx = document.getElementById('chart-ej2');
    if (!ctx) return;

    // Generate data points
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

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: xValues,
            datasets: [
                {
                    label: 'eˣ (real)',
                    data: yExp,
                    borderColor: '#f43f5e',
                    backgroundColor: 'rgba(244, 63, 94, 0.08)',
                    borderWidth: 3,
                    pointRadius: 0,
                    fill: false,
                    tension: 0.4,
                },
                {
                    label: 'P₁(x) = 1 + x',
                    data: yP1,
                    borderColor: '#38bdf8',
                    backgroundColor: 'rgba(56, 189, 248, 0.08)',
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
                    backgroundColor: 'rgba(52, 211, 153, 0.08)',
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
            interaction: {
                mode: 'index',
                intersect: false,
            },
            plugins: {
                tooltip: {
                    backgroundColor: 'rgba(15, 23, 42, 0.95)',
                    padding: 12,
                    cornerRadius: 8,
                    borderColor: 'rgba(148, 163, 184, 0.15)',
                    borderWidth: 1,
                    callbacks: {
                        title: (items) => `x = ${items[0].label}`,
                    }
                },
                legend: { position: 'top' },
                annotation: {
                    annotations: {
                        line1: {
                            type: 'line',
                            xMin: '0.30',
                            xMax: '0.30',
                            borderColor: 'rgba(251, 191, 36, 0.5)',
                            borderWidth: 2,
                            borderDash: [5, 5],
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: { color: 'rgba(148, 163, 184, 0.06)' },
                    ticks: {
                        maxTicksLimit: 10,
                        callback: function(value, index) {
                            const v = parseFloat(this.getLabelForValue(value));
                            if (v % 0.5 === 0 || v === 0.3) return v;
                            return null;
                        }
                    },
                    title: { display: true, text: 'x', color: '#94a3b8' }
                },
                y: {
                    grid: { color: 'rgba(148, 163, 184, 0.06)' },
                    title: { display: true, text: 'f(x)', color: '#94a3b8' }
                }
            }
        }
    });
}

/* ---------- EJERCICIO 2: Error bars comparison ---------- */
function createChartEj2Errors() {
    const ctx = document.getElementById('chart-ej2-errors');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Error Abs. P₁', 'Error Abs. P₂', 'Cota Lagrange (P₂)'],
            datasets: [{
                label: 'Valor',
                data: [0.04986, 0.00486, 0.006074],
                backgroundColor: [
                    'rgba(56, 189, 248, 0.7)',
                    'rgba(52, 211, 153, 0.7)',
                    'rgba(251, 191, 36, 0.7)',
                ],
                borderColor: [
                    '#38bdf8',
                    '#34d399',
                    '#fbbf24',
                ],
                borderWidth: 2,
                borderRadius: 8,
                barPercentage: 0.5,
            }]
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
                legend: { display: false },
            },
            scales: {
                x: {
                    grid: { color: 'rgba(148, 163, 184, 0.08)' },
                },
                y: {
                    grid: { color: 'rgba(148, 163, 184, 0.08)' },
                    beginAtZero: true,
                    title: { display: true, text: 'Error', color: '#94a3b8' }
                }
            }
        }
    });
}

/* ---------- EJERCICIO 3: g(T) vs Taylor ---------- */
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

    new Chart(ctx, {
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
            interaction: {
                mode: 'index',
                intersect: false,
            },
            plugins: {
                tooltip: {
                    backgroundColor: 'rgba(15, 23, 42, 0.95)',
                    padding: 12,
                    cornerRadius: 8,
                    borderColor: 'rgba(148, 163, 184, 0.15)',
                    borderWidth: 1,
                    callbacks: {
                        title: (items) => `T = ${items[0].label} s`,
                        label: (item) => `${item.dataset.label}: ${parseFloat(item.raw).toFixed(4)} m/s²`,
                    }
                },
                legend: { position: 'top' },
            },
            scales: {
                x: {
                    grid: { color: 'rgba(148, 163, 184, 0.06)' },
                    ticks: {
                        maxTicksLimit: 8,
                        callback: function(value, index) {
                            const v = parseFloat(this.getLabelForValue(value));
                            if (Math.abs(v % 0.1) < 0.003 || Math.abs(v - 2.006) < 0.003) return v.toFixed(1);
                            return null;
                        }
                    },
                    title: { display: true, text: 'T (s)', color: '#94a3b8' }
                },
                y: {
                    grid: { color: 'rgba(148, 163, 184, 0.06)' },
                    title: { display: true, text: 'g (m/s²)', color: '#94a3b8' }
                }
            }
        }
    });
}

/* ---------- EJERCICIO 3: Discrepancia vs Incertidumbre ---------- */
function createChartEj3Errors() {
    const ctx = document.getElementById('chart-ej3-errors');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Discrepancia real |g_real − g_exp|', 'Incertidumbre propagada Δg'],
            datasets: [{
                label: 'Valor (m/s²)',
                data: [0.01060, 0.05875],
                backgroundColor: [
                    'rgba(244, 63, 94, 0.7)',
                    'rgba(52, 211, 153, 0.7)',
                ],
                borderColor: [
                    '#f43f5e',
                    '#34d399',
                ],
                borderWidth: 2,
                borderRadius: 8,
                barPercentage: 0.45,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            indexAxis: 'y',
            plugins: {
                tooltip: {
                    backgroundColor: 'rgba(15, 23, 42, 0.95)',
                    padding: 12,
                    cornerRadius: 8,
                    borderColor: 'rgba(148, 163, 184, 0.15)',
                    borderWidth: 1,
                    callbacks: {
                        label: (item) => `${item.raw.toFixed(5)} m/s²`
                    }
                },
                legend: { display: false },
            },
            scales: {
                x: {
                    grid: { color: 'rgba(148, 163, 184, 0.08)' },
                    beginAtZero: true,
                    title: { display: true, text: 'm/s²', color: '#94a3b8' }
                },
                y: {
                    grid: { color: 'rgba(148, 163, 184, 0.08)' },
                }
            }
        }
    });
}
