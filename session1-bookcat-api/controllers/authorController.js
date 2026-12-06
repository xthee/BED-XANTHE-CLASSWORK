const authorModel = require('../models/authorModel');

async function getAllAuthors(req, res) {
    try {
        const authors = await authorModel.getAllAuthors();

        res.json(authors);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}
async function getAuthorById(req, res) {
    try {
        const id = req.params.id;

        const result = await authorModel.getAuthorById(id);

        if (result.length === 0) {
            return res.status(404).json({ message: 'Author not found' });
        }

        res.json(result[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}
async function createAuthor(req, res) {
    try {
        const { id, name } = req.body;

        const author = await authorModel.createAuthor(id, name);

        res.status(201).json(author);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}
async function updateAuthor(req, res) {
    try {
        const id = req.params.id;
        const { name } = req.body;

        const rowsAffected = await authorModel.updateAuthor(id, name);

        if (rowsAffected === 0) {
            return res.status(404).json({ message: 'Author not found' });
        }

        res.json({
            id: id,
            name: name
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}
async function deleteAuthor(req, res) {
    try {
        const id = req.params.id;

        const rowsAffected = await authorModel.deleteAuthor(id);

        if (rowsAffected === 0) {
            return res.status(404).json({ message: 'Author not found' });
        }

        res.status(204).send();
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

module.exports = {
    getAllAuthors,
    getAuthorById,
    createAuthor,
    updateAuthor,
    deleteAuthor
};