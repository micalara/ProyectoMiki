export const validateProduct = (product, fileRequired = true) => {
    const errors = {};

    if (!product.name.trim()) {
        errors.name = "El nombre del producto es obligatorio";
    }

    if (!product.price || Number(product.price) <= 0) {
        errors.price = "El precio debe ser mayor a 0";
    }

    if (!product.category.trim()) {
        errors.category = "La categoría es obligatoria";
    }

    if (!product.description.trim()) {
        errors.description = "La descripción es obligatoria";
    }

    if (fileRequired && !product.file) {
        errors.file = "Debes seleccionar una imagen";
    }

    return errors;
};