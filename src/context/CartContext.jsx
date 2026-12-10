import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Swal from "sweetalert2";

const CartContext = createContext();

export const useCart = () => {
    const context = useContext (CartContext);
    if (!context) {
        throw new Error("useChart debe usarse dentro de un CartProvider");
    }
    return context;
};

export const CartProvider = ({ children}) => {
    const navigate = useNavigate();
    const [cart, setCart] = useState([]);

    //Verificar si ya esta el producto
    const isInCart = (item) => {
        const inCart = cart.some((element) => element.id === item.id);
        return inCart;
    };

    //Agregar al carrito
    const addItem = (item) => {
        if(isInCart(item)){
            toast.info("El producto ya existe en el carrito");
            return;
        }

        setCart([...cart, item]);
        toast.success("Producto agregado al carrito");
    };

    //Eliminar del carrito
    const removeItem = (id) => {
        const updateCard = cart.filter((element) => element.id !== id);
        setCart(updateCard);
        toast.info("Producto eliminado del carrito");
    };

    //Vaciar el carrito
    const clearCart = () => {
        setCart([]);
    };

    //Total de items (sin quantity)
    const getTotalItem = () => {
        return cart.length;
    };

    //Total a pagar
    const getCartTotal = () => {
        return cart.reduce((acc, element) => acc + element.price, 0);
    };

    //Checkout
    const checkout = async () => {
        const result = await Swal.fire({
            title: "¿Confirmar compra?",
            text: `Total a pagar: $${getCartTotal()}`,
            icon: "question",
            showCancelButton: true,
            confirmButtonText: "Sí, comprar",
            cancelButtonText: "Cancelar",
            customClass: {
                confirmButton: "swal-btn-confirm",
                cancelButton: "swal-btn-cancel",
            },
            buttonsStyling: false,
        });

        if (!result.isConfirmed) return;

        toast.success("Su compra ha sido realizada, gracias!!");
        clearCart();
        navigate("/");
    };

    const values = {
        cart, 
        addItem, 
        clearCart, 
        removeItem, 
        getTotalItem, 
        getCartTotal,
        checkout,
    };

    return <CartContext.Provider value={values}>{children}</CartContext.Provider>
};
