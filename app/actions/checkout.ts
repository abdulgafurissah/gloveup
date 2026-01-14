'use server'

import { stripe } from "@/lib/stripe/server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export async function createCheckoutSession(items: { name: string; price: number; quantity: number, image: string }[]) {
    const origin = (await headers()).get('origin') || 'http://localhost:3000';

    // If no API key is present or is placeholder, simulate a delay and redirect to success
    if (!process.env.STRIPE_SECRET_KEY || process.env.STRIPE_SECRET_KEY.includes('placeholder')) {
        console.warn("Stripe Secret Key missing or placeholder - Simulating Checkout");
        await new Promise(resolve => setTimeout(resolve, 1500));
        redirect(`${origin}/shop/success?session_id=mock_session_123`);
    }

    const lineItems = items.map(item => ({
        price_data: {
            currency: 'usd',
            product_data: {
                name: item.name,
                images: [item.image],
            },
            unit_amount: Math.round(item.price * 100), // cents
        },
        quantity: item.quantity,
    }));

    try {
        const session = await stripe.checkout.sessions.create({
            mode: 'payment',
            line_items: lineItems,
            success_url: `${origin}/shop/success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${origin}/shop/cart`,
        });

        if (session.url) {
            redirect(session.url);
        }
    } catch (error: any) {
        if (error.digest?.includes('NEXT_REDIRECT')) {
            throw error;
        }
        console.error("Stripe Error:", error);
        throw new Error("Failed to create checkout session");
    }
}
