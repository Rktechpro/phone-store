import { FC } from "react";
import Layout from "./Layout";
import ChildrenInterface from "../interface/children.interface";
const Mainlayout: FC<ChildrenInterface> = ({ children }) => {
  return <Layout>{children}</Layout>;
};

export default Mainlayout;
