import { ShoppingCart, Eye } from 'lucide-react';
import { Product } from '@/contexts/CartContext';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom'; // React Router

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart } = useCart();
  const navigate = useNavigate(); // التنقل

  const handleAddToCart = () => {
    addToCart(product);
    toast.success('تمت إضافة المنتج إلى السلة', {
      description: product.name,
    });
  };

  const goToDetailPage = () => {
    navigate(`/detail/${product.id}`); // الانتقال لصفحة detail
  };

  return (
    <div className="group bg-card rounded-xl overflow-hidden shadow-card hover:shadow-elegant transition-all duration-500 hover-lift">
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Overlay on Hover */}
        <div className="absolute inset-0 bg-foreground/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <button
            onClick={goToDetailPage}
            className="w-12 h-12 rounded-full bg-background/90 text-foreground flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all transform scale-0 group-hover:scale-100 duration-300"
            style={{ transitionDelay: '0.1s' }}
          >
            <Eye size={20} />
          </button>
          <button
            onClick={handleAddToCart}
            className="w-12 h-12 rounded-full bg-accent text-accent-foreground flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all transform scale-0 group-hover:scale-100 duration-300"
            style={{ transitionDelay: '0.2s' }}
          >
            <ShoppingCart size={20} />
          </button>
        </div>

        {/* Category Badge */}
        <span className="absolute top-3 right-3 px-3 py-1 bg-primary/90 text-primary-foreground text-xs rounded-full font-medium">
          {product.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-5 space-y-3">
        <h3 className="text-lg font-bold text-foreground line-clamp-1 group-hover:text-accent transition-colors">
          {product.name}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center justify-between pt-2">
          <span className="text-xl font-bold text-accent">
            {product.price} جنيه
          </span>
          <Button
            onClick={handleAddToCart}
            size="sm"
            className="bg-primary hover:bg-accent text-primary-foreground font-medium gap-2 rounded-full"
          >
            <ShoppingCart size={16} />
            أضف للسلة
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
