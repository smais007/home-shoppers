"use client";

import { useState } from "react";

import Image, { type StaticImageData } from "next/image";

import produt1 from "@/assets/product-1.jpg";
import produt2 from "@/assets/product-2.png";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const products: Array<{
  id: number;
  name: string;
  price: number;
  image: StaticImageData;
}> = [
  {
    id: 1,
    name: "হাফ কোর্সঃ ২০০ মিলি তেল + ১৫০ গ্রাম হেয়ার প্যাক",
    price: 710,
    image: produt1,
  },
  {
    id: 2,
    name: "ফুল কোর্সঃ ৪০০ মিলি তেল + ২৫০ গ্রাম হেয়ার প্যাক",
    price: 1100,
    image: produt2,
  },
];

export default function OrderForm() {
  const [selectedProduct, setSelectedProduct] = useState(products[0]);
  const [quantity, setQuantity] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    phone: "",
  });

  const subtotal = selectedProduct.price * quantity;
  const shipping = 0;
  const total = subtotal + shipping;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const placeOrder = () => {
    alert(
      `✅ Order placed!\n\nProduct: ${selectedProduct.name}\nQuantity: ${quantity}\nTotal: $${total}\n\nShipping To:\n${formData.name}\n${formData.address}\n${formData.phone}`,
    );
  };

  return (
    <div className="container mx-auto px-6 py-20 lg:py-32">
      <div className="flex items-center justify-center">
        <h3 className="px-3 text-center text-3xl">অর্ডার করতে আপনার সঠিক তথ্য দিয়ে ফরমটি পুরুন করুন</h3>
      </div>
      <div className="mx-auto flex max-w-6xl flex-col gap-6 p-6 lg:flex-row">
        {/* LEFT: Order Form */}
        <Card className="flex-1 shadow-md">
          <CardHeader>
            <CardTitle className="text-xl font-semibold">আপনি কোন কম্বোটি নিতে চান?</CardTitle>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Product Selection */}
            {/* <div>
            <h1 className="">আপনি কোন কম্বোটি নিতে চান?</h1>
          </div> */}
            <div className="grid gap-4 sm:grid-cols-2">
              {products.map((product) => (
                <Card
                  key={product.id}
                  className={`cursor-pointer border-2 transition ${
                    selectedProduct.id === product.id ? "border-green-500" : "border-transparent hover:border-gray-300"
                  }`}
                  onClick={() => setSelectedProduct(product)}
                >
                  <CardContent className="flex items-center space-x-4 p-4 text-center">
                    <Image
                      src={product.image}
                      alt={product.name}
                      width={96}
                      height={96}
                      className="mb-3 h-24 w-24 rounded-2xl object-contain"
                    />
                    <div className="text-left">
                      <p className="font-medium">{product.name}</p>
                      <p className="text-gray-500">${product.price}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center gap-3">
              <span className="font-medium">Quantity:</span>
              <Button variant="outline" size="icon" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                −
              </Button>
              <span className="w-8 text-center">{quantity}</span>
              <Button variant="outline" size="icon" onClick={() => setQuantity(quantity + 1)}>
                +
              </Button>
            </div>

            {/* Billing Info */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold">Billing Information</h3>
              <Input name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} />
              <Input name="address" placeholder="Address" value={formData.address} onChange={handleChange} />
              <Input name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} />
              <Badge className="mt-2 bg-green-500 text-white">Free Shipping</Badge>
            </div>
          </CardContent>
        </Card>

        {/* RIGHT: Order Summary */}
        <Card className="flex flex-1 flex-col justify-between shadow-md">
          <div>
            <CardHeader>
              <CardTitle className="text-xl font-semibold">Order Summary</CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Product Info */}
              <div className="flex justify-between">
                <span>{selectedProduct.name}</span>
                <span>
                  {quantity} × ${selectedProduct.price}
                </span>
              </div>

              <hr />

              <div className="flex justify-between text-sm">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-sm text-green-600">
                <span>Shipping</span>
                <span>Free</span>
              </div>

              <div className="flex justify-between text-lg font-semibold">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>

              <p className="text-sm text-green-600">🎉 You qualify for free shipping!</p>

              {/* User Info */}
              {formData.name && (
                <div className="mt-6 space-y-1 border-t pt-4 text-sm">
                  <h4 className="text-base font-semibold">Shipping To</h4>
                  <div className="flex justify-between">
                    <div>
                      <p className="text-muted-foreground">Name:</p>
                      <p className="text-muted-foreground">Address:</p>
                      <p className="text-muted-foreground">Phone:</p>
                    </div>
                    <div className="text-right font-medium">
                      <p>{formData.name}</p>
                      <p>{formData.address}</p>
                      <p>{formData.phone}</p>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </div>

          {/* Bottom Button */}
          <div className="mt-auto border-t p-6">
            <Button
              className="w-full bg-green-600 text-white hover:bg-green-700"
              onClick={placeOrder}
              disabled={!formData.name || !formData.address || !formData.phone}
            >
              Place Order – ${total.toFixed(2)}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
