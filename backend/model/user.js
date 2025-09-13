const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const userSchema = new Schema({
    username:{
        type : String,
        required : true,
        unique:true
    },
    email:{
        type : String,
        required : true,
        unique:true,
    },
    password : {
        type : String,
        required : true,
    },
    role : {
        type : String,
        enum : ["admin","player"],
        default : "player"
    },
    team : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Team",
    },
    isBanned : {
        type : Boolean,
        default: false
    }
},{ timestamps: true });

module.exports = mongoose.model("User",userSchema);