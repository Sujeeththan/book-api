import Book from "../models/Book.js";

export const getAllBooks = async (req,res) => {
    try {
        const books = await Book.find()
        res.status(200).json(books)
    } catch (error) {
        res.error.status(500).json({error:error.Message})
    }
};

export const getBookById = async (req,res) => {
    try {
        const book = await Book.findById(req.params.id)
    } catch (error) {
        
    }
}

export const createBook = async (req,res) => {
    try {
        
    } catch (error) {
        
    }
}

export const deleteBook = async (req,res) => {
    try {
        
    } catch (error) {
        
    }
}