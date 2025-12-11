import axios from "axios";
import { base_url } from "../../utils/base_url";

const Product = async () => {
  try {
    const response = await axios.get(`${base_url}product?page=1&limit=5`);
    console.log(response), "tg5trfr";
    if (response) {
      console.log(response);
      return response.data;
    } else {
      throw new Error("failed to register product");
    }
  } catch (error) {
    throw new Error(error.message);
  }
};

const Getsingleproduct = async (id) => {
  try {
    const response = await axios.get(`${base_url}product/${id}`);
    console.log(response);
    if (response) {
      return response.data;
    } else {
      throw new Error("failed to register product");
    }
  } catch (error) {
    throw new Error(error.message);
  }
};
export const ProductService = { Product, Getsingleproduct };
