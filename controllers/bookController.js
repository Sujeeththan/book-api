import Book from "../models/Book.js";

export const getAllBooks = async (req,res) => {
    try {
        const books = await Book.find()
        res.status(200).json(books)
    } catch (error) {
        res.error.status(500).json({error:error.Message})
    }
};