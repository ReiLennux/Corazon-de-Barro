import { getRegionFiltersApi, getCategoryFiltersApi } from "../../api/product/productFilters.api";

export const productFiltersRepository = {

  getRegionFilters: async () => {
    const response = await getRegionFiltersApi();
    if (!response) {
      throw new Error("Error al obtener las regiones");
    }
    return response;
  },

  getCategoryFilters: async () => {
    const response = await getCategoryFiltersApi();
    if (!response) {
      throw new Error("Error al obtener las categorías");
    }
    return response;
  }
  
};