// Local backend origin used by product API calls.
const BASE_URL = import.meta.env.VITE_API_BASE_URL

const API_URL = `${BASE_URL}/api`;

// Retrieve products for the storefront.
export const getproducts = async ()=>{
    const response = await fetch(`${API_URL}/products`);
    if (!response.ok) {
        throw new Error(`Product request failed with status ${response.status}`);
    }

    const data = await response.json();

    return data.map((product) => {
        const price = Number(product.price);
        const oldPrice =
            product.old_price == null ? null : Number(product.old_price);
        const hasOffer =
            Number.isFinite(price) &&
            Number.isFinite(oldPrice) &&
            oldPrice > price;

        return {
            ...product,
            image: product.image_url || product.image,
            oldPrice,
            offer: hasOffer
                ? `${Math.round(((oldPrice - price) / oldPrice) * 100)}%`
                : null,
            stockStatus: Number(product.stock) > 0 ? "In stock" : "Out of stock",
        };
    });
};

export const getBestDeals = async () =>
    (await getproducts()).filter((product) => product.offer);