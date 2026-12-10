import { useEffect, useState } from "react";
import { validateProduct } from "../../../utils/validateProduct";
import { uploadImageToImgbb } from "../../../services/uploadImage";
import { createProduct, updateProduct } from "../../../services/productsService";
import { ProductFormUI } from "./ProductFormUI";
import { ProductSuccess } from "../ProductSuccess";
import "./ProductFormContainer.css";

const initialState = {
    name: "",
    price: "",
    category: "",
    description: "",
};

export const ProductFormContainer = ({ productToEdit = null, onSaved, onCancel }) => {
    const [product, setProduct] = useState(initialState);
    const [file, setFile] = useState(null);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [createdProduct, setCreatedProduct] = useState(null);

    const isEditing = Boolean(productToEdit);

    useEffect(() => {
        if (productToEdit) {
            setProduct({
                name: productToEdit.name || "",
                price: productToEdit.price || "",
                category: productToEdit.category || "",
                description: productToEdit.description || "",
            });
            setFile(null);
            setErrors({});
        } else {
            setProduct(initialState);
            setFile(null);
            setErrors({});
        }
    }, [productToEdit]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setProduct({ ...product, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const validationErrors = validateProduct({ ...product, file }, !isEditing);
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        setLoading(true);
        setErrors({});

        try {
            let imageUrl = productToEdit?.image || "";

            if (file) {
                imageUrl = await uploadImageToImgbb(file);
            }

            const productData = {
                name: product.name.trim(),
                price: Number(product.price),
                category: product.category.trim().toLowerCase(),
                description: product.description.trim(),
                image: imageUrl,
            };

            if (isEditing) {
                await updateProduct(productToEdit.id, productData);
                if (onSaved) onSaved();
            } else {
                const id = await createProduct(productData);
                setCreatedProduct({ id, ...productData });
                if (onSaved) onSaved();
            }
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

    if (!isEditing && createdProduct) {
        return <ProductSuccess product={createdProduct} onReset={handleReset} />;
    }

    return (
        <ProductFormUI
            product={product}
            errors={errors}
            loading={loading}
            isEditing={isEditing}
            onChange={handleChange}
            onFileChange={setFile}
            onSubmit={handleSubmit}
            onCancel={onCancel}
        />
    );
};