const express = require('express');
const router = express.Router();
const CustomerController = require('../controller/CustomerController');


router.get('/', CustomerController.getAllCustomers);
router.get('/get-one/:id', CustomerController.getCustomerById);
router.post('/create', CustomerController.createNewCustomer);
router.put('/update/:id', CustomerController.updateCustomer);
router.delete('/delete/:id', CustomerController.deleteCustomer);

module.exports = router;