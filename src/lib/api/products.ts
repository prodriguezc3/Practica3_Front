import { Product, ProductsResponse } from "@/types/product";

export async function getProducts(): Promise<Product[]> {//para obtener la lista de products
  const response = await fetch("https://dummyjson.com/products");

  if (!response.ok) {
    throw new Error("Error al obtener los products");
  }

  const data: ProductsResponse = await response.json();
  return data.products;
}

export async function getProductById(id: string): Promise<Product> {//para obtener un prodcut por su id
  const response = await fetch(`https://dummyjson.com/products/${id}`); 

  if (!response.ok) {
    throw new Error("Error al obtener el producto");  
  }

  const data: Product = await response.json();
  return data;
}