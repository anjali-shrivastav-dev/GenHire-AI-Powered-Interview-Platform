import { useEffect, useState } from "react";
import { AuthContext } from "./auth.context.js";
import { getMe } from "./services/auth.api.js";

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const getAndSetUser = async () => {

            try {

                const data = await getMe();

                setUser(data.user);

            } catch (error) {

                console.log("Auth Error:", error);

                const guestSession = sessionStorage.getItem("guestSession");

                setUser(
                    guestSession
                        ? {
                            id: "guest",
                            username: "Guest",
                            isGuest: true
                        }
                        : null
                );

            } finally {

                setLoading(false);

            }
        };

        getAndSetUser();

    }, []);

    return (
        <AuthContext.Provider
            value={{
                user,
                setUser,
                loading,
                setLoading
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};