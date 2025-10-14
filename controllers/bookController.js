import Book from "../models/Book.js";

export const getAllBooks = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;    
    const limit = parseInt(req.query.limit) || 5;  
    const skip = (page - 1) * limit;  
    const books = await Book.find().skip(skip).limit(limit);
    const totalBooks = await Book.countDocuments();

    res.status(200).json({
      totalBooks,                  
      currentPage: page,          
      totalPages: Math.ceil(totalBooks / limit), 
      books,                       
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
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
        return res.status(404).json({Message:"Book Not Created"})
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
        res.status(201).json({Message:"Book Update Successfully", book:bookUpdate})
   } catch (error) {
     res.status(500).json({error:error})
   }
};


export const deleteBook = async (req, res) => {
    try {
        const book = await Book.findByIdAndDelete(req.params.id);

        if (!book) {
            return res.status(404).json({
                success: false,
                error: 'Book already deleted'
            });
        }

        res.json({
            success: true,
            message: 'Book deleted successfully'
        });
    } catch (error) {
        if (error.title === 'CastError') {
            return res.status(400).json({
                success: false,
                error: 'Invalid Book ID format'
            });
        }
        res.status(500).json({
            success: false,
            error: 'Failed to delete book'
        });
    }
};