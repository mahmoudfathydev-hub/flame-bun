import React from "react";
import Card from "../UI/Card";
import Button from "../UI/Button";

const ChefsSpecials = () => {
  const specials = [
    {
      id: 1,
      name: "The Smoky Bourbon",
      price: "$14.99",
      description:
        "Angus beef patty with bourbon glaze, bacon, cheddar, and crispy onions",
      image: "/images/burger2.png",
    },
    {
      id: 2,
      name: "Classic Flame",
      price: "$12.99",
      description:
        "Traditional cheeseburger with lettuce, tomato, onion, and our secret sauce",
      image: "/images/burger3.png",
    },
    {
      id: 3,
      name: "The Bun Master",
      price: "$16.99",
      description:
        "Double patty with special sauce, pickles, and premium brioche bun",
      image: "/images/burger4.png",
    },
  ];

  return (
    <section
      data-aos="fade-up"
      data-aos-anchor-placement="top-bottom"
      className="py-16 bg-white w-full"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Chef's Specials
          </h2>
          <div className="w-20 h-1 bg-red-600 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {specials.map((special) => (
            <Card
              key={special.id}
              hover={true}
              className="overflow-hidden group"
            >
              <div className="relative">
                <img
                  src={special.image}
                  alt={special.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  Chef's Pick
                </div>
              </div>

              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-semibold text-gray-900">
                    {special.name}
                  </h3>
                  <span className="text-xl font-bold text-red-600">
                    {special.price}
                  </span>
                </div>

                <p className="text-gray-600 mb-6 leading-relaxed">
                  {special.description}
                </p>

                <Button
                  variant="secondary"
                  className="w-full hover:bg-red-600 hover:text-white transition-colors"
                >
                  Add to Cart
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ChefsSpecials;
