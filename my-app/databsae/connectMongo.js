import mongoose from "mongoose";

const connectMongoo = async () => mongoose.connect(process.env.MONGO_DB);

export default connectMongoo;
