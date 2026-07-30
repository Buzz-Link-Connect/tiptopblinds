import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check, Minus, Plus, Scale } from "lucide-react";
import { Button } from "@/components/ui/button";
import { productCategories, SubProduct, ProductCategory } from "@/data/products";

interface CompareItem {
  category: ProductCategory;
  product: SubProduct;
}

interface ProductComparisonProps {
  isOpen: boolean;
  onClose: () => void;
  initialProducts?: CompareItem[];
}

const comparisonAttributes = [
  { key: "lightControl", label: "Light Control" },
  { key: "privacy", label: "Privacy" },
  { key: "insulation", label: "Insulation" },
  { key: "maintenance", label: "Easy Maintenance" },
  { key: "motorisation", label: "Motorisation Available" },
  { key: "childSafe", label: "Child Safe Options" },
  { key: "moistureResistant", label: "Moisture Resistant" },
  { key: "outdoorUse", label: "Outdoor Use" },
];

// Product ratings for comparison (based on product characteristics)
const productRatings: Record<string, Record<string, number | boolean>> = {
  "roller-blinds": { lightControl: 4, privacy: 4, insulation: 3, maintenance: 5, motorisation: true, childSafe: true, moistureResistant: 3, outdoorUse: false },
  "venetian-blinds": { lightControl: 5, privacy: 4, insulation: 3, maintenance: 4, motorisation: true, childSafe: true, moistureResistant: 4, outdoorUse: false },
  "vertical-blinds": { lightControl: 4, privacy: 4, insulation: 3, maintenance: 4, motorisation: true, childSafe: true, moistureResistant: 3, outdoorUse: false },
  "roman-blinds": { lightControl: 3, privacy: 4, insulation: 4, maintenance: 3, motorisation: true, childSafe: true, moistureResistant: 2, outdoorUse: false },
  "honeycomb-blinds": { lightControl: 4, privacy: 5, insulation: 5, maintenance: 4, motorisation: true, childSafe: true, moistureResistant: 3, outdoorUse: false },
  "panel-glide-blinds": { lightControl: 4, privacy: 4, insulation: 3, maintenance: 4, motorisation: true, childSafe: true, moistureResistant: 3, outdoorUse: false },
  "sheer-curtains": { lightControl: 2, privacy: 2, insulation: 2, maintenance: 3, motorisation: true, childSafe: true, moistureResistant: 2, outdoorUse: false },
  "blockout-curtains": { lightControl: 5, privacy: 5, insulation: 5, maintenance: 3, motorisation: true, childSafe: true, moistureResistant: 2, outdoorUse: false },
  "s-fold-curtains": { lightControl: 3, privacy: 4, insulation: 4, maintenance: 3, motorisation: true, childSafe: true, moistureResistant: 2, outdoorUse: false },
  "pinch-pleat-curtains": { lightControl: 4, privacy: 4, insulation: 4, maintenance: 3, motorisation: true, childSafe: true, moistureResistant: 2, outdoorUse: false },
  "eyelet-curtains": { lightControl: 3, privacy: 4, insulation: 3, maintenance: 3, motorisation: false, childSafe: true, moistureResistant: 2, outdoorUse: false },
  "motorised-curtains": { lightControl: 4, privacy: 4, insulation: 4, maintenance: 4, motorisation: true, childSafe: true, moistureResistant: 2, outdoorUse: false },
  "basswood-shutters": { lightControl: 5, privacy: 5, insulation: 4, maintenance: 4, motorisation: false, childSafe: true, moistureResistant: 2, outdoorUse: false },
  "pvc-shutters": { lightControl: 5, privacy: 5, insulation: 4, maintenance: 5, motorisation: false, childSafe: true, moistureResistant: 5, outdoorUse: false },
  "aluminium-shutters": { lightControl: 4, privacy: 4, insulation: 3, maintenance: 5, motorisation: false, childSafe: true, moistureResistant: 5, outdoorUse: true },
  "bifold-shutters": { lightControl: 5, privacy: 5, insulation: 4, maintenance: 4, motorisation: false, childSafe: true, moistureResistant: 3, outdoorUse: false },
  "sliding-shutters": { lightControl: 5, privacy: 5, insulation: 4, maintenance: 4, motorisation: false, childSafe: true, moistureResistant: 3, outdoorUse: false },
  "specialty-shape-shutters": { lightControl: 4, privacy: 4, insulation: 3, maintenance: 4, motorisation: false, childSafe: true, moistureResistant: 3, outdoorUse: false },
  "folding-arm-awnings": { lightControl: 4, privacy: 2, insulation: 2, maintenance: 4, motorisation: true, childSafe: true, moistureResistant: 4, outdoorUse: true },
  "straight-drop-awnings": { lightControl: 4, privacy: 4, insulation: 3, maintenance: 4, motorisation: true, childSafe: true, moistureResistant: 4, outdoorUse: true },
  "pivot-arm-awnings": { lightControl: 4, privacy: 2, insulation: 2, maintenance: 4, motorisation: false, childSafe: true, moistureResistant: 4, outdoorUse: true },
  "motorised-awnings": { lightControl: 4, privacy: 3, insulation: 2, maintenance: 4, motorisation: true, childSafe: true, moistureResistant: 4, outdoorUse: true },
  "outdoor-blinds": { lightControl: 4, privacy: 4, insulation: 3, maintenance: 4, motorisation: true, childSafe: true, moistureResistant: 5, outdoorUse: true },
  "cafe-blinds": { lightControl: 3, privacy: 3, insulation: 3, maintenance: 4, motorisation: false, childSafe: true, moistureResistant: 5, outdoorUse: true },
};

