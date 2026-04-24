const express = require('express'); 
const router = express.Router(); 
const produtoController = require('../controller/produtoControllers');

router.get('/', produtoController.getProduto); 
 
router.get('/buscar', produtoController.buscarProduto);
 
router.post('/', produtoController.createProduto); 
 

router.put('/:id', produtoController.updateProduto); 
 

router.delete('/:id', produtoController.deleteProduto); 
 
module.exports = router;