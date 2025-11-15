const customer = require('../model/Customer');

const getAllCustomers = async (req, res) => {
    const customers = await customer.findAll();
    res.status(200).json({ data: customers });
};

const getCustomerById = async (req, res) => {
    const requestedId = parseInt(req.params.id);
    const foundCustomer = await customer.findById(requestedId);

    if (!foundCustomer) {
        return res.status(404).json({ message: "Customer not found ..." });
    }

    res.status(200).json({ data: foundCustomer });
};

const createNewCustomer = async (req, res) => {
    const requestedCustomer = req.body;

    if (!requestedCustomer || !requestedCustomer.name) {
        return res.status(400).json({ message: "Bad Request: check data again..." });
    }

    const createdCustomer = await customer.create(requestedCustomer);
    res.status(201).json({ data: createdCustomer });
};

const updateCustomer = async (req, res) => {
    const requestedId = parseInt(req.params.id);
    const updatedCustomer = await customer.update(requestedId, req.body);

    if (!updatedCustomer) {
        return res.status(404).json({ message: "Customer not found ..." });
    }

    res.status(200).json({ data: updatedCustomer });
};

const deleteCustomer = async (req, res) => {
    const requestedId = parseInt(req.params.id);
    const deletedCustomer = await customer.delete(requestedId);

    if (!deletedCustomer) {
        return res.status(404).json({ message: "Customer not found ..." });
    }

    res.status(200).json({ message: "Customer deleted successfully", data: deletedCustomer });
};

module.exports = {
    getAllCustomers,
    getCustomerById,
    createNewCustomer,
    updateCustomer,
    deleteCustomer,
};