const RatingDots = ({ rating }: { rating: number }) => {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((dot) => (
        <div
          key={dot}
          className={`w-2 h-2 rounded-full ${
            dot <= rating ? "bg-accent" : "bg-muted"
          }`}
        />
      ))}
    </div>
  );
};

const ProductComparison = ({ isOpen, onClose, initialProducts = [] }: ProductComparisonProps) => {
  const [selectedProducts, setSelectedProducts] = useState<CompareItem[]>(initialProducts);
  const [isSelectingProduct, setIsSelectingProduct] = useState(false);

  const addProduct = (category: ProductCategory, product: SubProduct) => {
    if (selectedProducts.length < 4 && !selectedProducts.some(p => p.product.slug === product.slug)) {
      setSelectedProducts([...selectedProducts, { category, product }]);
    }
    setIsSelectingProduct(false);
  };

  const removeProduct = (slug: string) => {
    setSelectedProducts(selectedProducts.filter(p => p.product.slug !== slug));
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-background/95 backdrop-blur-xs overflow-y-auto"
      >
        <div className="container mx-auto px-6 py-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <Scale className="w-6 h-6 text-accent" />
              <h2 className="text-2xl font-serif font-semibold text-foreground">
                Compare Products
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Close comparison"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Product Selector */}
          {isSelectingProduct ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-secondary rounded-sm p-6 mb-8"
            >
              <h3 className="font-semibold text-foreground mb-4">Select a product to compare</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {productCategories.map((category) => (
                  <div key={category.slug}>
                    <h4 className="text-sm font-medium text-accent mb-2">{category.name}</h4>
                    <div className="space-y-1">
                      {category.subProducts.map((product) => {
                        const isSelected = selectedProducts.some(p => p.product.slug === product.slug);
                        return (
                          <button
                            key={product.slug}
                            onClick={() => !isSelected && addProduct(category, product)}
                            disabled={isSelected}
                            className={`w-full text-left px-3 py-2 text-sm rounded-sm transition-colors ${
                              isSelected
                                ? "bg-muted text-muted-foreground cursor-not-allowed"
                                : "hover:bg-muted text-foreground"
                            }`}
                          >
                            {product.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
              <Button
                variant="ghost"
                onClick={() => setIsSelectingProduct(false)}
                className="mt-4"
              >
                Cancel
              </Button>
            </motion.div>
          ) : (
            <div className="mb-8">
              <Button
                onClick={() => setIsSelectingProduct(true)}
                variant="premiumOutline"
                disabled={selectedProducts.length >= 4}
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Product to Compare
                {selectedProducts.length > 0 && ` (${selectedProducts.length}/4)`}
              </Button>
            </div>
          )}

          {/* Comparison Table */}
          {selectedProducts.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px]">
                <thead>
                  <tr>
                    <th className="text-left p-4 bg-secondary font-medium text-foreground rounded-tl-sm">
                      Features
                    </th>
                    {selectedProducts.map((item, index) => (
                      <th
                        key={item.product.slug}
                        className={`p-4 bg-secondary text-center ${
                          index === selectedProducts.length - 1 ? "rounded-tr-sm" : ""
                        }`}
                      >
                        <div className="flex items-center justify-center gap-2 mb-2">
                          <span className="font-semibold text-foreground">
                            {item.product.name}
                          </span>
                          <button
                            onClick={() => removeProduct(item.product.slug)}
                            className="p-1 text-muted-foreground hover:text-destructive transition-colors"
                            aria-label={`Remove ${item.product.name}`}
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {item.category.name}
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparisonAttributes.map((attr, rowIndex) => (
                    <tr
                      key={attr.key}
                      className={rowIndex % 2 === 0 ? "bg-background" : "bg-secondary/50"}
                    >
                      <td className="p-4 font-medium text-foreground">
                        {attr.label}
                      </td>
                      {selectedProducts.map((item) => {
                        const rating = productRatings[item.product.slug]?.[attr.key];
                        return (
                          <td key={item.product.slug} className="p-4 text-center">
                            {typeof rating === "boolean" ? (
                              rating ? (
                                <Check className="w-5 h-5 text-accent mx-auto" />
                              ) : (
                                <Minus className="w-5 h-5 text-muted-foreground mx-auto" />
                              )
                            ) : (
                              <div className="flex justify-center">
                                <RatingDots rating={rating || 0} />
                              </div>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                  {/* Ideal For row */}
                  <tr className="bg-background">
                    <td className="p-4 font-medium text-foreground">Ideal For</td>
                    {selectedProducts.map((item) => (
                      <td key={item.product.slug} className="p-4 text-center">
                        <div className="flex flex-wrap justify-center gap-1">
                          {item.product.idealFor.slice(0, 3).map((use) => (
                            <span
                              key={use}
                              className="text-xs bg-accent/10 text-accent px-2 py-1 rounded-sm"
                            >
                              {use}
                            </span>
                          ))}
                        </div>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-16 bg-secondary rounded-sm">
              <Scale className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">
                No products selected
              </h3>
              <p className="text-muted-foreground mb-6">
                Add up to 4 products to compare their features side by side.
              </p>
              <Button onClick={() => setIsSelectingProduct(true)} variant="premium">
                <Plus className="w-4 h-4 mr-2" />
                Add First Product
              </Button>
            </div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ProductComparison;
