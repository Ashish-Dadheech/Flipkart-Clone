import { api } from '../../app/api';

export const productsApi = api.injectEndpoints({
  endpoints: (build) => ({
    getAllProducts: build.query({ query: () => '/products' }),
    getProductById: build.query({ query: (id) => `/products/${id}` }),
    // FakeStore server-side search nahi deta; client-side filter:
    searchProducts: build.query({
      query: () => '/products',
      transformResponse: (products, _, term) => {
        if (!term) return products;
        const t = term.toLowerCase();
        return products.filter(
          (p) =>
            p.title.toLowerCase().includes(t) ||
            p.category.toLowerCase().includes(t) ||
            p.description.toLowerCase().includes(t)
        );
      },
    }),
  }),
});

export const {
  useGetAllProductsQuery,
  useGetProductByIdQuery,
  useSearchProductsQuery,
} = productsApi;
