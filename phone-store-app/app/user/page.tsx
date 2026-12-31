import CustomerProfile from "@/components/user/UserProfile";
import { Suspense } from "react";
const AcrountProfileRouter = () => {
  return (
    <Suspense>
      <CustomerProfile />;
    </Suspense>
  );
};

export default AcrountProfileRouter;
