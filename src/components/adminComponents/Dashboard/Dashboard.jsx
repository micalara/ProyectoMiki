import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import { getProducts, deleteProduct } from "../../../services/productsService";
import { ProductFormContainer } from "../ProductForm/ProductFormContainer";
import "./Dashboard.css";

export const Dashboard = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [productToEdit, setProductToEdit] = useState(null);

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const data = await getProducts();
            setProducts(data);
        } catch (error) {
            toast.error("Error al cargar productos: " + error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleNewClick = () => {
        setProductToEdit(null);
        setShowForm(true);
    };

    const handleEditClick = (product) => {
        setProductToEdit(product);
        setShowForm(true);
    };

    const handleDeleteClick = async (product) => {
        const result = await Swal.fire({
            title: `¿Eliminar "${product.name}"?`,
            text: "Esta acción no se puede deshacer.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Sí, eliminar",
            cancelButtonText: "Cancelar",
            customClass: {
                confirmButton: "swal-btn-confirm",
                cancelButton: "swal-btn-cancel",
            },
            buttonsStyling: false,
        });

        if (!result.isConfirmed) return;

        try {
            await deleteProduct(product.id);
            setProducts(products.filter((item) => item.id !== product.id));
            toast.success(`"${product.name}" fue eliminado`);
        } catch (error) {
            Swal.fire({
                title: "Error",
                text: "No se pudo eliminar: " + error.message,
                icon: "error",
                customClass: {
                    confirmButton: "swal-btn-confirm",
                },
                buttonsStyling: false,
            });
        }
    };

    const handleSaved = () => {
        setShowForm(false);
        setProductToEdit(null);
        fetchProducts();
    };

    const handleCancel = () => {
        setShowForm(false);
        setProductToEdit(null);
    };

    return (
        <section className="dashboard-section">
            <div className="dashboard-header">
                <h2>Gestión de Productos</h2>
                {!showForm && (
                    <button className="btn-new" onClick={handleNewClick}>
                        + Nuevo producto
                    </button>
                )}
            </div>

            {showForm ? (
                <ProductFormContainer
                    productToEdit={productToEdit}
                    onSaved={handleSaved}
                    onCancel={handleCancel}
                />
            ) : loading ? (
                <p>Cargando productos...</p>
            ) : (
                <div className="dashboard-table-wrapper">
                    <table className="dashboard-table">
                        <thead>
                            <tr>
                                <th>Imagen</th>
                                <th>Nombre</th>
                                <th>Categoría</th>
                                <th>Precio</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map((prod) => (
                                <tr key={prod.id}>
                                    <td>
                                        <img
                                            src={prod.image}
                                            alt={prod.name}
                                            className="dashboard-thumb"
                                        />
                                    </td>
                                    <td>{prod.name}</td>
                                    <td>{prod.category}</td>
                                    <td>${prod.price}</td>
                                    <td>
                                        <div className="dashboard-actions">
                                            <button
                                                className="btn-edit"
                                                onClick={() => handleEditClick(prod)}
                                            >
                                                Editar
                                            </button>
                                            <button
                                                className="btn-delete"
                                                onClick={() => handleDeleteClick(prod)}
                                            >
                                                Eliminar
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </section>
    );
};