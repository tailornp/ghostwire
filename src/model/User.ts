import { match } from "assert";
import mongoose, {Document, Mongoose, Schema} from "mongoose";


export interface Message extends Document {
    message: string,
    createdAt: Date,
}

const MessageSchema: Schema = new Schema({
    message: {type: String, required: true},
    createdAt: {type: Date, default: Date.now}
})

export interface User extends Document {
   username: string,
   password: string,
   email: string,
   createdAt: Date,
   updatedAt: Date,
   verifyCode: string,
   verificationCodeExpires: Date,
   isAcceptingMessage: boolean,
   isVerified: boolean,
   messages: Message[]
}

const UserSchema: Schema = new Schema({
    username: {type: String, required: [true, "Username is required"], unique: true, trim: true},
    password: {type: String, required: true},
    email: {type: String, required: [true, "Email is required"], unique: true, match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,'Please use a valid email address']},
    createdAt: {type: Date, default: Date.now},
    updatedAt: {type: Date, default: Date.now},
    verifyCode: {type: String, required: [true, "Verification code is required"]},
    verificationCodeExpires: {type: Date},
    isAcceptingMessage: {type: Boolean, default: true},
    messages: {type: [MessageSchema], default: []},
    isVerified: {type: Boolean, default: false}
})

const UserModal = (mongoose.models.user as mongoose.Model<User>) || mongoose.model<User>("User", UserSchema) 

export default UserModal;