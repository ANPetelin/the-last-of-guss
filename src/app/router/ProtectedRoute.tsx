import { useAuthStore } from "@/app/providers/store";
import { Header } from "@/shared/ui/Header";
import { Navigate } from "react-router-dom";

export const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const user = useAuthStore((state) => state.user);
  if (!user) return <Navigate to="/login" />;
  return (
    <div>
      <Header />
      {children}
    </div>
  );
};
