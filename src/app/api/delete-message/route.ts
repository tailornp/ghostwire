import dbConnect from '@/src/lib/dbConnect';
import UserModel from '@/src/model/User';
import mongoose from 'mongoose';

export async function DELETE(request: Request) {
	await dbConnect();

	try {
		const { searchParams } = new URL(request.url);
		let messageId = searchParams.get('messageId');
		let userId = searchParams.get('userId');

		if (!messageId || !userId) {
			try {
				const body = await request.json();
				messageId = body?.messageId;
				userId = body?.userId;
			} catch {
				// No JSON body present; keep params-based values.
			}
		}
        console.log(`Received request to delete message with ID: ${messageId} for user ID: ${userId}`);

		if (!userId || !messageId) {
			return Response.json(
				{
					success: false,
					message: 'userId and messageId are required',
				},
				{ status: 400 }
			);
		}

		if (
			!mongoose.Types.ObjectId.isValid(userId) ||
			!mongoose.Types.ObjectId.isValid(messageId)
		) {
			return Response.json(
				{
					success: false,
					message: 'Invalid userId or messageId',
				},
				{ status: 400 }
			);
		}

		const updatedUser = await UserModel.findOneAndUpdate(
			{
				_id: new mongoose.Types.ObjectId(userId),
				'messages._id': new mongoose.Types.ObjectId(messageId),
			},
			{
				$pull: {
					messages: { _id: new mongoose.Types.ObjectId(messageId) },
				},
			},
			{ new: true }
		);

		if (!updatedUser) {
			return Response.json(
				{
					success: false,
					message: 'User or message not found',
				},
				{ status: 404 }
			);
		}

		return Response.json(
			{
				success: true,
				message: 'Message deleted successfully',
			},
			{ status: 200 }
		);
	} catch (error) {
		console.error('Error deleting message:', error);
		return Response.json(
			{
				success: false,
				message: 'Error deleting message',
			},
			{ status: 500 }
		);
	}
}
