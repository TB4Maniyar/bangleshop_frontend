import { motion } from "framer-motion";

const HeroSection = () => {

  return (
    <section className="bg-gradient-to-r from-softpink to-white min-h-[90vh] flex items-center">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >

          <h1 className="text-5xl md:text-7xl font-bold leading-tight text-dark">
            Luxury Bangles
            <span className="text-gold"> Collection</span>
          </h1>

          <p className="mt-6 text-lg text-gray-600">
            Discover premium handcrafted bangles designed
            for elegance, beauty, and timeless fashion.
          </p>

          <button className="mt-8 bg-gold text-white px-8 py-4 rounded-full hover:scale-105 transition">
            Shop Now
          </button>

        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >

          <img
            src="https://images.unsplash.com/photo-1617038220319-276d3cfab638"
            alt="Bangles"
            className="rounded-3xl shadow-2xl"
          />

        </motion.div>

      </div>
    </section>
  );
};

export default HeroSection;