import { Navigate } from "react-router-dom";

export const ProtectedRoute = ({ element }) => {
  // Erişim kontrolü devre dışı; element direkt render ediliyor
  return element;
};

export default ProtectedRoute;
