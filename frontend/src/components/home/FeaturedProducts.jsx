import ProductCard from "../products/ProductCard";

const products = [
  {
    id: 1,
    name: "Royal Gold Bangles",
    price: 2499,
    image:
      "https://images.unsplash.com/photo-1617038220319-276d3cfab638",
  },
  {
    id: 2,
    name: "Wedding Collection",
    price: 3999,
    image:
      "https://images.unsplash.com/photo-1588444650733-d53b4f0b1d2d",
  },
  {
    id: 3,
    name: "Premium Bracelet",
    price: 1999,
    image:
      "https://images.unsplash.com/photo-1603974372039-adc49044b6bd",
  },
];

const FeaturedProducts = () => {

  return (
    <section className="py-20 bg-softpink">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-14">
          Featured Products
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

        </div>

      </div>
    </section>
  );
};

export default FeaturedProducts;