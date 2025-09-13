const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const leagueSchema = new Schema({
    leagueName : {
        type : String,
        required : true
    },
    createdBy : {
        type : mongoose.Types.ObjectId,
        ref : "User"
    },
    isPrivate:{
        type : Boolean,
        default : false
    },
    code : {
        type : Number
    },
    teams : [{
        type : mongoose.Types.ObjectId,
        ref : "Team",
    }]

},{timestamps:true});

module.exports = mongoose.model("League",leagueSchema);