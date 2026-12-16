import mongoose from "mongoose";
// user properties >> username , email password
import bcrypt from "bcryptjs";
const UserSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, "email is required"],
      trim: true,
      lowercase: true,
      Math: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        "Please enter a valid email address",
      ],
      unique: ["Email is Already Exists"],
    },
    name: {
      type: String,
      required: [true, "name is required"],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minLength: [6, "password most be more then 6 characture"],
      // select: false,
    },
    systemUser: {
      type: Boolean,
      default: false,
      immutable: true,
      select: false,
    },
  },
  { timestamps: true },
);

UserSchema.pre("save", async function (next) {
  if (!this.isModified("password")) {
    return next;
  }
  const hash = await bcrypt.hash(this.password, 10);
  this.password = hash;
  return next;
});

UserSchema.methods.comparePassword = async function (password) {
  return await bcrypt.compare(password, this.password);
};

const userModel = mongoose.model("user", UserSchema);
export default userModel;
