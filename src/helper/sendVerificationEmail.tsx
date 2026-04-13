import { ApiResponse } from '@/src/types/ApiResponse';
import emailjs from '@emailjs/nodejs';


export async function sendVerificationEmail(
    email:string, 
    username: string, 
    verificationCode: string): Promise<ApiResponse> {
  const serviceId = process.env.EMAILJS_SERVICE_ID;
  const templateId = process.env.EMAILJS_TEMPLATE_ID;
  const publicKey = process.env.EMAILJS_PUBLIC_KEY;
  const privateKey = process.env.EMAILJS_PRIVATE_KEY;

  if (!serviceId || !templateId || !publicKey || !privateKey) {
    return { success: false, message: 'Email service is not configured correctly' };
  }

  try {
    await emailjs.send(
      serviceId,
      templateId,
      {
        to_email: email,
        to_name: username,
        verification_code: verificationCode,
        app_name: 'Ghostwire',
      },
      {
        publicKey,
        privateKey,
      }
    );

    return { success: true, message: 'Verification email sent successfully' };
  } catch (error) {
    console.error('EmailJS send failed:', error);
    return { success: false, message: 'Failed to send verification email' };
  }
}
