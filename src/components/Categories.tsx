const categories = [
  {
    image: "/placeholder.svg",
    title: "Category #1",
  },
  {
    image: "/placeholder.svg",
    title: "Category #2",
  },
  {
    image: "/placeholder.svg",
    title: "Category #3",
  },
];

const Categories = () => {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-work text-brand-blue mb-12">
          Discover Company Solutions Tailored to Your Needs
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <div key={index} className="relative rounded-lg overflow-hidden shadow-lg group">
              <img src={category.image} alt={category.title} className="w-full h-96 object-cover" />
              <div className="absolute bottom-0 left-0 right-0 bg-white/80 p-6 backdrop-blur-sm">
                <h3 className="text-xl font-bold text-center">{category.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;