import React, { ReactElement } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { secureStorage } from "../../services/securestorage.service";

interface ProtectedRouteProps {
  element: ReactElement;
}

const ProtectedRoute = ({ element }: ProtectedRouteProps): ReactElement => {
  const location = useLocation();
  const userData = secureStorage.get("account");
  const user = userData ? JSON.parse(userData) : null;

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return (
    <>
      {element}
    </>
  );
};

export default ProtectedRoute;
