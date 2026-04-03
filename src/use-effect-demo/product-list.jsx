import { useEffect } from "react"

export default function ProductList(props) {

    useEffect(() => {
        const loadProducts = async () => {
            try {
                const resPromise = await fetch('https://dummyjson.com/products?limit=5');
                const { products } = await resPromise.json();
                console.log('products: ', products);
            } catch (err) {
                console.log('error: ', err);
            }
        }
        loadProducts();
    }, [])

    return (
        <div>
            <h1>Product List</h1>
        </div>
    )
}