// import mongose from "mongoose";

// function connectToDB() {
//   try {
//     mongose.connect(`${process.env.MONGO_URI}`);
//     console.log("DB Connected Successfully");
//   } catch (error) {
//     console.log("Mongoose Connect Error ", error);
//     process.exit(1);
//   }
// }

// export default connectToDB;

import mongoose from "mongoose";

async function connectToDB() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is missing from .env file");
    }

    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected Successfully");

    return mongoose.connection;
  } catch (error) {
    console.error("MongoDB Connection Error:", error.message);
    process.exit(1);
  }
}

export default connectToDB;
