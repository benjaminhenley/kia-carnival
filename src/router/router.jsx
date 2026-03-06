import { createBrowserRouter } from "react-router-dom";
import Layout from "../routes/Layout";
import ErrorPage from "../routes/ErrorPage";
import Inicio from "../routes/Inicio";
import Form from "../routes/Form";

export const router = createBrowserRouter(
  [
    {
      element: <Layout />,
      errorElement: <ErrorPage />,
      path: "/",
      children: [
        {
          index: true,
          element: <Inicio />,
        },
        {
          path: "kia-carnival",
          element: <Form modelId="kia-carnival" />,
        },
      ],
    },
  ],
  {
    basename: "/kia-carnival",
  }
);
