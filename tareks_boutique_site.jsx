import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Image from "next/image";

export default function LandingPage() {
  const [cart, setCart] = useState([]);
  const [isCheckout, setIsCheckout] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [products, setProducts] = useState([
    { id: 1, name: "Stylish Caps", price: 25, img: "/cap.png" },
    { id: 2, name: "Trendy Bags", price: 45, img: "/bag.png" },
    { id: 3, name: "Accessories", price: 15, img: "/accessory.png" },
  ]);

  const [previewImg, setPreviewImg] = useState(null);
  const [editPreviewImg, setEditPreviewImg] = useState({});

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  const totalPrice = cart.reduce((total, item) => total + item.price, 0);

  const addProduct = (newProduct) => {
    setProducts([...products, { id: Date.now(), ...newProduct }]);
  };

  const removeProduct = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#2e3c34] text-white flex flex-col items-center px-6">
      {/* Header Section */}
      <header className="w-full max-w-5xl flex justify-between items-center py-6">
        <div className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="Tarek's Trend Boutique Logo"
            width={50}
            height={50}
          />
          <h1 className="text-2xl font-bold">Tarek's Trend Boutique</h1>
        </div>
        <nav className="hidden md:flex gap-6 text-lg">
          <a href="#caps" className="hover:text-gray-300">Caps</a>
          <a href="#bags" className="hover:text-gray-300">Bags</a>
          <a href="#accessories" className="hover:text-gray-300">Accessories</a>
          <a href="#contact" className="hover:text-gray-300">Contact</a>
          <button onClick={() => setIsCheckout(!isCheckout)} className="relative">
            🛒 Cart ({cart.length})
          </button>
          <button onClick={() => setShowAdmin(!showAdmin)} className="ml-4">
            ⚙️ Admin
          </button>
        </nav>
      </header>

      {/* Hero Section */}
      <motion.section
        className="flex flex-col items-center text-center mt-12"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Discover Your Style
        </h2>
        <p className="text-lg text-gray-300 max-w-2xl mb-6">
          Premium caps, stylish bags, and trendy accessories crafted to elevate your everyday look.
        </p>
        <Button className="bg-white text-[#2e3c34] hover:bg-gray-200 text-lg px-6 py-3 rounded-2xl shadow-md">
          Shop Now
        </Button>
      </motion.section>

      {/* Products Section */}
      <section id="products" className="grid md:grid-cols-3 gap-6 mt-16 max-w-5xl w-full">
        {products.map((product) => (
          <Card key={product.id} className="bg-[#3a4b42] text-center rounded-2xl shadow-lg">
            <CardContent className="p-6">
              <Image src={product.img} alt={product.name} width={120} height={120} className="mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
              <p className="text-gray-300 mb-2">${product.price}</p>
              <Button
                onClick={() => addToCart(product)}
                className="bg-white text-[#2e3c34] hover:bg-gray-200"
              >
                Add to Cart
              </Button>
            </CardContent>
          </Card>
        ))}
      </section>

      {/* Admin Panel */}
      {showAdmin && (
        <section className="fixed bottom-0 left-0 bg-[#3a4b42] w-full md:w-1/2 p-6 shadow-lg overflow-y-auto max-h-[70vh]">
          <h2 className="text-2xl font-bold mb-4">Admin Panel - Manage Products</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const name = e.target.name.value;
              const price = parseFloat(e.target.price.value);
              const img = previewImg || e.target.img.value;
              if (name && price && img) {
                addProduct({ name, price, img });
                e.target.reset();
                setPreviewImg(null);
              }
            }}
            className="flex flex-col gap-3 mb-6"
          >
            <input name="name" placeholder="Product Name" className="p-2 rounded text-black" />
            <input name="price" type="number" placeholder="Price" className="p-2 rounded text-black" />
            <input name="img" placeholder="Image URL" className="p-2 rounded text-black" />
            <input type="file" accept="image/*" onChange={(e) => {
              const file = e.target.files[0];
              if (file) setPreviewImg(URL.createObjectURL(file));
            }} />
            {previewImg && <img src={previewImg} alt="Preview" className="h-24 object-contain" />}
            <Button type="submit" className="bg-white text-[#2e3c34] hover:bg-gray-200">Add Product</Button>
          </form>

          <div className="space-y-4">
            {products.map((p) => (
              <div key={p.id} className="flex justify-between items-center bg-[#2e3c34] p-3 rounded">
                <span>{p.name} - ${p.price}</span>
                <button
                  onClick={() => removeProduct(p.id)}
                  className="text-red-400 hover:text-red-600"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Checkout Section */}
      {isCheckout && (
        <section className="fixed top-0 right-0 bg-[#3a4b42] w-80 h-full shadow-lg p-6 overflow-y-auto">
          <h2 className="text-2xl font-bold mb-4">Your Cart</h2>
          {cart.length === 0 ? (
            <p className="text-gray-300">Your cart is empty</p>
          ) : (
            <>
              {cart.map((item, index) => (
                <div key={index} className="flex justify-between items-center mb-4">
                  <span>{item.name} - ${item.price}</span>
                  <button
                    onClick={() => removeFromCart(index)}
                    className="text-red-400 hover:text-red-600"
                  >
                    Remove
                  </button>
                </div>
              ))}
              <div className="mt-6 border-t border-gray-500 pt-4">
                <p className="text-lg font-semibold">Total: ${totalPrice}</p>
                <Button className="w-full mt-4 bg-white text-[#2e3c34] hover:bg-gray-200">
                  Confirm Order
                </Button>
              </div>
            </>
          )}
        </section>
      )}

      {/* Footer */}
      <footer id="contact" className="mt-20 py-10 w-full text-center border-t border-gray-600">
        <p className="text-gray-300">© {new Date().getFullYear()} Tarek's Trend Boutique. All rights reserved.</p>
      </footer>
    </div>
  );
}
