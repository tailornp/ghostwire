import {resend} from '@/src/lib/resend';
import VerificationEmail  from '@/src/email/verificationEmail';
import { ApiResponse } from '@/src/types/ApiResponse';


export async function sendVerificationEmail(
    email:string, 
    username: string, 
    verificationCode: string): Promise<ApiResponse> {
      console.log(`Preparing to send verification email to ${email} with code ${verificationCode}`);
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