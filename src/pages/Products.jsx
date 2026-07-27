import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";

import { Card, CardContent, CardFooter } from "@/components/ui/card";

function Products() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data.products));
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="bg-white border-l-8 border-blue-600 rounded-xl shadow-lg p-5 flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold"> Product Catalog</h1>
        </div>

        <div className="flex gap-3">
          <Button onClick={() => navigate("/dashboard")}> Dashboard</Button>

          <Button
            variant="destructive"
            onClick={() => {
              localStorage.removeItem("isLogin");
              navigate("/login");
            }}
          >
            Logout
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <Card key={product.id} className="hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
            <CardContent className="p-4">
              <img src={product.thumbnail} alt={product.title} className="w-full h-48 object-contain" />

              <h2 className="font-bold text-lg mt-4 line-clamp-1">{product.title}</h2>

              <p className="text-sm text-gray-500 capitalize">{product.category}</p>
            </CardContent>

            <CardFooter className="px-4 pb-4">
              <div className="flex items-center justify-between w-full rounded-lg bg-slate-100 px-3 py-2">
                <span className="font-bold text-blue-600">${product.price}</span>

                <span className="font-semibold text-yellow-500">⭐ {product.rating}</span>
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default Products;
