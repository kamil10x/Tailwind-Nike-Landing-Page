import { arrowRight } from "../assets/icons"
import { offer } from "../assets/images"
import Button from "../Components/Button"

const SpecialOffer = () => {
  return (
    <section className="flex justify-wrap items-center
    max-xl:flex-col-reverse gap-10 max-container">
      <div className="flex-1">
        <img src={offer} width={773} height={687}
        className="object-contain w-full"/>

      </div>

      <div className="flex flex-1 flex-col">
        <h2
          className="font-palanquin font-bold leading-tight
              text-4xl sm:text-5xl lg:text-6xl"
        >
          <span className="text-coral-red">Special</span>
          <span className=""> Offers</span> 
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

        <div className="mt-11 flex flex-wrap gap-4">
          <Button label="Shop Now" iconURL={arrowRight}/>
          <Button label="Learn more" backgroundColor = "bg-white"
          borderColor = "text-slate-gray" textColor = "text-slate-gray"/>
        </div>

      </div>

    </section>
  )
}

export default SpecialOffer
