require('dotenv').config();

const express = require('express');
const sql = require('mssql');
const app = express();
app.use(express.json());
const bookCopyController = require('./controllers/bookCopyController');
const bookController = require('./controllers/bookController');

const dbConfig = require('./dbConfig');

app.get('/', (req, res) => {
    res.send('Welcome to the Book Category API');
});

app.get('/categories', (req, res) => {
    res.json([
        { id: 1, name: 'Fiction' },
        { id: 2, name: 'Non-Fiction' },
        { id: 3, name: 'Biography' }
    ]);
});

app.get('/about', (req, res) => {
    res.send('This API was created by a BED student. It provides information about different book categories.');
});

app.get('/db-test', async (req, res) => {
    try {
        const pool = await sql.connect(dbConfig);

        const result = await pool.request()
            .query('SELECT COUNT(*) AS Total FROM Author');

        await pool.close();

        res.json({
            connected: true,
            authors: result.recordset[0].Total
        });
    } catch (err) {
        res.status(500).json({
            connected: false,
            error: err.message
        });
    }
});

app.get('/authors', async (req, res) => {
    try {
        const pool = await sql.connect(dbConfig);

        const result = await pool.request()
            .query('SELECT * FROM Author');

        await pool.close();

        res.json(result.recordset);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/authors/:id', async (req, res) => {
    try {
        const pool = await sql.connect(dbConfig);

        const result = await pool.request()
            .input('id', sql.Int, req.params.id)
            .query('SELECT * FROM Author WHERE AuthorID = @id');

        await pool.close();

        if (result.recordset.length === 0) {
            return res.status(404).json({ message: 'Author not found' });
        }

        res.json(result.recordset[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/authors', async (req, res) => {
    try {
        const pool = await sql.connect(dbConfig);

        const result = await pool.request()
            .input('id', sql.Int, req.body.id)
            .input('name', sql.VarChar, req.body.name)
            .query('INSERT INTO Author (AuthorID, Name) VALUES (@id, @name)');

        await pool.close();

        res.status(201).json({
            id: req.body.id,
            name: req.body.name
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.put('/authors/:id', async (req, res) => {
    try {
        const pool = await sql.connect(dbConfig);

        const result = await pool.request()
            .input('id', sql.Int, req.params.id)
            .input('name', sql.VarChar, req.body.name)
            .query('UPDATE Author SET Name = @name WHERE AuthorID = @id');

        await pool.close();

        if (result.rowsAffected[0] === 0) {
            return res.status(404).json({ message: 'Author not found' });
        }

        res.json({
            id: req.params.id,
            name: req.body.name
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.delete('/authors/:id', async (req, res) => {
    try {
        const pool = await sql.connect(dbConfig);

        const result = await pool.request()
            .input('id', sql.Int, req.params.id)
            .query('DELETE FROM Author WHERE AuthorID = @id');

        await pool.close();

        if (result.rowsAffected[0] === 0) {
            return res.status(404).json({ message: 'Author not found' });
        }

        res.status(204).send();
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// Book routes
app.get('/books', bookController.getAllBooks);

app.get('/books/:isbn', bookController.getBookByIsbn);

app.post('/books', bookController.createBook);

// Book Copies routes
app.get('/books/:isbn/copies/:copyNo', bookCopyController.getCopy);

app.put('/books/:isbn/copies/:copyNo', bookCopyController.updateRate);

app.delete('/books/:isbn/copies/:copyNo', bookCopyController.deleteCopy);

app.put('/books/:isbn/copies/:copyNo/rent', bookCopyController.rentCopy);

app.put('/books/:isbn/copies/:copyNo/return', bookCopyController.returnCopy);

app.listen(3000, () => {
    console.log('Listening on port 3000');
});