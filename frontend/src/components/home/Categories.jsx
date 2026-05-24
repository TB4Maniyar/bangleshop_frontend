const categories = [
  {
    name: "Gold Bangles",
    image:
      "https://images.unsplash.com/photo-1617038220319-276d3cfab638",
  },
  {
    name: "Bridal Collection",
    image:
      "https://images.unsplash.com/photo-1588444650733-d53b4f0b1d2d",
  },
  {
    name: "Festival Wear",
    image:
      "https://images.unsplash.com/photo-1603974372039-adc49044b6bd",
  },
];

const Categories = () => {

  return (
    <section className="py-20 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-14">
          Shop By Category
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {categories.map((category, index) => (

            <div
              key={index}
              className="relative rounded-3xl overflow-hidden group cursor-pointer"
            >

              <img
                src={category.image}
                alt={category.name}
                className="h-[400px] w-full object-cover group-hover:scale-110 transition duration-500"
              />

              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">

                <h3 className="text-white text-3xl font-bold">
                  {category.name}
                </h3>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Categories;