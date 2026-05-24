const express = require('express');
const router = express.Router();
const {
  getAcoes,
  getAcaoById,
  createAcao,
  importAcoes,
  updateAcao,
  deleteAcao,
  getCotacaoTicker
} = require('../controllers/acoesController');

// Carteira
router.get('/', getAcoes);
router.get('/:id', getAcaoById);
router.post('/', createAcao);
router.post('/import', importAcoes);
router.put('/:id', updateAcao);
router.delete('/:id', deleteAcao);

module.exports = router;
