import Link from "next/link";
import { Product } from "@/types/product";
import Container from "./Container";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Container>
      <img src={product.thumbnail} alt={product.title} width="150" />
      <h3>{product.title}</h3>
      <p>{product.category}</p>
      <p>{product.price}€</p>
      <Link href={`/product/${product.id}`}>Ver detalles</Link>
    </Container>
  );
}