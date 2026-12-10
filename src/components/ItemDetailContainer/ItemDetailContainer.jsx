import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ItemDetail } from "../ItemDetail/ItemDetail";
import { getProductById } from "../../services/productsService";

export const ItemDetailContainer = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [itemDetail, setItemDetail] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setItemDetail(null);
        setLoading(true);
        setError(null);

        getProductById(id)
            .then((data) => setItemDetail(data))
            .catch((error) => setError(error.message))
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) return <p>Cargando...</p>;
    if (error) return <p>{error}</p>;
    if (!itemDetail) return <p>Producto no encontrado</p>;

    return (
        <section className="detail-section">
            <div className="detail-top-bar">
                <button className="btn-back" onClick={() => navigate(-1)}>
                    ← Volver
                </button>
                <h2 className="detail-heading">Detalle del producto</h2>
            </div>
            <div className="products-container">
                <ItemDetail item={itemDetail} />
            </div>
        </section>
    );
};