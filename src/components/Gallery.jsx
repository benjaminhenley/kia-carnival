import React from "react";
import { images } from "../data/gallery";
import MobileSlider from "./MobileSlider";
import CarnivalPdf from "../assets/pdf/Ficha-Tecnica-Nueva_Sportage_25.pdf";
import PillButton from "./ui/PillButton";
import CarnivalVideo from "../assets/videos/sportage-hero-desktop.mp4";
import CarnivalVideoMobile from "../assets/videos/sportage-hero-mobile.mp4";

const GalleryImage = ({ image, onImageClick, className = "" }) => (
  <img
    src={image.src.desktop}
    alt={image.alt}
    className={`w-full h-full object-cover cursor-pointer ${className}`}
    onClick={() => onImageClick(image)}
  />
);

const Gallery = ({ onImageClick }) => {
  return (
    <section className="bg-white px-4 py-10  md:p-20">
      <div className=" mx-auto">
        <h4 className="mb-2 md:mb-3">Características destacadas</h4>
        <h2 className="font-bold mb-4 md:mb-5">
          Diseño pensado para viajar mejor
        </h2>
        <h5 className="mb-8 md:mb-16">
          La Carnival redefine lo que significa viajar con estilo: combina un
          diseño elegante, un interior sorprendentemente amplio y tecnología
          pensada para simplificar cada momento, ofreciendo un nivel de confort
          que transforma cada recorrido.
        </h5>

        {/* Mobile Slider View */}
        <div className="block lg:hidden">
          <MobileSlider images={images} onImageClick={onImageClick} />
        </div>

        {/* Desktop Grid View - Better overflow handling */}
        <div
          className="hidden lg:block"
          style={{ height: "640px", maxHeight: "640px", overflow: "hidden" }}>
          <div className="grid grid-cols-2 h-full">
            {/* Left Column */}
            <div className="h-full w-full col-span-1 grid grid-rows-3 overflow-hidden">
              {/* First image takes up full height */}
              <div className="h-full w-full overflow-hidden row-span-2">
                {/* <GalleryImage image={images[0]} onImageClick={onImageClick} />*/}
                <video
                  src={CarnivalVideo}
                  autoplay
                  loop
                  muted
                  playsinline
                  controls
                  class="w-full h-full object-cover">
                  Your browser does not support the video tag.
                </video>
              </div>
              <div className="h-full w-full overflow-hidden row-span-1 flex flex-row">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex-1 h-full overflow-hidden">
                    <GalleryImage
                      image={images[i]}
                      onImageClick={onImageClick}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column */}
            <div className="grid grid-rows-2 h-full overflow-hidden">
              {/* Bottom row divided into two images */}
              {[
                [4, 5],
                [6, 7],
              ].map((pair, rowIdx) => (
                <div key={rowIdx} className="grid grid-cols-2 overflow-hidden">
                  {pair.map((i) => (
                    <div key={i} className="overflow-hidden">
                      <GalleryImage
                        image={images[i]}
                        onImageClick={onImageClick}
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="my-10 flex justify-around items-center flex-col md:flex-row gap-5">
          <a href={CarnivalPdf} download="Ficha-Tecnica-Nueva_Sportage_25">
            <PillButton size="large" title="Ficha técnica Carnival" />
          </a>
          <a href="kia-carnival">
            <PillButton size="large" title="Quiero mi Carnival" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
