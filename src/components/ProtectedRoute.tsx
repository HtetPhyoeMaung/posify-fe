import { Navigate } from "react-router-dom";
import { sessionService } from "@/lib/session";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  // Check if user has a session
  const hasSession = sessionService.hasSession();

  // If no session, redirect to login
  if (!hasSession) {
    return <Navigate to="/login" replace />;
  }

  // If session exists, render the protected content
  return <>{children}</>;
};

export default ProtectedRoute;

