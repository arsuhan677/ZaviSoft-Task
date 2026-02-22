
import ProductGallery from "@/components/Gallery/ProductGallery";
import ProductInfo from "@/components/Gallery/ProductInfo";
interface PageProps {
  params: {
    id: string;
  };
}

async function getProduct(id: string) {
  try {
    const res = await fetch(`https://api.escuelajs.co/api/v1/products/${id}`, {
      next: { revalidate: 60 },
    });

    if (!res.ok) {
      throw new Error("Failed to fetch product");
    }

    return res.json();
  } catch (error) {
    console.error("Error fetching product:", error);
    return null;
  }
}

export default async function ProductDetailsPage({ params }: PageProps) {
  const resolvedParams = await params;
  const product = await getProduct(resolvedParams.id);

  if (!product) {
    return (
      <div className="container mx-auto py-20 px-4 text-center">
        <h1 className="text-3xl font-bold text-red-600">Product not found</h1>
      </div>
    );
  }

  const productData = {
    id: product.id,
    name: product.title,
    price: product.price,
    description: product.description,
    images: product.images || [],
    colors: ["#000000", "#FFFFFF", "#FF0000"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    category: product.category?.name || "General",
  };

  return (
    <main className="">
      {/* Product Details Section */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-12 gap-8 md:gap-12">
          <ProductGallery images={productData.images} />
          <ProductInfo product={productData} />
        </div>
      </div>
    </main>
  );
}
