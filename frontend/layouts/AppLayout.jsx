import { Outlet } from "react-router-dom";

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-[#0d0f14] text-gray-200">
      <Outlet />
    </div>
  );
}
