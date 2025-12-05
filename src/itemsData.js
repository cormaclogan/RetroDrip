// 🛍️ Data Structure with Subcategories
export const itemsData = [
  { name: "Polo Shirt", category: "Mens", subcategory: "Tops" },
  { name: "Trousers", category: "Mens", subcategory: "Bottoms" },
  { name: "Socks", category: "Mens", subcategory: "Accessories" },
  { name: "Boxers", category: "Mens", subcategory: "Underwear" },

  { name: "Bra", category: "Ladies", subcategory: "Underwear" },
  { name: "Knickers", category: "Ladies", subcategory: "Underwear" },
  { name: "Blouse", category: "Ladies", subcategory: "Tops" },
  { name: "Skirt", category: "Ladies", subcategory: "Bottoms" },
  { name: "Hat", category: "Ladies", subcategory: "Accessories" },

  { name: "T-Shirt", category: "Kids", subcategory: "Tops" },
  { name: "Pants", category: "Kids", subcategory: "Bottoms" },
  { name: "Gloves", category: "Kids", subcategory: "Accessories" },
  { name: "Hat", category: "Kids", subcategory: "Accessories" },

  { name: "Sandals", category: "Footwear", subcategory: "Casual" },
  { name: "Heels", category: "Footwear", subcategory: "Casual" },
  { name: "Hiking Boots", category: "Footwear", subcategory: "Sport/Work" },
  { name: "Dress Shoes", category: "Footwear", subcategory: "Formal" },
  { name: "Slippers", category: "Footwear", subcategory: "Casual" },
  { name: "Wellingtons", category: "Footwear", subcategory: "Sport/Work" },
  { name: "Flip Flops", category: "Footwear", subcategory: "Casual" },

  { name: "Shoes", category: "Footwear", subcategory: "Casual" },
  { name: "Boots", category: "Footwear", subcategory: "Sport/Work" },
  { name: "Runners", category: "Footwear", subcategory: "Sport/Work" },
];

// ⚙️ Helper to get a structured categories map
export const getCategoriesMap = (items) => {
  return items.reduce((acc, item) => {
    // Ensure the main category exists
    if (!acc[item.category]) {
      acc[item.category] = new Set();
    }
    // Add the subcategory to the set for that main category
    acc[item.category].add(item.subcategory);
    return acc;
  }, {});
};

// Pre-calculate the categories map for efficiency
export const categoriesMap = getCategoriesMap(itemsData);
export const mainCategories = Object.keys(categoriesMap);
