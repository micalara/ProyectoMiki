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
import { ProductFormContainer } from "./components/adminComponents/ProductForm/ProductFormContainer";

function App() {
    return (
        <AuthProvider>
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
                    <Route index element={<ProductFormContainer />} />
                </Route>
            </Routes>
        </AuthProvider>
    );
}

export default App;