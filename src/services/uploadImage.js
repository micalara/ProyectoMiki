const IMGBB_API_KEY = "3e8604642698df712c308db5b78e1649";
const UPLOAD_URL = `https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`;

export const uploadImageToImgbb = async (file) => {
    const formData = new FormData();
    formData.append("image", file);

    try {
        const response = await fetch(UPLOAD_URL, {
            method: "POST",
            body: formData,
        });

        const data = await response.json();

        if (data.success) {
            return data.data.url;
        } else {
            throw new Error(data.error?.message || "Error al subir la imagen a ImgBB");
        }
    } catch (error) {
        console.error("Error en uploadImageToImgbb:", error);
        throw error;
    }
};