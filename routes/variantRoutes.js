const express = require('express');
const { createVariant, getVariants, getVariant, updateVariant, deleteVariant } = require('../controllers/variantController');
const router = express.Router();

router.post('/addvariant', createVariant);
router.get('/getallvariants', getVariants);
router.get('/getvariant/:id', getVariant);
router.put('/editvariant/:id', updateVariant);
router.put('/deletevariant/:id', deleteVariant);

module.exports = router;