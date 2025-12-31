import { useState, useMemo, useEffect, useRef } from 'react';
import { products, categories } from '@/data/products';
import ProductCard from './ProductCard';
import SearchSection from './SearchSection';

const ProductsSection = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('الكل');
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 8;

  const productsGridRef = useRef<HTMLDivElement>(null); // Ref للـ grid

  // تصفية المنتجات بناءً على البحث والفئة
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        selectedCategory === 'الكل' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  // Pagination
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  // إعادة الصفحة الأولى عند تغيير البحث أو الفئة
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategory]);

  // دالة لتغيير الصفحة + Scroll بمسافة ثابتة لكل الأزرار
  const handlePageChange = (page: number) => {
    setCurrentPage((prevPage) => {
      const newPage = page;

      if (productsGridRef.current) {
        const yOffset = -80; // تعديل حسب ارتفاع الهيدر
        const y =
          productsGridRef.current.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }

      return newPage;
    });
  };

  return (
    <section id="products" className="py-16 bg-background" dir="rtl">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            منتجاتنا <span className="text-gradient-gold">المميزة</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            اكتشف مجموعتنا الفريدة من الأثاث الفاخر المصمم بعناية لتناسب جميع
            الأذواق والمساحات
          </p>
        </div>

        {/* Search & Filter */}
        <SearchSection
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          categories={categories}
        />

        {/* Products Grid */}
        <div ref={productsGridRef} className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {currentProducts.map((product, index) => (
            <div
              key={product.id}
              className="animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted-foreground text-lg">
              لم يتم العثور على منتجات مطابقة لبحثك
            </p>
          </div>
        )}

        {/* Pagination with page numbers */}
        {totalPages > 1 && (
          <div className="flex justify-center mt-8 gap-2 flex-row-reverse">


            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => handlePageChange(page)}
                className={`px-4 py-2 rounded ${
                  currentPage === page ? 'bg-blue-500 text-white' : 'bg-gray-200'
                }`}
              >
                {page}
              </button>
            ))}


          </div>
        )}
      </div>
    </section>
  );
};

export default ProductsSection;
