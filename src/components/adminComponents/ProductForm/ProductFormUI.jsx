export const ProductFormUI = ({
    product,
    errors,
    loading,
    onChange,
    onFileChange,
    onSubmit,
}) => {
    return (
        <section className="product-form-section">
            <h2>Agregar nuevo producto</h2>
            <form className="product-form" onSubmit={onSubmit}>
                <div className="form-group">
                    <label htmlFor="name">Nombre:</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={product.name}
                        onChange={onChange}
                        placeholder="Ej: Agenda floral"
                    />
                    {errors.name && <span className="error-text">{errors.name}</span>}
                </div>

                <div className="form-group">
                    <label htmlFor="price">Precio:</label>
                    <input
                        type="number"
                        id="price"
                        name="price"
                        value={product.price}
                        onChange={onChange}
                        placeholder="Ej: 6500"
                    />
                    {errors.price && <span className="error-text">{errors.price}</span>}
                </div>

                <div className="form-group">
                    <label htmlFor="category">Categoría:</label>
                    <input
                        type="text"
                        id="category"
                        name="category"
                        value={product.category}
                        onChange={onChange}
                        placeholder="Ej: agendas, cuadernos..."
                    />
                    {errors.category && <span className="error-text">{errors.category}</span>}
                </div>

                <div className="form-group">
                    <label htmlFor="description">Descripción:</label>
                    <textarea
                        id="description"
                        name="description"
                        rows="3"
                        value={product.description}
                        onChange={onChange}
                        placeholder="Detalles del producto..."
                    />
                    {errors.description && (
                        <span className="error-text">{errors.description}</span>
                    )}
                </div>

                <div className="form-group">
                    <label htmlFor="file">Imagen del producto:</label>
                    <input
                        type="file"
                        id="file"
                        name="file"
                        accept="image/*"
                        onChange={(e) => onFileChange(e.target.files?.[0] ?? null)}
                    />
                    {errors.file && <span className="error-text">{errors.file}</span>}
                </div>

                <button type="submit" disabled={loading}>
                    {loading ? "Guardando producto..." : "Guardar producto"}
                </button>
            </form>
        </section>
    );
};