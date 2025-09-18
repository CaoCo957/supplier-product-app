const Product = require('../models/Product');
const Supplier = require('../models/Supplier');

exports.index = async (req, res) => {
  const { q, supplier } = req.query;
  const filter = {};
  if (q) filter.name = new RegExp(q, 'i');
  if (supplier) filter.supplierId = supplier;

  const products = await Product.find(filter).populate('supplierId').sort({ createdAt: -1 });
  const suppliers = await Supplier.find();
  res.render('products/index', { products, suppliers, q: q || '', supplier: supplier || '' });
};

exports.newForm = async (req, res) => {
  const suppliers = await Supplier.find();
  res.render('products/new', { suppliers });
};

exports.create = async (req, res) => {
  await Product.create(req.body);
  res.redirect('/products');
};

exports.editForm = async (req, res) => {
  const product = await Product.findById(req.params.id);
  const suppliers = await Supplier.find();
  res.render('products/edit', { product, suppliers });
};

exports.update = async (req, res) => {
  await Product.findByIdAndUpdate(req.params.id, req.body);
  res.redirect('/products');
};

exports.delete = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.redirect('/products');
};
