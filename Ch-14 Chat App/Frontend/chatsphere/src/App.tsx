import { useEffect } from "react";
import { Outlet, useNavigate } from "react-router";

export default function App() {
  const navigate = useNavigate();

  useEffect(() => {
    navigate('/login');
  }, []);

  return (
    <div className="min-h-screen flex bg-white font-sans">
      <Outlet />
    </div>
  );
}