import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = () => {
    login();
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center">
      <Card className="w-[500px] rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300">
        <CardContent className="p-8 space-y-8">
          {/* Header */}
          <div className="text-center">
            <h1 className="text-4xl font-bold">Product Catalog</h1>

            <p className="text-gray-500 mt-2">Login Dashboard</p>
          </div>

          {/* Welcome */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl p-6 text-white shadow-lg">
            <h2 className="text-2xl font-bold"> Welcome</h2>

            <p className="text-blue-100">Silahkan login untuk melanjutkan</p>
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label>Email</Label>

            <Input type="email" placeholder="Masukkan email..." className="h-11" />
          </div>

          {/* Password */}
          <div className="space-y-2">
            <Label>Password</Label>

            <Input type="password" placeholder="Masukkan password..." className="h-11" />
          </div>

          {/* Button */}
          <Button onClick={handleLogin} className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-lg transition-all duration-300 hover:scale-[1.02]">
            Login
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

export default Login;
