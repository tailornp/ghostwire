import {resend} from '../lib/resend.js';
import VerificationEmail  from '../email/verificationEmail.js';
import { ApiResponse } from '../types/ApiResponse.js';


export async function sendVerificationEmail(
    email:string, 
    username: string, 
    verificationCode: string): Promise<ApiResponse> {
  try {
    await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: email,
      subject: 'Your Verification Code - Ghostwire',
      react: VerificationEmail({ username, otp: verificationCode }),
    });
    return { success: true, message: 'Verification email sent successfully' };
  } catch (error) {
    return { success: false, message: 'Failed to send verification email' };
  }
}