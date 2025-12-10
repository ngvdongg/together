import { Outlet } from "react-router-dom";
import Layout from "./Layout";

export default function PrivateLayout() {
  return (
    <Layout>
      <Outlet />
    </Layout>
  );
}
