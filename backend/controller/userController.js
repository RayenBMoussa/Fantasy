const User = require("../model/user")
const getUsers = async (req, res) => {
    try {
        const users = await User.find({ role: 'player' });
        res.json(users);
    } catch (error) {
        res.status(500).json({error : "error fetching the users"});
    }
}

module.exports = {getUsers};