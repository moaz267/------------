import { useCart } from '@/contexts/CartContext';
import { X, Plus, Minus, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CartDropdownProps {
  isOpen: boolean;
  onClose: () => void;
}

const CartDropdown = ({ isOpen, onClose }: CartDropdownProps) => {
  const { items, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();

  const handleWhatsAppCheckout = () => {
    const phoneNumber = '201060044708';
    const message = encodeURIComponent(
      `مرحباً، أود طلب المنتجات التالية:\n\n${items
        .map((item) => `• ${item.name} - الكمية: ${item.quantity} - السعر: ${item.price * item.quantity} جنيه`)
        .join('\n')}\n\nالإجمالي: ${totalPrice} جنيه`
    );
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-40"
        onClick={onClose}
      />

      {/* Dropdown */}
      <div className="absolute top-full left-0 mt-2 w-80 sm:w-96 bg-background rounded-lg shadow-elegant border border-border z-50 animate-slide-right overflow-hidden">
        <div className="p-4 border-b border-border flex items-center justify-between">
          <h3 className="text-lg font-bold text-foreground">سلة التسوق</h3>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-muted-foreground">السلة فارغة</p>
          </div>
        ) : (
          <>
            <div className="max-h-80 overflow-y-auto p-4 space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3 bg-muted/50 rounded-lg p-3 animate-fade-in"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-md"
                  />
                  <div className="flex-1">
                    <h4 className="font-medium text-sm text-foreground line-clamp-1">
                      {item.name}
                    </h4>
                    <p className="text-accent font-bold text-sm">
                      {item.price} جنيه
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="text-sm font-medium w-6 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-muted-foreground hover:text-destructive transition-colors"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>

            <div className="p-4 border-t border-border space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-foreground font-medium">الإجمالي:</span>
                <span className="text-xl font-bold text-accent">
                  {totalPrice} جنيه
                </span>
              </div>

              <Button
                onClick={handleWhatsAppCheckout}
                className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white font-medium gap-2"
              >
                <MessageCircle size={18} />
                أكمل الطلب عبر واتساب
              </Button>

              <button
                onClick={clearCart}
                className="w-full text-sm text-muted-foreground hover:text-destructive transition-colors"
              >
                إفراغ السلة
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default CartDropdown;
