
export default function Services() {
  const services = [
    {
      title: "Boiler Installations",
      text: "Fitted as fast as next day",
      link: "/boiler-quote/",
      cta: "Get A Quote",
      img: "https://www.countyboilersltd.co.uk/wp-content/uploads/2025/04/boiler_installation.png",
    },
    {
      title: "Boiler Servicing",
      text: "Arrange your service online",
      link: "/booking/",
      cta: "Book Online",
      img: "https://www.countyboilersltd.co.uk/wp-content/uploads/2025/04/boiler_servicing.png",
    },
    {
      title: "Heating Systems",
      text: "Maintain your heating system",
      link: "/boiler-quote/",
      cta: "Get A Quote",
      img: "https://www.countyboilersltd.co.uk/wp-content/uploads/2025/04/Heating_Systems.png",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <a
              key={index}
              href={service.link}
              className="flex flex-col md:flex-row items-center md:items-start bg-gray-100 hover:bg-gray-100 rounded-2xl shadow-md p-6 transition-all duration-300 group"
            >
              <img
                src={service.img}
                alt={service.title}
                className="w-28 h-auto mb-4 md:mb-0 md:mr-6"
              />
              <div>
                <h3 className="text-xl font-semibold text-gray-800 group-hover:text-blue-700">
                  {service.title}
                </h3>
                <p className="text-gray-600 mt-2">{service.text}</p>
                <span className="mt-4 inline-block p-2 rounded-bl-md bg-red-400 text-white font-medium group-hover:underline">
                  {service.cta}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}