export type MenuItem = {
  name: string;
  description?: string;
  price?: string;
};

export type MenuCategory = {
  id: string;
  title: string;
  subtitle?: string;
  note?: string;
  items: MenuItem[];
};

export const menuCategories: MenuCategory[] = [
  {
    id: "chocolates",
    title: "Chocolates",
    subtitle: "Handcrafted truffles, pralines & bars",
    items: [
      { name: "Milk Assortment Box", description: "A curated selection of house-made milk chocolates" },
      { name: "Dark Assortment Box", description: "Single-origin dark couverture, hand-tempered in store" },
      { name: "Truffle Selection", description: "Rich ganache centres dusted in cocoa and nut" },
      { name: "Rocky Road", description: "Marshmallow, nut & dried fruit set in Belgian chocolate", price: "7.50" },
      { name: "Choc Hazelnut Crunch", price: "5.00" },
      { name: "Single Chocolate", description: "Pick your favourite from the cabinet" },
    ],
  },
  {
    id: "gift-boxes",
    title: "Gift Boxes",
    subtitle: "Beautifully wrapped, ready to gift",
    items: [
      { name: "Belgian Delights Mixed Assortment", description: "Milk, dark & white chocolates, ribbon-tied" },
      { name: "Belgian Delights Truffle Box", description: "Silk ribbon presentation box" },
      { name: "Seasonal Chocolate Figures", description: "Hand-moulded chocolate figures, wrapped to order" },
      { name: "Chocolate Hamper", description: "Mixed sweets, nuts & chocolates in a gift bag" },
    ],
  },
  {
    id: "coffee",
    title: "Coffee",
    subtitle: "Flying West Coffee Roasters — organic blend",
    note: "All coffee served regular or large",
    items: [
      { name: "Espresso / Ristretto", price: "4.50 / 5.00" },
      { name: "Piccolo / Americano", price: "4.50 / 5.00" },
      { name: "Macchiato", price: "4.50 / 5.00" },
      { name: "Long Black", price: "4.50 / 5.00" },
      { name: "Flat White", price: "5.50 / 6.00" },
      { name: "Cappuccino", price: "5.50 / 6.00" },
      { name: "Latte", price: "5.50 / 6.00" },
      { name: "Chai Latte", price: "5.50 / 6.00" },
      { name: "Dirty Chai", price: "6.00 / 6.50" },
      { name: "Mochachino", price: "6.00 / 6.50" },
      { name: "Turmeric Latte", price: "5.50 / 6.00" },
      { name: "Matcha", price: "6.00 / 6.50" },
      { name: "Iced Long Black", price: "4.50" },
      { name: "Iced Latte", price: "6.00" },
      { name: "Iced Matcha", price: "7.50" },
      { name: "Iced Coffee", description: "Coffee, vanilla ice-cream & whipped cream", price: "9.50" },
      { name: "Frappe", description: "Vanilla, caramel, hazelnut, strawberry, mocha or espresso", price: "9.80" },
    ],
  },
  {
    id: "tea",
    title: "Tea",
    subtitle: "Organic loose leaf & house-made chai",
    items: [
      { name: "Green Tea", description: "Planet Organic", price: "5.50 / 7.00" },
      { name: "English Breakfast", description: "Planet Organic", price: "5.50 / 7.00" },
      { name: "Peppermint", description: "Planet Organic", price: "5.50 / 7.00" },
      { name: "Earl Grey", description: "Planet Organic", price: "5.50 / 7.00" },
      { name: "Ginger / Lemongrass", description: "Tea Organic", price: "5.50 / 7.00" },
      { name: "Pot of Sticky Chai Tea", description: "Fresh Chai Co. Marsala blend, organic", price: "5.50 – 9.50" },
      { name: "French Hot Chocolate", description: "Thick chocolate ganache, milk or speciality milk", price: "6.00 – 8.80" },
    ],
  },
  {
    id: "pastries",
    title: "Pastries",
    subtitle: "Baked fresh, daily",
    items: [
      { name: "Croissant – Plain", price: "5.00" },
      { name: "Croissant – Almond", price: "7.50" },
      { name: "Pain au Chocolat", price: "5.00" },
      { name: "Chocolat Croissant – Almond", price: "6.80" },
      { name: "Danish Pastry", price: "6.20" },
      { name: "Cinnamon Scroll", price: "6.20" },
      { name: "Portuguese Tart", price: "5.00" },
      { name: "Friand", description: "Raspberry or hazelnut", price: "6.00" },
      { name: "Muffins", price: "6.00" },
      { name: "Meringues", description: "Small or large", price: "2.80 / 4.50" },
    ],
  },
  {
    id: "cakes",
    title: "Cakes",
    subtitle: "Slices, loaves & something for after lunch",
    items: [
      { name: "Orange & Almond Cake", description: "Gluten free & dairy free", price: "7.50" },
      { name: "Banana Bread", price: "5.30" },
      { name: "Brownie", description: "Gluten free", price: "6.00" },
      { name: "Rocky Road", price: "7.50" },
    ],
  },
  {
    id: "bakery",
    title: "Bakery & Savoury",
    subtitle: "Toasties, sandwiches, quiches & more",
    items: [
      { name: "Toasties", description: "Chicken & bacon, triple cheese, or ham & cheese", price: "9.50" },
      { name: "Sandwiches", description: "Ham cheese pickle, roast beef, relish chicken & more", price: "8.00" },
      { name: "Various Quiches", price: "10.50" },
      { name: "Ham & Cheese Croissant", price: "9.80" },
      { name: "Gluten Free Frittata", price: "12.50" },
      { name: "Bacon & Egg Roll", price: "10.90" },
      { name: "Sausage Roll", price: "6.00" },
      { name: "Beef Pie", price: "9.00" },
      { name: "Butter Chicken Pie", price: "9.00" },
      { name: "Gluten Free Vegan Pie", description: "Mushroom & leek", price: "6.00" },
      { name: "Side Garden Salad", description: "Homemade French dressing, add to any savoury item", price: "+5.00" },
    ],
  },
];
