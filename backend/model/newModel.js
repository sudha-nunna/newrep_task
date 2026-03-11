const mongoose=require('mongoose');
const useSchema=mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    message:{
        type:String,
        required:true
    
    }

})
module.exports=mongoose.model(useSchema)