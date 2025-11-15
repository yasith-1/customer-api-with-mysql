const mysql = require('mysql2/promise');
require('dotenv').config();

const dbConfig = {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
}

class Customer {
    static async create(data) {
        const con = mysql.createConnection(dbConfig);
        const [result] = (await con).execute("INSERT INTO customers (name,address,salary) VALUES(?,?,?)", [data.name, data.address, data.salary]);
        (await con).end();
        console.log(...data);
        return { id: result.insertId, ...data };
    }

    static async findAll() {
        const con = mysql.createConnection(dbConfig);
        const [rows] = (await con).execute("SELECT * FROM customers");
        (await con).end();
        return rows;
    }

    static async findById(id) {
        const con = mysql.createConnection(dbConfig);
        const [rows] = (await con).execute("SELECT * FROM customers WHERE id=?", [id]);
        (await con).end();
        return rows[0];
    }

    static async update(id, data) {
        const con = mysql.createConnection(dbConfig);
        const [result] = (await con).execute("UPDATE customers SET name=?,address=?,salary=? WHERE id=?", [data.name, data.address, data.salary, id]);
        (await con).end();
        return result.affectedRows ? { id, ...data } : null;
    }

    static async delete(id) {
        const con = mysql.createConnection(dbConfig);
        const [result] = (await con).execute("DELETE FROM customers WHERE id=?", [id]);
        (await con).end();
        return result.affectedRows ? true : null;
    }
}

module.exports = Customer;
