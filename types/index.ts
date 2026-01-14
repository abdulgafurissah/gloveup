export type Profile = {
    id: string;
    full_name: string | null;
    email: string | null;
    role: 'member' | 'coach' | 'admin';
    belt_rank: string | null;
    avatar_url: string | null;
    created_at: string;
};

export type MembershipPlan = {
    id: string;
    name: string;
    description: string | null;
    price: number;
    interval: 'month' | 'year';
    stripe_price_id: string | null;
    active: boolean;
};

export type Subscription = {
    id: string;
    user_id: string;
    plan_id: string;
    status: 'active' | 'past_due' | 'canceled' | 'trialing';
    current_period_end: string | null;
    stripe_subscription_id: string | null;
    created_at: string;
};

export type GymClass = {
    id: string;
    title: string;
    description: string | null;
    instructor_id: string | null;
    start_time: string;
    end_time: string;
    capacity: number;
    type: 'boxing' | 'muay_thai' | 'bjj' | 'conditioning';
    created_at: string;
    instructor?: Profile; // Joined
};

export type Booking = {
    id: string;
    user_id: string;
    class_id: string;
    status: 'confirmed' | 'canceled' | 'waitlist';
    created_at: string;
    class?: GymClass; // Joined
};

export type Product = {
    id: string;
    name: string;
    description: string | null;
    price: number;
    stock: number;
    category: string | null;
    images: string[];
    active: boolean;
    stripe_product_id: string | null;
};

export type Order = {
    id: string;
    user_id: string | null;
    total: number;
    status: 'pending' | 'paid' | 'shipped' | 'completed' | 'canceled';
    stripe_session_id: string | null;
    address: any;
    created_at: string;
    items?: OrderItem[];
};

export type OrderItem = {
    id: string;
    order_id: string;
    product_id: string;
    quantity: number;
    price_at_purchase: number;
    product?: Product;
};
