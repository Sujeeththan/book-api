import mongoose from 'mongoose';

const bookSchema = new mongoose.Schema({
  title: { 
    type: String, 
    required:true, 
    default: 'hahaha',
   },

  author: {
     type: String,
      required:true,
     },

  genre:{
    type: String,
     required:true,
    },

  publishedYear: {
     type: Number,
      min:1000,
    },

  price: {
     type:Number,
      min:0 ,
    },

  inStock: {
    type:Boolean,
      default: true,
    },

});

export default mongoose.model('book', bookSchema);