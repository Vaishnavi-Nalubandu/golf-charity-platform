import type { ReactNode } from "react";
import { useEffect } from "react";
import { useApp } from "../context/AppContext";
import { useNavigate } from "./Router";

export function ProtectedRoute({
  children,
  adminOnly = false,
}: { children: ReactNode; adminOnly?: boolean }) {
  const { currentUser } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    if (!currentUser) {
      navigate("/login");
    } else if (adminOnly && currentUser.role !== "admin") {
      navigate("/dashboard");
    }
  }, [currentUser, adminOnly, navigate]);

  if (!currentUser) return null;
  if (adminOnly && currentUser.role !== "admin") return null;
  return <>{children}</>;
}
