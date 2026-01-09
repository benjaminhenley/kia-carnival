import { useEffect, useRef } from "react";
import SportageVideo from "../assets/videos/sportage-hero-desktop.mp4";
import SportageVideoMobile from "../assets/videos/sportage-hero-mobile.mp4";

export const HomeBanner = () => {
  const mobileVideoRef = useRef(null);
  const desktopVideoRef = useRef(null);

  useEffect(() => {
    const playVideo = async (videoElement) => {
      if (videoElement) {
        try {
          // Ensure the video is muted before attempting to play
          videoElement.muted = true;
          await videoElement.play();
        } catch (error) {
          console.log("Autoplay was prevented:", error);
          // Fallback: try to play on user interaction
          const playOnInteraction = () => {
            videoElement.play().catch((e) => console.log("Play failed:", e));
            document.removeEventListener("touchstart", playOnInteraction);
            document.removeEventListener("click", playOnInteraction);
          };
          document.addEventListener("touchstart", playOnInteraction);
          document.addEventListener("click", playOnInteraction);
        }
      }
    };

    // Play mobile video
    playVideo(mobileVideoRef.current);
    // Play desktop video
    playVideo(desktopVideoRef.current);
  }, []);

  return (
    <div className="relative w-full h-[100vh] overflow-hidden mt-[-110px]">
      {/* Contenedor de imagen para móvil con proporción definida */}
      <div className="relative w-full h-full">
        {/* Imagen Mobile - Ahora con 100vh */}
        <video
          ref={mobileVideoRef}
          src={SportageVideoMobile}
          autoPlay
          loop
          muted
          playsInline
          className="block lg:hidden relative w-full h-full object-cover transition-opacity duration-500">
          Your browser does not support the video tag.
        </video>
        {/* Imagen Desktop */}
        <video
          ref={desktopVideoRef}
          src={SportageVideo}
          autoPlay
          loop
          muted
          playsInline
          className="hidden lg:block w-full h-full object-cover">
          Your browser does not support the video tag.
        </video>
        {/* Contenido - Ahora absolutamente posicionado tanto en móvil como en desktop */}
        <div className="absolute px-1 pb-3 inset-0 flex flex-col items-center justify-end text-white z-20">
          <h1 className="font-bold animate-fade-in">Nueva Sportage</h1>
          <p className="text-[1rem] py-1 xl:text-[1.5rem] 2xl:text-[2.5rem] 2xl:py-3 win:text-[1rem] win:py-1 mb-6 ">
            Inspiración sin límites
          </p>
        </div>
      </div>
    </div>
  );
};
