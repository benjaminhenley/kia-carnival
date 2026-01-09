import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/kia-sportage/",
});
// export default defineConfig({
//   css: {
//     postcss: {
//       plugins: [require('tailwindcss'), require('autoprefixer')],
//     },
//   },
//   plugins: [react()],
// });
