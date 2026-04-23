import { deleteProductApi, getMyProductsApi, getProductByIdApi, postProductApi, putProductApi } from "../../api/product/products.api"; 


export const productRepository = {

  getMyProducts: async (CategoryId, RegionId, Search, Page, PageSize) => {
    const response = await getMyProductsApi(CategoryId, RegionId, Search, Page, PageSize);
    if (!response) {
      throw new Error("Error al obtener los productos");
    }
    return response;
  },

  getProductById: async (id) => {
    const response = await getProductByIdApi(id);
    if (!response) {
      throw new Error("Error al obtener el producto");
    }
    return response;
  },

  postProduct: async (product) => {
    const response = await postProductApi(product);
    if (!response) {
      throw new Error("Error al crear el producto")
    }
    return response
  },

  putProduct: async (product) => {
    const response = await putProductApi(product)
    if (!response) { 
      throw new Error("Error al actualizar el producto")
    }
    return response;
  },

  deleteProduct: async (id) => {
    const response = await deleteProductApi(id);
    if (!response) {
      throw new Error("Error al eliminar este producto")
    }
    return response
  }
  
};
