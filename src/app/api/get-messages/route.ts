import { getServerSession } from 'next-auth/next';
import { authOptions } from '../auth/[...nextauth]/options';
import dbConnect from '@/src/lib/dbConnect';
import UserModel from '@/src/model/User';
import { User } from 'next-auth';
import mongoose from 'mongoose';

export async function GET(request: Request) {
  await dbConnect();
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    return Response.json(
      { success: false, message: 'Not authenticated' },
      { status: 401 }
    );
  }
  const user: User = session.user;
    const userId = new mongoose.Types.ObjectId(user._id);
    console.log(`Fetching messages for user ID: ${userId}`);

  try {
    const foundUser = await UserModel.aggregate([
      { $match: { _id: userId } },
      { $unwind: { path: '$messages', preserveNullAndEmptyArrays: true } },
      { $sort: { 'messages.createdAt': -1 } },
      { $group: { _id: '$_id', messages: { $push: '$messages' } } },
      {
        $project: {
          messages: {
            $filter: {
              input: '$messages',
              as: 'message',
              cond: { $ne: ['$$message', null] },
            },
          },
        },
      },
    ]);

    console.log('Found user with messages:', foundUser);

    if (!foundUser || foundUser.length === 0) {
      return Response.json(
        { success: false, message: 'User not found' },
        { status: 404 }
      );
    }

    return Response.json(
      {
        success: true,
        messages: foundUser[0].messages,
      },
      { status: 200 }
    );
}catch(error) {
    console.error('Error retrieving user:', error);
    return Response.json(
      { success: false, message: 'Error retrieving user' },
      { status: 500 }
    );
}
}