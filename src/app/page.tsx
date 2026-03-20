"use client";

import { useEffect, useState } from "react";
import BarraBusqueda from "@/components/BarraBusqueda";
import Contador from "@/components/Contador";
import ProductGrid from "@/components/ProductGrid";
import { getProducts } from "@/lib/api/products";
import { Product } from "@/types/product";
import Container from "@/components/Container";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [busqueda, setBusqueda] = useState("");

  useEffect(() => {
    async function cargarProductos() {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.log("Error al cargar los productos");
      }
    }

    cargarProductos();
  }, []);

  const productosFiltrados = products.filter((product) =>
    product.title.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <main>
      <h1>Catálogo de productos</h1>

      <Container>
        <BarraBusqueda setBusqueda={setBusqueda} />
      </Container>

      <Contador cantidad={productosFiltrados.length} />

      <ProductGrid products={productosFiltrados} />
    </main>
  );
}