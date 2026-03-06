import CarnivalSUV from "../assets/images/SportageSUV.webp";

import { carnivalImagesByColor } from "./sportageSliderImages";

export const autos = [
  {
    id: "kia-carnival",
    modelo: "Carnival",
    nombre: "Carnival",
    href: "/kia-carnival",
    target: "",
    esExterna: false,
    esNuevo: true,
    foto: CarnivalSUV,
    colors: carnivalImagesByColor,
    precio: (
      <>
        <p className="text-sm font-bold py-0.5">
          <span className="font-regular text-kia-gray">Desde</span> $65.000 USD
          EX 2.2R A/T*
        </p>
        <p className="text-sm font-bold py-0.5">$75.000 SX 2.2R A/T*</p>
      </>
    ),
  },
];
