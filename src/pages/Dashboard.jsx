import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

function Dashboard() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center">
      <Card className="w-[550px] rounded-2xl border shadow-xl hover:shadow-2xl transition-all duration-300">
        <CardContent className="p-8 space-y-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold">Product Catalog</h1>

            <p className="text-gray-500 mt-2">Dashboard</p>
          </div>

          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl p-6 text-white shadow-lg">
            <h2 className="text-2xl font-bold"> Welcome Back</h2>

            <p className="text-blue-100">Selamat datang di Product Catalog Dashboard</p>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-indigo-100 rounded-xl border p-6 flex justify-between items-center shadow-md hover:shadow-xl transition duration-300">
            <div>
              <p className="text-gray-500">Total Product</p>

              <h2 className="text-3xl font-bold">194</h2>
            </div>
          </div>

          <div className="flex justify-center gap-5 pt-3">
            <Button size="lg" className="w-56 h-12 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl" onClick={() => navigate("/products")}>
              Product Catalog
            </Button>

            <Button size="lg" className="w-40 h-12 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-xl shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default Dashboard;
