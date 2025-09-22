import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../features/products/productsSlice";

export default function ProductsList() {
    const dispatch = useDispatch();
    const { items, status, error } = useSelector(state => state.products);

    useEffect(() => {
        if (status === "idle") {
            dispatch(fetchProducts());
        }
    }, [status, dispatch]);

    if (status === "loading") return <div>Загрузка...</div>;
    if (status === "failed") return <div>Ошибка: {error}</div>;

    return (
        <div>
            <h2>Список продуктов</h2>
            <ul>
                {items.map(product => (
                    <li key={product.id}>
                        {product.title} — ${product.price}
                    </li>
                ))}
            </ul>
        </div>
    );
}