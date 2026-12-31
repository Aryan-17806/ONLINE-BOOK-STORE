const Home = () => {
  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <section className="px-8 py-24 text-center sm:py-32">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-yellow-300">
          Your next great read is waiting
        </p>
        <h1 className="mx-auto max-w-3xl text-4xl font-bold sm:text-6xl">
          Discover stories worth getting lost in.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-300">
          Explore a growing collection of books across the topics you love.
        </p>
      </section>

      {/* Categories */}
      <section className="px-8 py-16">
        <h2 className="text-3xl font-bold mb-8">
          Explore Categories
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {["Fiction", "Self Development", "Technology", "Biography"].map(
            (category) => (
              <div
                key={category}
                className="bg-zinc-900 p-8 rounded-xl text-center hover:bg-yellow-100 hover:text-black transition cursor-pointer"
              >
                <h3 className="text-xl font-semibold">{category}</h3>
              </div>
            )
          )}
        </div>
      </section>

      {/* Newsletter */}
      <section className="px-8 py-20 text-center bg-yellow-100 text-zinc-900">
        <h2 className="text-4xl font-bold mb-4">
          Get Lost in a Good Book
        </h2>
        <p className="mb-6">
          Subscribe to receive updates about new arrivals and exclusive offers.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <input
            type="email"
            placeholder="Enter your email"
            className="px-5 py-3 rounded-lg outline-none"
          />
          <button className="bg-zinc-900 text-white px-7 py-3 rounded-lg hover:bg-zinc-700">
            Subscribe
          </button>
        </div>
      </section>

    </div>
  );
};

export default Home;