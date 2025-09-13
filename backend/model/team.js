const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const teamSchema = new Schema({
    teamName: { type: String, required: true, unique: true },
    owner: { type: Schema.Types.ObjectId, ref: "User", required: true },
    players: [{ type: Schema.Types.ObjectId, ref: "Player" }],
    league: { type: Schema.Types.ObjectId, ref: "League" },
    points: { type: Number, default: 0 },
    subs: { type: Number, default: 2 },
    value: { type: Number, default: 0 }
}, { timestamps: true })

module.exports = mongoose.model("Team", teamSchema);