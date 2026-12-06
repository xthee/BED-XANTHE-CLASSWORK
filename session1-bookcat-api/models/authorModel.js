const sql = require('mssql');
const dbConfig = require('../dbConfig');

async function getAllAuthors() {
    let pool;

    try {
        pool = await sql.connect(dbConfig);

        const result = await pool.request()
            .query('SELECT * FROM Author');

        return result.recordset;
    } finally {
        if (pool) await pool.close();
    }
}
async function getAuthorById(id) {
    let pool;

    try {
        pool = await sql.connect(dbConfig);

        const result = await pool.request()
            .input('id', sql.Int, id)
            .query('SELECT * FROM Author WHERE AuthorID = @id');

        return result.recordset;
    } finally {
        if (pool) await pool.close();
    }
}
async function createAuthor(id, name) {
    let pool;

    try {
        pool = await sql.connect(dbConfig);

        await pool.request()
            .input('id', sql.Int, id)
            .input('name', sql.VarChar, name)
            .query('INSERT INTO Author (AuthorID, Name) VALUES (@id, @name)');

        return { id, name };
    } finally {
        if (pool) await pool.close();
    }
}
async function updateAuthor(id, name) {
    let pool;

    try {
        pool = await sql.connect(dbConfig);

        const result = await pool.request()
            .input('id', sql.Int, id)
            .input('name', sql.VarChar, name)
            .query('UPDATE Author SET Name = @name WHERE AuthorID = @id');

        return result.rowsAffected[0];
    } finally {
        if (pool) await pool.close();
    }
}
async function deleteAuthor(id) {
    let pool;

    try {
        pool = await sql.connect(dbConfig);

        const result = await pool.request()
            .input('id', sql.Int, id)
            .query('DELETE FROM Author WHERE AuthorID = @id');

        return result.rowsAffected[0];
    } finally {
        if (pool) await pool.close();
    }
}

module.exports = {
    getAllAuthors,
    getAuthorById,
    createAuthor,
    updateAuthor,
    deleteAuthor
};