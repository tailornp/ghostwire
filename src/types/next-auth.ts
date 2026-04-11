import 'next-auth';
import { DefaultSession } from 'next-auth';
import { DefaultJWT } from 'next-auth/jwt';

declare module 'next-auth/jwt' {
  interface JWT extends DefaultJWT {
    _id: string;
    username?: string;
    isVerified?: boolean;
    isAcceptingMessage?: boolean;
    email?: string;
  }
}

declare module 'next-auth' {
  interface User{
    _id: string;
    username?: string | undefined;
    email?: string | undefined;
    isVerified?: boolean | undefined;
    isAcceptingMessage?: boolean | undefined;
  }

  interface Session {
    user: User & DefaultSession['user'];
  }
}