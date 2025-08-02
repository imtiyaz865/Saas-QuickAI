import { clerkClient } from "@clerk/express";

// Middleware for check UserID and plan
// This middleware checks if the user has a premium plan and retrieves their free usage data.

export const auth = async (req, res, next) => {
    try {
        const { userId, has } = await req.auth;
        const hasPremiumPlan = await has({ plan: 'elite' });

        const user = await clerkClient.users.getUser(userId);

        if (!hasPremiumPlan && user.privateMetadata.free_usage) {
            req.free_usage = user.privateMetadata.free_usage;
        } else {
            await clerkClient.users.updateUserMetadata(userId, {
                privateMetadata: {
                    free_usage: 0
                }
            });
            req.free_usage = 0;
        }

        req.plan = hasPremiumPlan ? 'elite' : 'free';
        next();

    } catch (error) {
        res.json({
            success: false,
            message: error.message
        });
    }
}