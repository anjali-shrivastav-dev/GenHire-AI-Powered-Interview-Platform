import { useContext } from "react";
import { AuthContext } from "../auth.context";
import { login, register, logout } from "../services/auth.api.js";

export const useAuth = () => {

    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used inside AuthProvider");
    }

    const { user, setUser, loading, setLoading } = context;

    const handleLogin = async ({ email, password }) => {

        setLoading(true);

        try {

            const data = await login({ email, password });

            sessionStorage.removeItem("guestSession");

            setUser(data.user);

        } catch (error) {

            throw new Error(
                error.response?.data?.message ||
                error.message ||
                "Login failed"
            );

        } finally {

            setLoading(false);

        }
    };

    const handleRegister = async ({ username, email, password }) => {

        setLoading(true);

        try {

            const data = await register({ username, email, password });

            sessionStorage.removeItem("guestSession");

            setUser(data.user);

        } catch (error) {

            throw new Error(
                error.response?.data?.message ||
                error.message ||
                "Registration failed"
            );

        } finally {

            setLoading(false);

        }
    };

    const handleLogout = async () => {

        setLoading(true);

        try {

            await logout();

            sessionStorage.removeItem("guestSession");

            setUser(null);

        } catch (error) {

            throw new Error(
                error.response?.data?.message ||
                error.message ||
                "Logout failed"
            );

        } finally {

            setLoading(false);

        }
    };

    const handleStartGuest = () => {

        sessionStorage.setItem("guestSession", "true");

        setUser({
            id: "guest",
            username: "Guest",
            isGuest: true
        });

    };

    return {
        user,
        loading,
        handleRegister,
        handleLogin,
        handleLogout,
        handleStartGuest
    };
};