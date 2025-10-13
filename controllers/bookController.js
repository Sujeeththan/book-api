import Book from "../models/Book.js";

export const getAllBooks = async (req,res) => {
    try {
        const books = await Book.find()
        res.status(200).json(books)
    } catch (error) {
        res.status(500).json({error:error.Message})
    }
};

export const getBookById = async (req,res) => {
    try {
        const book = await Book.findById(req.params.id)
        if(!book) {
        res.status(404).json({Message:'Book Not Found'})
        }
        res.status(200).json(book)
    } catch (error) {
       if(error._id === 'CastError') {
       return res.status(500).json({Message:"Invalid Book ID Format"})
       }
       
    }
};

export const createBook = async (req,res) => {
    try {
        const newBook = new Book(req.body)
        const savedBook = await newBook.save()
      if(!newBook){
        return res.status(404).json({Message:"Book Not Createdc"})
      }
        res.json({Message: "Book Create Successfully", book: savedBook})
    } catch (error) {
        res.status(500).json({error:error})
    }
};

export const updateBook = async (req,res) => {
   try {
     const id = req.params.id;
        const book = await Book.findOne({_id:id});
        if(!book) {
            return res.status(404).json({Message: "Book Not Update"});
        }

        const bookUpdate = await Book.findByIdAndUpdate(id, req.body)
        res.status(201).json({Message:"Book Update Successfully", Book:bookUpdate})
   } catch (error) {
     res.status(500).json({error:error})
   }
};


export const deleteBook = async (req,res) => {
      try {
          const book = await Book.findByIdAndDelete(req.params.id)
          if(!book) {
            return res.status(404).json({Message:"Book Not Found"})
          }
        res.json({Message:"Book Deleed Successfully"})
      } catch (error) {
        res.json({error:error})
      }
};