"use client";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";

function Hero() {
  return (
    <Carousel>
      <CarouselContent>
        <CarouselItem>
        <Image src={"/images/hero-1.jpg"} alt="hero image" width={1000} height={300} className="block w-full object-cover"/>
        </CarouselItem>
        <CarouselItem>
        <Image src={"/images/hero-2.jpg"} alt="hero image" width={1000} height={300} className="block w-full object-cover"/>
        </CarouselItem>
        <CarouselItem>
        <Image src={"/images/hero-3.jpg"} alt="hero image" width={1000} height={300} className="block w-full object-cover"/>
        </CarouselItem>
        <CarouselItem>
        <Image src={"/images/hero-4.jpg"} alt="hero image" width={1000} height={300} className="block w-full object-cover"/>
        </CarouselItem>
      </CarouselContent>
      <CarouselPrevious className="bg-gray-400 left-5 w-10 h-10 cursor-pointer"/>
      <CarouselNext className="bg-gray-400 right-5 w-10 h-10 cursor-pointer"/>
    </Carousel>
  );
}

export default Hero;
