import { Route, Routes } from "react-router-dom";
import "./App.css";
import { AuthProvider } from "./context/AuthContext";
import { PublicLayout } from "./layouts/PublicLayout";
import { AdminLayout } from "./layouts/AdminLayout";
import { ProtectedRoute } from "./components/ProtectedRoute/ProtectedRoute";
import { ItemListContainer } from "./components/ItemListContainer/ItemListContainer";
import { ItemDetailContainer } from "./components/ItemDetailContainer/ItemDetailContainer";
import { CartView } from "./components/Cart/CartView";
import { Login } from "./components/Login/Login";
import { Dashboard } from "./components/adminComponents/Dashboard/Dashboard";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
    return (
        <AuthProvider>
            <ToastContainer position="bottom-right" autoClose={2500} />
            <Routes>
                <Route element={<PublicLayout />}>
                    <Route path="/" element={<ItemListContainer />} />
                    <Route path="/cart" element={<CartView />} />
                    <Route path="/product/:id" element={<ItemDetailContainer />} />
                    <Route path="/login" element={<Login />} />
                </Route>

                <Route
                    path="/admin"
                    element={
                        <ProtectedRoute>
                            <AdminLayout />
                        </ProtectedRoute>
                    }
                >
                    <Route index element={<Dashboard />} />
                </Route>
            </Routes>
        </AuthProvider>
    );
}

export default App;