const mongoose = require('mongoose');

const acaoSchema = new mongoose.Schema({
  ticker: {
    type: String,
    required: true,
    uppercase: true,
    trim: true
  },
  empresa: {
    type: String,
    required: true,
    trim: true
  },
  dataCompra: {
    type: Date,
    required: true
  },
  quantidade: {
    type: Number,
    required: true,
    min: 1
  },
  precoCompra: {
    type: Number,
    required: true,
    min: 0
  },
  mercado: {
    type: String,
    default: 'NASDAQ',
    trim: true
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual: valor total da aquisição
acaoSchema.virtual('totalAquisicao').get(function () {
  return this.quantidade * this.precoCompra;
});

module.exports = mongoose.model('Acao', acaoSchema);
