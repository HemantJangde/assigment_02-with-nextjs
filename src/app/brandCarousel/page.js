
const brands = [
  {
    src: "https://www.countyboilersltd.co.uk/wp-content/uploads/2025/04/worcester.png",
    alt: "Worcester",
  },
  {
    src: "https://www.countyboilersltd.co.uk/wp-content/uploads/2025/04/Vailliant.png",
    alt: "Vaillant",
  },
  {
    src: "https://www.countyboilersltd.co.uk/wp-content/uploads/2025/04/Ideal.png",
    alt: "Ideal",
  },
  {
    src: "https://www.countyboilersltd.co.uk/wp-content/uploads/2025/04/Glow_worm.png",
    alt: "Glow Worm",
  },
  {
    src: "https://www.countyboilersltd.co.uk/wp-content/uploads/2025/04/Baxi.png",
    alt: "Baxi",
  },
];

export default function BrandCarousel() {
  return (
    <section className="py-12 bg-white overflow-hidden">
      <div className="relative flex w-full overflow-hidden">
        {/* Track */}
        <div className="flex animate-scroll whitespace-nowrap">
          {[...brands, ...brands].map((brand, index) => (
            <div
              key={index}
              className="flex items-center justify-center px-6"
            >
              <img
                src={brand.src}
                alt={brand.alt}
                className="h-16 w-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}