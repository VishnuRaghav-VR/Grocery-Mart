const BASE_URL = import.meta.env.VITE_API_BASE_URL

const API_URL = `${BASE_URL}/api`;

export const getCartQuote = async (items) => {   
const response = await fetch(`${API_URL}/cart/quote`,{
    method: "POST",
    headers: {
        "Content-Type": "application/json",
    },
    body: JSON.stringify({ 
        items: items.map(item => ({
            product_id: item.id,
            quantity: item.quantity,
        })),
    }),
});


    if (!response.ok) {
        throw new Error(`Cart quote request failed with status ${response.status}, ${response.statusText}`);
    }


    return await response.json();
};
        