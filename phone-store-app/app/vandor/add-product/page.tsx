import Vandorcreateproduct from "@/components/Vandor/Vandorcreateproduct";
import { Suspense } from "react";

const AddProductRouter = () => {
  return (
    <div>
      <Suspense fallback={<div>Loading products...</div>}>
        <Vandorcreateproduct />
      </Suspense>
    </div>
  );
};

export default AddProductRouter;
