// Wybor jezyka portalu (PL/EN), zapamietany w sesji
const pl = require('./locales/pl.json');

const LANGS = ['pl', 'en'];
const DEFAULT_LANG = 'pl';

module.exports = (req, res, next) => {
    // ?lang=pl|en zmienia jezyk
    if (LANGS.includes(req.query.lang)) req.session.lang = req.query.lang;
    const lang = req.session.lang || DEFAULT_LANG;

    res.locals.lang = lang;
    // Tlumaczenie napisu ze slownika (brak = oryginal)
    res.locals.t = (text) => (lang === 'pl' && text != null && pl[text] !== undefined) ? pl[text] : text;
    // Pole z bazy: kolumna *_en, gdy brak - polska
    res.locals.tr = (row, field) => (lang === 'en' && row[field + '_en']) ? row[field + '_en'] : row[field];
    next();
};
