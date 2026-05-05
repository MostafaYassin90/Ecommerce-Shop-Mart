"use client";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Image from "next/image";
import Autoplay from "embla-carousel-autoplay"

function Slider({images}: {images: string[]}) {
  return (
    <Carousel opts={{
      align: "start",
      loop: true
    }}
     plugins={[
        Autoplay({
          delay: 2000,
        }),
      ]}
    >
      <CarouselContent>
        {
          images.map((img, index) =>{
            return (
              <CarouselItem key={index}>
                <Image src={img} alt="Product Image" width={300} height={150} className="block w-full h-auto"/>
              </CarouselItem>
            )
          })
        }
 
      </CarouselContent>
    </Carousel>
  );
}

export default Slider;
