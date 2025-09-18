const express = require('express');
const router = express.Router();
const supplierController = require('../controllers/supplierController');
const { requireLogin } = require('../utils/auth');

router.get('/', supplierController.index);
router.get('/new', requireLogin, supplierController.newForm);
router.post('/', requireLogin, supplierController.create);
router.get('/edit/:id', requireLogin, supplierController.editForm);
router.put('/:id', requireLogin, supplierController.update);
router.delete('/:id', requireLogin, supplierController.delete);

module.exports = router;
