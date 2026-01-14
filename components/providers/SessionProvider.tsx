"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { User, Session } from "@supabase/supabase-js";
import { useRouter } from "next/navigation";

type SessionContextType = {
    user: User | null;
    session: Session | null;
    isLoading: boolean;
};

const SessionContext = createContext<SessionContextType>({
    user: null,
    session: null,
    isLoading: true,
});

export const useSession = () => useContext(SessionContext);

export function SessionProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [session, setSession] = useState<Session | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const supabase = createClient();

        const initSession = async () => {
            const { data: { session: currentSession } } = await supabase.auth.getSession();
            setSession(currentSession);
            setUser(currentSession?.user ?? null);
            setIsLoading(false);
        };

        initSession();

        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            (event, newSession) => {
                setSession(newSession);
                setUser(newSession?.user ?? null);
                setIsLoading(false);

                // Optional: refresh router on sign in/out to trigger server component updates
                if (event === 'SIGNED_IN' || event === 'SIGNED_OUT') {
                    router.refresh();
                }
            }
        );

        return () => subscription.unsubscribe();
    }, [router]);

    return (
        <SessionContext.Provider value={{ user, session, isLoading }}>
            {children}
        </SessionContext.Provider>
    );
}
