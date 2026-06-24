import Button from "../Components/Button"
import { shoe8 } from "../assets/images"

const SuperQuality = () => {
  return (
    <section
      id="about-us"
      className="flex justify-between
      items-center max-lg:flex-col gap-10 w-full
      max-container
      "
    >
      <div className="flex flex-1 flex-col">
        <h2
          className="font-palanquin font-bold leading-tight
              text-4xl sm:text-5xl lg:text-6xl"
        >
          We Provide You <span className="text-coral-red">Super</span>
          <br />
          <span className="text-coral-red">Quality</span> Shoes
        </h2>
        <p className="mt-4 lg:max-w-lg info-text">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ipsa fuga
          voluptatum repellat, provident nulla, quidem id illum expedita ducimus
          adipisci quo distinctio, hic excepturi assumenda deleniti velit
          facilis? Voluptate, assumenda.
        </p>
        <p className="mt-6 lg:max-w-lg info-text">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Corporis
          placeat, aliquam incidunt quo quia pariatur.
        </p>

        <div className="mt-11">
          <Button label="View Details" />

        </div>

      </div>

      <div className="flex-1  justify-center items-center">
          <img src={shoe8} alt="Shoe" 
          width={570}
          height={522}
          className="object-contain"
          />
        </div>
    </section>
  );
};

export default SuperQuality;
