# Ghostwire
![alt text](image.png)

Ghostwire is an anonymous messaging platform built with Next.js where people can send messages to existing users without revealing their identity.

Users sign up, verify their account, and get a public profile link. Anyone with that link can send anonymous messages. The recipient can choose whether to accept incoming messages and can manage messages from their dashboard.

## Core Idea
- Anonymous senders can message registered users.
- Recipients control whether they want to receive messages.
- Messages are displayed only to the account owner in their dashboard.

## Main Features
- Secure sign-up with verification flow.
- Username availability check during onboarding.
- Public user message page at `/u/[username]`.
- Anonymous message submission to existing users.
- Recipient dashboard to view and delete messages.
- Message acceptance toggle (open or closed inbox).
- Authenticated access for private user actions.

## Product Flow
1. A new user creates an account on the sign-up page.
2. The user verifies their identity using the verification flow.
3. After verification, they can sign in and access their dashboard.
4. The user shares their public Ghostwire link: `/u/<username>`.
5. A visitor opens that link and writes an anonymous message.
6. Ghostwire checks that the target user exists and is accepting messages.
7. If accepted, the message is saved and becomes visible in the recipient's dashboard.
8. The recipient can review or delete messages at any time.

## Technical Overview
- Framework: Next.js (App Router) + TypeScript
- Authentication: NextAuth
- Validation: Zod schemas
- Data storage: MongoDB (via shared DB connection helper)
- Email: Verification email support through Resend

## API Areas (High Level)
- Auth and session handling under `/api/auth/...`
- Sign-up and verification under `/api/sign-up` and `/api/verify-code`
- Username checks under `/api/check-username-unique`
- Anonymous messaging under `/api/send-message`
- Message retrieval and deletion under `/api/get-messages` and `/api/delete-message`
- Message acceptance preferences under `/api/accept-messages`

## Getting Started
Install dependencies and run locally:

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Environment Notes

Create a `.env.local` file with the values required by your auth, database, and email providers (for example: NextAuth, MongoDB, and Resend keys).

## Scripts

- `npm run dev` - start development server
- `npm run build` - build production app
- `npm run start` - run production server
- `npm run lint` - run lint checks
