import dbConnect from "@/src/lib/dbConnect";
import User from "@/src/model/User";
import bcrypt from "bcryptjs";
import { sendVerificationEmail } from "@/src/helper/sendVerificationEmail";
import { Message } from "@/src/model/User";

export async function POST(request: Request) {
  await dbConnect();
  try {
    const { username, email, password } = await request.json(); 

    const existingUserVerifiedByUsername = await User.findOne({ username: username, isVerified: true });

    if (existingUserVerifiedByUsername) {
      return new Response(
        JSON.stringify({ success: false, message: "Username already in use" }),
        { status: 400 }
      );
    }       

    const existingUserVerifiedByEmail = await User.findOne({ email: email, isVerified: true });
    const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
 
    if (existingUserVerifiedByEmail) {
        if(existingUserVerifiedByEmail.isVerified){
            return new Response(
        JSON.stringify({ success: false, message: "Email already in use" }),
        { status: 400 }
      );
        } else {
            const hashPassword = await bcrypt.hash(password, 10);
            const expirationTime = new Date(Date.now() + 15 * 60 * 1000);
            existingUserVerifiedByEmail.password = hashPassword;
            existingUserVerifiedByEmail.verifyCode = verificationCode;
            existingUserVerifiedByEmail.verificationCodeExpires = expirationTime;
            await existingUserVerifiedByEmail.save();
        }

      
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const expirationTime = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes from now
    const newUser = new User({
        username,
        email,
        password: hashedPassword,
        verifyCode: verificationCode,
        verificationCodeExpires: expirationTime,
        isVerified: false,
        isAcceptingMessage: true,
        messages: [] as Message[],
    });
    await newUser.save();
   
  const emailResponse =  await sendVerificationEmail(email, username, verificationCode);

  if(emailResponse.success){
    return new Response(
      JSON.stringify({ success: true, message: "User registered successfully. Verification email sent." }),
      { status: 201 }
    );
  } else {
    return new Response(
      JSON.stringify({ success: false, message: emailResponse.message }),
      { status: 500 }
    );
  }
}catch (error) {
    console.error("Error during sign-up:", error);
    return new Response(
      JSON.stringify({ success: false, message: "Error registering user" }),
      { status: 500 }
    );
  }
}

