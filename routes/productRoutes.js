const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { requireLogin } = require('../utils/auth');

router.get('/', productController.index);
router.get('/new', requireLogin, productController.newForm);
router.post('/', requireLogin, productController.create);
router.get('/edit/:id', requireLogin, productController.editForm);
router.put('/:id', requireLogin, productController.update);
router.delete('/:id', requireLogin, productController.delete);

module.exports = router;
