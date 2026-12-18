// Proste sprawdzanie danych formularzy po stronie serwera

// Pole wypelnione (nie same spacje)
const filled = (v) => typeof v === 'string' && v.trim() !== '';
const isEmail = (v) => typeof v === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const inRange = (v, min, max) => Number.isInteger(Number(v)) && Number(v) >= min && Number(v) <= max;

// Komunikat bledu; "Wroc" cofa do formularza, przegladarka zachowuje wpisane dane
function sendInvalid(res, message) {
    const t = res.locals.t || ((s) => s);
    res.status(400).send(`<!DOCTYPE html><html lang="${res.locals.lang || 'pl'}"><head><meta charset="UTF-8"><title>${t('Invalid form data')}</title>
        <link href="/css/bootstrap.min.css" rel="stylesheet"></head>
        <body class="bg-light d-flex align-items-center justify-content-center" style="min-height:100vh;">
            <div class="text-center p-5 bg-white rounded shadow-sm" style="max-width:480px;">
                <h2 class="mb-3">${t('Invalid form data')}</h2>
                <p class="text-muted mb-4">${t(message)}</p>
                <button onclick="history.back()" class="btn btn-danger">${t('Go back')}</button>
            </div>
        </body></html>`);
}

module.exports = { filled, isEmail, inRange, sendInvalid };
