import Link from "next/link";
import { getProductById } from "@/lib/api/products";
import Container from "@/components/Container";

type ProductPageProps = {
  params: {
    id: string;
  };
};

export default async function ProductPage({ params }: ProductPageProps) {
  const product = await getProductById(params.id);

  return (
    <main>
      <h1>{product.title}</h1>

      <Container>
        <p>{product.description}</p>
      </Container>

      <Container>
        <p><strong>Marca:</strong> {product.brand || "Sin marca"}</p>
        <p><strong>Precio:</strong> {product.price}€</p>
        <p><strong>Valoración:</strong> {product.rating}</p>
        <p><strong>Stock:</strong> {product.stock}</p>
        <p><strong>Peso:</strong> {product.weight || "No disponible"}</p>
      </Container>

      <Container>
        <h3>Imágenes</h3>
        {product.images.map((image, index) => (
          <img
            key={index}
            src={image}
            alt={product.title}
            width="200"
          />
        ))}
      </Container>

      <Container>
        <p>
          <strong>Dimensiones:</strong>{" "}
          {product.dimensions
            ? `${product.dimensions.width} x ${product.dimensions.height} x ${product.dimensions.depth}`
            : "No disponibles"}
        </p>
      </Container>

      <Link href="/">Volver</Link>
    </main>
  );
}