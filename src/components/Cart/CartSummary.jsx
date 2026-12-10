import { useCart } from "../../context/CartContext";

export const CartSummary = () => {
    const { getCartTotal, checkout } = useCart();
    const total = getCartTotal();

    return (
        <aside className="cart-summary">
            <p className="cart-total-label">Total a pagar</p>
            <p className="cart-total-amount">${total}</p>
            <button className="btn-checkout" onClick={checkout}>
                Finalizar compra
            </button>
        </aside>
    );
};