const API_URL = "http://127.0.0.1:8000/api";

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
        throw new Error(`Cart quote request failed with status ${response.status}`);
    }


    return await response.json();
};
        