import { useState } from "react";
import { validateProduct } from "../../../utils/validateProduct";
import { uploadImageToImgbb } from "../../../services/uploadImage";
import { createProduct } from "../../../services/productsService";
import { ProductFormUI } from "./ProductFormUI";
import { ProductSuccess } from "../ProductSuccess";
import "./ProductFormContainer.css";

const initialState = {
    name: "",
    price: "",
    category: "",
    description: "",
};

export const ProductFormContainer = () => {
    const [product, setProduct] = useState(initialState);
    const [file, setFile] = useState(null);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [createdProduct, setCreatedProduct] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setProduct({ ...product, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const validationErrors = validateProduct({ ...product, file }, true);
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        setLoading(true);
        setErrors({});

        try {
            const imageUrl = await uploadImageToImgbb(file);

            const newProductData = {
                name: product.name.trim(),
                price: Number(product.price),
                category: product.category.trim().toLowerCase(),
                description: product.description.trim(),
                image: imageUrl,
            };

            const id = await createProduct(newProductData);
            setCreatedProduct({ id, ...newProductData });
        } catch (error) {
            alert("Hubo un error al guardar el producto: " + error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleReset = () => {
        setProduct(initialState);
        setFile(null);
        setErrors({});
        setCreatedProduct(null);
    };

    if (createdProduct) {
        return <ProductSuccess product={createdProduct} onReset={handleReset} />;
    }

    return (
        <ProductFormUI
            product={product}
            errors={errors}
            loading={loading}
            onChange={handleChange}
            onFileChange={setFile}
            onSubmit={handleSubmit}
        />
    );
};