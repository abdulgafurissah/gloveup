'use server'

import { stripe } from "@/lib/stripe/server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export async function createSubscriptionSession(priceId: string) {
    const origin = (await headers()).get('origin') || 'http://localhost:3000';

    // Mock Fallback
    if (!process.env.STRIPE_SECRET_KEY || process.env.STRIPE_SECRET_KEY.includes('placeholder')) {
        console.warn("Stripe Secret Key missing or placeholder - Simulating Subscription");
        await new Promise(resolve => setTimeout(resolve, 1500));
        redirect(`${origin}/membership/success?session_id=mock_sub_123`);
    }

    // In real app, we would get the user Customer ID from Supabase here
    const customerId = undefined; // Create new customer if undefined

    try {
        const session = await stripe.checkout.sessions.create({
            mode: 'subscription',
            line_items: [
                {
                    price: priceId,
                    quantity: 1
                }
            ],
            success_url: (`${origin}/membership/success?session_id={CHECKOUT_SESSION_ID}`),
            cancel_url: (`${origin}/membership`),
        });

        if (session.url) {
            redirect(session.url);
        }
    } catch (error: any) {
        if (error.digest?.includes('NEXT_REDIRECT')) throw error;
        throw new Error("Failed to create subscription session");
    }
}
