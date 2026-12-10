import { Link, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export const AdminLayout = () => {
    const { logout } = useAuth();

    return (
        <div className="admin-layout">
            <header style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "1rem 2rem",
                backgroundColor: "#f8a5c2",
                color: "#4a152c"
            }}>
                <h2 style={{ margin: 0 }}>Panel Administrador · mi-ki</h2>
                <nav style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
                    <Link to="/" style={{ color: "#4a152c", fontWeight: "600", textDecoration: "none" }}>
                        Ver tienda
                    </Link>
                    <button
                        onClick={logout}
                        style={{
                            padding: "0.4rem 0.9rem",
                            borderRadius: "6px",
                            border: "none",
                            backgroundColor: "#b8326a",
                            color: "#fff",
                            fontWeight: "600",
                            cursor: "pointer"
                        }}
                    >
                        Cerrar sesión
                    </button>
                </nav>
            </header>
            <main>
                <Outlet />
            </main>
        </div>
    );
};