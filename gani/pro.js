const productsContainer = document.querySelector(".products-container");

const fetchProducts = async () => {
    try {
        const response = await fetch("https://gamebrain.co/api");
        const products = await response.json();
        console.log(products);

        products.forEach(product => {
            const productCard = document.createElement("div");
            productCard.style.border = "1px solid black";
            productCard.style.borderRadius = "10px";
            productCard.style.padding = "10px";
            productCard.style.width = "200px";
            productCard.style.backgroundColor = "white";
            productCard.style.boxShadow = "2px 2px 5px rgba(0,0,0,0.3)";
            productCard.style.display = "flex";
            productCard.style.flexDirection = "column";
            productCard.style.alignItems = "center";

            productCard.innerHTML = `
                <img src="${product.image}" alt="${product.title}" style="width: 100px; height: 100px; object-fit: contain; margin-bottom: 10px;" />
                <h3 style="font-size: 16px; text-align: center;">${product.title}</h3>
                <p style="font-weight: bold; color: green;">$${product.price}</p>
            `;

            productsContainer.appendChild(productCard);
        });
    } catch (error) {
        console.error("Error fetching products:", error);
    }
};

fetchProducts();