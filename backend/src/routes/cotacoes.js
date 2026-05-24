const express = require('express');
const router = express.Router();
const { getCotacaoTicker } = require('../controllers/acoesController');

router.get('/:ticker', getCotacaoTicker);

module.exports = router;
