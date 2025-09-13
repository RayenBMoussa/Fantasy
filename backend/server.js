// server/server.js
const app = require('./app');
const mongoose = require('mongoose');

const PORT = process.env.PORT || 5000;

const startServ = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("Connected to DB !!!");

    app.listen(PORT, () => {
      console.log(`Express server listening on port ${PORT}`);
    });
  } catch (error) {
    console.error("failed to connect to database", error.message);
  }
}

startServ();
