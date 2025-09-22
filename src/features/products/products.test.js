import productsReducer, { fetchProducts } from "./productsSlice";

describe("productsSlice", () => {
    const initialState = { items: [], status: "idle", error: null };

    it("должен возвращать начальное состояние", () => {
        expect(productsReducer(undefined, { type: "unknown" })).toEqual(initialState);
    });

    it("должен обрабатывать pending состояние", () => {
        const action = { type: fetchProducts.pending.type };
        const state = productsReducer(initialState, action);
        expect(state.status).toBe("loading");
    });

    it("должен обрабатывать fulfilled состояние", () => {
        const products = [{ id: 1, title: "Test", price: 100 }];
        const action = { type: fetchProducts.fulfilled.type, payload: products };
        const state = productsReducer(initialState, action);
        expect(state.items).toEqual(products);
        expect(state.status).toBe("succeeded");
    });

    it("должен обрабатывать rejected состояние", () => {
        const action = { type: fetchProducts.rejected.type, payload: "Ошибка" };
        const state = productsReducer(initialState, action);
        expect(state.status).toBe("failed");
        expect(state.error).toBe("Ошибка");
    });
});