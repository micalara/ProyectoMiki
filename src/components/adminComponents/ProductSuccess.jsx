import { Link } from "react-router-dom";
import "./ProductSuccess.css";

export const ProductSuccess = ({ product, onReset }) => {
    return (
        <div className="product-success">
            <h2>¡Producto agregado con éxito!</h2>
            <p><strong>Nombre:</strong> {product.name}</p>
            <p><strong>Precio:</strong> ${product.price}</p>
            <p><strong>Categoría:</strong> {product.category}</p>
            {product.image && (
                <img
                    src={product.image}
                    alt={product.name}
                    className="success-preview"
                />
            )}
            <div className="success-actions">
                <button type="button" onClick={onReset}>
                    Agregar otro producto
                </button>
                <Link to="/">Ver tienda</Link>
            </div>
        </div>
    );
};