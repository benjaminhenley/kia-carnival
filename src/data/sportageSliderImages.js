/* TODO This is a generated file, do not edit it directly. */

// Carnival images (currently 1 per color)
import Astra1 from "../assets/images/slider/carnival/carnival-astra-1.webp";
import Aurora1 from "../assets/images/slider/carnival/carnival-aurora-1.webp";
import Panthera1 from "../assets/images/slider/carnival/carnival-panthera-1.webp";
import Ceramic1 from "../assets/images/slider/carnival/carnival-ceramic-1.webp";
import Snow1 from "../assets/images/slider/carnival/carnival-snow-1.webp";

export const carnivalImagesByColor = [
  {
    id: "astra-blue",
    name: "Astra Blue",
    images: [Astra1],
    color: {
      outline: "#0B293B",
      shadow: "#0F3A54",
      background: "#124463",
    },
  },
  {
    id: "aurora-black",
    name: "Aurora Black Pearl",
    images: [Aurora1],
    color: {
      outline: "#05141F",
      shadow: "#05141F",
      background: "#1B171B",
    },
  },
  {
    id: "panthera-metal",
    name: "Panthera Metal",
    images: [Panthera1],
    color: {
      outline: "#4C4C4C",
      shadow: "#6B6B6B",
      background: "#7E7E7E",
    },
  },
  {
    id: "ceramic-silver",
    name: "Ceramic Silver",
    images: [Ceramic1],
    color: {
      outline: "#817F7F",
      shadow: "#A6A4A4",
      background: "#B8B6B6",
    },
  },
  {
    id: "snow-white",
    name: "Snow White Pearl",
    images: [Snow1],
    color: {
      outline: "#D6D6D6",
      shadow: "#EFEFEF",
      background: "#F6F6F6",
    },
  },
];

// Optional: quick lookup by id
export const carnivalById = Object.fromEntries(
  carnivalImagesByColor.map((variant) => [variant.id, variant])
);
