import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

import { Star, ArrowRight } from "lucide-react";

import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.png";
import { Button } from "@/components/ui/button";

interface Product {
  name: string;
  oldPrice: number;
  newPrice: number;
  imageUrl: string | StaticImageData;
  rating: number;
  href: string;
}

const products: Product[] = [
  {
    name: "Eco Glow Dropper",
    oldPrice: 20.0,
    newPrice: 16.0,
    imageUrl: product1,
    rating: 5,
    href: "/product/eco-glow-dropper",
  },
  {
    name: "Vital Oil Dropper",
    oldPrice: 45.0,
    newPrice: 35.0,
    imageUrl: product2,
    rating: 5,
    href: "/product/vital-oil-dropper",
  },
];

const ProductCard = ({ product }: { product: Product }) => (
  <div className="group hover:shadow-card-hover flex flex-col rounded-3xl p-6 text-center transition-all duration-300 ease-in-out hover:-translate-y-2">
    <Link href={product.href} className="mb-6 block overflow-hidden rounded-2xl bg-[#F5F1E8]">
      <Image
        src={product.imageUrl}
        alt={product.name}
        width={300}
        height={300}
        className="aspect-square h-auto w-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
      />
    </Link>
    <div className="flex flex-grow flex-col">
      <div className="mb-3 flex items-center justify-center">
        {Array.from({ length: product.rating }).map((_, i) => (
          <Star key={i} className="text-primary fill-primary h-5 w-5" />
        ))}
      </div>
      <Link
        href={product.href}
        className="text-foreground hover:text-primary mb-3 block flex-grow text-[20px] font-semibold transition-colors"
      >
        {product.name}
      </Link>
      <div className="flex items-baseline justify-center gap-2">
        <span className="text-base text-[#999999] line-through">${product.oldPrice.toFixed(2)}</span>
        <span className="text-primary text-[20px] font-bold">${product.newPrice.toFixed(2)}</span>
      </div>
    </div>
  </div>
);

const ProductsSection = () => {
  return (
    <section className="bg-background py-24 lg:py-32">
      <div className="container mx-auto px-6">
        <div className="mb-12 flex items-center justify-center">
          <div className="max-w-2xl text-center">
            <p>Our Products</p>
            <h3 className="text-2xl md:text-4xl lg:text-5xl">
              Premium droppers for pure, <span className="font-lora font-normal italic">precise application</span>
            </h3>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-6 md:gap-8">
          {products.map((product) => (
            <ProductCard key={product.name} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
