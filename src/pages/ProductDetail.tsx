import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { products } from "@/data/products";
import { ShoppingCart, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Product, useCart } from '@/contexts/CartContext';
import { toast } from "@/components/ui/sonner";

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === Number(id));
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (!product) {
    return <p>Product not found</p>;
  }

  // إضافة المنتج للسلة ثم الرجوع للصفحة الرئيسية
  const handleAddToCart = () => {
    addToCart(product);
    toast.success('تمت إضافة المنتج إلى السلة', {
      description: product.name,
    });
    navigate("/"); // الرجوع للهوم بعد الإضافة
  };

  const handleGoBack = () => {
    navigate("/");
  };

  return (
    <div
      style={{
        ...styles.container,
        flexDirection: isMobile ? "column" : "row",
        padding: isMobile ? "20px" : "50px",
        gap: isMobile ? "20px" : "50px",
      }}
    >
      {isMobile ? (
        <>
          {/* الموبايل: الصورة فوق، التفاصيل + الأزرار تحت */}
          <div style={styles.imageContainer}>
            <img
              src={product.image}
              alt={product.name}
              style={{
                ...styles.image,
                maxHeight: "50vh",
              }}
            />
          </div>

          <div
            style={{
              ...styles.details,
              alignItems: "center",
              textAlign: "center",
            }}
          >
            <h1 style={styles.name}>{product.name}</h1>
            <p style={styles.price}>${product.price}</p>
            <p style={styles.description}>{product.description}</p>

            <div style={styles.buttonsContainer}>
              <Button
                onClick={handleGoBack}
                size="lg"
                className="mb-4 bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium gap-4 rounded-full py-5"
              >
                <ArrowLeft size={28} />
                العودة للمنتجات
              </Button>

              <Button 
                onClick={handleAddToCart}
                size="lg"
                className="bg-primary hover:bg-accent text-primary-foreground font-medium gap-4 rounded-full py-5"
              >
                <ShoppingCart size={28} />
                أضف للسلة
              </Button>
            </div>
          </div>
        </>
      ) : (
        <>
          {/* اللاب/تاب: التفاصيل على اليسار */}
          <div
            style={{
              ...styles.details,
              alignItems: "flex-start",
              textAlign: "left",
            }}
          >
            <h1 style={styles.name}>{product.name}</h1>
            <p style={styles.price}>${product.price}</p>
            <p style={styles.description}>{product.description}</p>

            <div style={styles.buttonsContainer}>
              <Button
                onClick={handleGoBack}
                size="lg"
                className="mb-4 bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium gap-4 rounded-full py-5"
              >
                <ArrowLeft size={28} />
                العودة للمنتجات
              </Button>

              <Button
                onClick={handleAddToCart}
                size="lg"
                className="bg-primary hover:bg-accent text-primary-foreground font-medium gap-4 rounded-full py-5"
              >
                <ShoppingCart size={28} />
                أضف للسلة
              </Button>
            </div>
          </div>

          {/* الصورة على اليمين */}
          <div style={styles.imageContainer}>
            <img
              src={product.image}
              alt={product.name}
              style={{
                ...styles.image,
                maxHeight: "80vh",
              }}
            />
          </div>
        </>
      )}
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    display: "flex",
    width: "100vw",
    minHeight: "100vh",
    boxSizing: "border-box",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f9f9f9",
  },
  imageContainer: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
  },
  image: {
    width: "100%",
    borderRadius: "10px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
    objectFit: "cover",
  },
  details: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  buttonsContainer: {
    display: "flex",
    flexDirection: "column",
    width: "340px",
    gap: "20px",
    marginTop: "20px",
  },
  name: {
    fontSize: "40px",
    marginBottom: "10px",
  },
  price: {
    fontSize: "32px",
    color: "#007BFF",
    marginBottom: "10px",
  },
  description: {
    fontSize: "18px",
    color: "#555",
    maxWidth: "700px",
  },
};

export default ProductDetail;
