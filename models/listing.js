const mongoose=require("mongoose");
const Schema=mongoose.Schema;

const listingSchema=new Schema({

    title:{
        type:String,
        required:true,
    },
    description:String,
    // image:{
    //     type:String,
    //     default:"https://images.unsplash.com/photo-1444492417251-9c84a5fa18e0?q=80&w=1035&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            
    //     set:(v)=>v===""?"https://images.unsplash.com/photo-1444492417251-9c84a5fa18e0?q=80&w=1035&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D":v, //setting defaault vave of image by ternary operater
    // },

  
  image: {
    type: { // Define the image field as an Object with nested properties
      url: String,
      filename: String,
    },
    // You might also want to set a default value in case it's missing
    default: {
      url: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHRyYXZlbHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
      filename: "listingimage",
    }
  },
  // ...

    price:Number,
    location:String,
    country:String,
    
});

const Listing=mongoose.model("Listing", listingSchema);
module.exports=Listing;  