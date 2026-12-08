import type Database from "better-sqlite3";
import { hashPassword } from "./password";

type Cat = { slug: string; name: string; kind: "menu" | "shop"; description: string; image: string; sort: number };
type Prod = {
  slug: string; name: string; description: string; price: number; unit: string; image: string;
  cat: string; stock: number; featured?: boolean; bestseller?: boolean; badge?: string;
};

const MENU_CATEGORIES: Cat[] = [
  { slug: "starters", name: "Starters", kind: "menu", description: "Small plates with big personality — the warm-up act to every Deluxe meal.", image: "/images/party_tray_3.jpg", sort: 1 },
  { slug: "soups", name: "Soups", kind: "menu", description: "From fiery pepper broths to velvet cream soups, simmered low and slow.", image: "/images/soup_1.jpg", sort: 2 },
  { slug: "main-dishes", name: "Main Dishes", kind: "menu", description: "Signature plates where West African soul meets fine-dining craft.", image: "/images/jollof_1.jpg", sort: 3 },
  { slug: "rice-dishes", name: "Rice Dishes", kind: "menu", description: "Party-grade jollof, smoky ofada and coconut basmati — rice, perfected.", image: "/images/jollof_2.jpg", sort: 4 },
  { slug: "pasta", name: "Pasta", kind: "menu", description: "Hand-finished pastas with sauces built from scratch every morning.", image: "/images/pasta_2.jpg", sort: 5 },
  { slug: "grills", name: "Grills", kind: "menu", description: "Charcoal-kissed cuts, suya spice and open-flame flavour.", image: "/images/steak_2.jpg", sort: 6 },
  { slug: "seafood", name: "Seafood", kind: "menu", description: "Fresh from the coast — prawns, croaker and tilapia, treated simply.", image: "/images/seafood_1.jpg", sort: 7 },
  { slug: "desserts", name: "Desserts", kind: "menu", description: "A gentle landing — chocolate, coconut and tropical fruit.", image: "/images/dessert_1.jpg", sort: 8 },
  { slug: "beverages", name: "Beverages", kind: "menu", description: "House-made coolers, classics and coffee, poured all day.", image: "/images/drinks_1.jpg", sort: 9 },
];

const SHOP_CATEGORIES: Cat[] = [
  { slug: "rice-grains", name: "Rice & Grains", kind: "shop", description: "Premium parboiled, basmati and local rice — cleaned, graded, sealed.", image: "/images/rice_bag_1.jpg", sort: 1 },
  { slug: "spices-seasonings", name: "Spices & Seasonings", kind: "shop", description: "House-blended yaji, curry and pepper mixes, ground fresh weekly.", image: "/images/spices_1.jpg", sort: 2 },
  { slug: "oils-sauces", name: "Oils & Sauces", kind: "shop", description: "Cooking oils, palm oil and our signature pepper sauces.", image: "/images/oil_bottle_1.jpg", sort: 3 },
  { slug: "frozen-proteins", name: "Frozen Proteins", kind: "shop", description: "Cold-chain chicken, beef and fish, cleaned and portion-ready.", image: "/images/frozen_1.jpg", sort: 4 },
  { slug: "party-packs", name: "Party & Bulk Packs", kind: "shop", description: "Ready-to-serve trays and family packs for gatherings of every size.", image: "/images/party_tray_1.jpg", sort: 5 },
  { slug: "shop-beverages", name: "Drinks & Concentrates", kind: "shop", description: "Our signature zobo, chapman and juice concentrates, bottled fresh.", image: "/images/drinks_2.jpg", sort: 6 },
];

const MENU_PRODUCTS: Prod[] = [
  // Starters
  { slug: "peppered-chicken-skewers", name: "Peppered Chicken Skewers", description: "Chargrilled boneless chicken glazed in smoked yaji pepper, finished with lime and charred onion.", price: 6500, unit: "per portion", image: "/images/suya_3.jpg", cat: "starters", stock: 60, bestseller: true },
  { slug: "prawn-cocktail-deluxe", name: "Prawn Cocktail Deluxe", description: "Chilli-lime prawns on crisp gem lettuce with avocado mousse and a citrus dressing.", price: 7800, unit: "per portion", image: "/images/seafood_3.jpg", cat: "starters", stock: 40 },
  { slug: "small-chops-platter", name: "Small Chops Platter", description: "Golden spring rolls, samosa and puff-puff with our house pepper dip.", price: 5500, unit: "per platter", image: "/images/party_tray_3.jpg", cat: "starters", stock: 80, featured: true },
  { slug: "plantain-saltfish-bites", name: "Spiced Plantain & Saltfish Bites", description: "Caramelised plantain coins topped with flaked saltfish, scallions and herb oil.", price: 6200, unit: "per portion", image: "/images/party_tray_2.jpg", cat: "starters", stock: 50 },
  { slug: "suya-beef-sliders", name: "Suya Beef Sliders", description: "Three mini brioche buns layered with suya-spiced beef strips and smoked pepper mayo.", price: 6800, unit: "per trio", image: "/images/suya_2.jpg", cat: "starters", stock: 45 },
  { slug: "isi-ewu-royale", name: "Isi Ewu Royale", description: "Slow-braised goat in spiced palm oil jus with utazi — a celebration classic, plated properly.", price: 9500, unit: "per portion", image: "/images/steak_3.jpg", cat: "starters", stock: 25 },

  // Soups
  { slug: "goat-pepper-soup", name: "Peppered Goat Pepper Soup", description: "Clear, fiery broth with tender goat and scent leaf — the reset button.", price: 7500, unit: "per bowl", image: "/images/soup_1.jpg", cat: "soups", stock: 50, bestseller: true },
  { slug: "catfish-pepper-soup", name: "Catfish Pepper Soup", description: "River catfish simmered in raw pepper and utazi broth, served steaming.", price: 8500, unit: "per bowl", image: "/images/soup_2.jpg", cat: "soups", stock: 40 },
  { slug: "pumpkin-ginger-soup", name: "Cream of Pumpkin & Ginger", description: "Silky pumpkin velvet brightened with young ginger and a swirl of cream.", price: 5800, unit: "per bowl", image: "/images/soup_3.jpg", cat: "soups", stock: 45 },
  { slug: "chicken-velvet-soup", name: "Chicken Velvet Soup", description: "Slow-poached chicken broth, thickened gently, finished with sweetcorn.", price: 6000, unit: "per bowl", image: "/images/soup_2.jpg", cat: "soups", stock: 45 },
  { slug: "egusi-royale", name: "Egusi Royale", description: "Melon-seed velvet with goat and smoked fish, served with hand-pounded yam.", price: 9500, unit: "per bowl", image: "/images/jollof_3.jpg", cat: "soups", stock: 35, featured: true },
  { slug: "seafood-okra", name: "Seafood Okra", description: "Okra draw soup loaded with prawns, croaker and periwinkle.", price: 11000, unit: "per bowl", image: "/images/seafood_2.jpg", cat: "soups", stock: 30 },

  // Main dishes
  { slug: "ayamase-grilled-chicken", name: "Ayamase Grilled Chicken", description: "Grilled chicken under green-pepper ayamase, with fried plantain and steamed greens.", price: 12500, unit: "per plate", image: "/images/jollof_1.jpg", cat: "main-dishes", stock: 40, bestseller: true },
  { slug: "beef-fillet-red-wine", name: "Beef Fillet & Red Wine Jus", description: "Aged beef fillet, potato mousseline, charred greens and a glossy red wine reduction.", price: 18500, unit: "per plate", image: "/images/steak_1.jpg", cat: "main-dishes", stock: 25, featured: true },
  { slug: "deluxe-fried-rice-turkey", name: "Deluxe Fried Rice & Smoked Turkey", description: "Wok-fried rice with mixed proteins and lacquered smoked turkey.", price: 10500, unit: "per plate", image: "/images/jollof_2.jpg", cat: "main-dishes", stock: 50 },
  { slug: "native-jollof-smoked-fish", name: "Native Jollof & Smoked Fish", description: "Firewood jollof with palm-oil depth, served with flaky smoked croaker.", price: 11500, unit: "per plate", image: "/images/jollof_3.jpg", cat: "main-dishes", stock: 35 },
  { slug: "coconut-rice-grilled-prawns", name: "Coconut Rice & Grilled Prawns", description: "Fragrant coconut basmati crowned with chargrilled prawns and herb salsa.", price: 12000, unit: "per plate", image: "/images/seafood_1.jpg", cat: "main-dishes", stock: 30 },
  { slug: "pork-belly-spiced-yam", name: "Roasted Pork Belly & Spiced Yam", description: "Crisp pork belly, spiced yam steaks and a sharp apple slaw.", price: 14000, unit: "per plate", image: "/images/steak_2.jpg", cat: "main-dishes", stock: 20 },

  // Rice dishes
  { slug: "smoked-jollof-royale", name: "Smoked Jollof Royale", description: "Party-style smoky jollof, grilled chicken breast, sweet fried plantain.", price: 8500, unit: "per plate", image: "/images/jollof_1.jpg", cat: "rice-dishes", stock: 80, featured: true, bestseller: true, badge: "Guest favourite" },
  { slug: "ofada-ayamase", name: "Ofada Rice & Ayamase Sauce", description: "Stone-free ofada wrapped in leaves, green-pepper ayamase and assorted meat.", price: 9000, unit: "per plate", image: "/images/jollof_2.jpg", cat: "rice-dishes", stock: 60, bestseller: true },
  { slug: "party-fried-rice-deluxe", name: "Party Fried Rice Deluxe", description: "Buttery fried rice with shrimp, sweetcorn, liver and green beans.", price: 8000, unit: "per plate", image: "/images/jollof_3.jpg", cat: "rice-dishes", stock: 70 },
  { slug: "coconut-basmati-prawns", name: "Coconut Basmati & Prawns", description: "Long-grain basmati simmered in coconut milk, topped with sautéed king prawns.", price: 10500, unit: "per plate", image: "/images/seafood_2.jpg", cat: "rice-dishes", stock: 40 },
  { slug: "jollof-suya-combo", name: "Jollof & Suya Strip Combo", description: "Smoky jollof with suya-dusted beef strips and raw onion scatter.", price: 9800, unit: "per plate", image: "/images/suya_1.jpg", cat: "rice-dishes", stock: 55 },
  { slug: "vegetable-stirfry-rice", name: "Vegetable Stir-Fry Rice", description: "Garden vegetables, sweet peppers and steamed rice tossed at high heat.", price: 7500, unit: "per plate", image: "/images/party_tray_2.jpg", cat: "rice-dishes", stock: 60 },

  // Pasta
  { slug: "penne-alfredo-chicken", name: "Penne Alfredo & Chicken", description: "Silky parmesan cream, grilled chicken strips and cracked pepper.", price: 9500, unit: "per bowl", image: "/images/pasta_2.jpg", cat: "pasta", stock: 45, bestseller: true },
  { slug: "seafood-linguine", name: "Seafood Linguine", description: "Prawns, calamari and mussels folded through garlic-chilli linguine.", price: 12500, unit: "per bowl", image: "/images/pasta_1.jpg", cat: "pasta", stock: 30, featured: true },
  { slug: "spaghetti-bolognese-deluxe", name: "Spaghetti Bolognese Deluxe", description: "Slow-cooked beef ragù, vine tomatoes and shaved parmesan.", price: 8800, unit: "per bowl", image: "/images/pasta_3.jpg", cat: "pasta", stock: 55 },
  { slug: "jollof-spaghetti-prawns", name: "Jollof Spaghetti & Prawns", description: "Spaghetti tossed in smoky jollof base with prawns and sweet peppers.", price: 9800, unit: "per bowl", image: "/images/pasta_2.jpg", cat: "pasta", stock: 40 },
  { slug: "smoked-turkey-rigatoni", name: "Creamy Smoked Turkey Rigatoni", description: "Rigatoni in roasted-pepper cream with ribbons of smoked turkey.", price: 9200, unit: "per bowl", image: "/images/pasta_1.jpg", cat: "pasta", stock: 40 },
  { slug: "chicken-pesto-fusilli", name: "Chicken Pesto Fusilli", description: "Basil pesto, grilled chicken and toasted pine nuts on curling fusilli.", price: 9000, unit: "per bowl", image: "/images/pasta_3.jpg", cat: "pasta", stock: 40 },

  // Grills
  { slug: "suya-ribeye", name: "Suya Ribeye", description: "Flame-grilled ribeye in our house yaji crust, served with raw onion, tomato and extra spice.", price: 15000, unit: "per steak", image: "/images/steak_1.jpg", cat: "grills", stock: 30, featured: true, bestseller: true, badge: "Chef's signature" },
  { slug: "chicken-suya-platter", name: "Full Chicken Suya Platter", description: "Half chicken butterflied, yaji-rubbed and flame-kissed, with dipping spice.", price: 13500, unit: "per platter", image: "/images/suya_1.jpg", cat: "grills", stock: 35 },
  { slug: "grilled-croaker-plantain", name: "Grilled Croaker & Plantain", description: "Whole croaker marinated in ginger and pepper, grilled crisp, with fried plantain.", price: 11500, unit: "per fish", image: "/images/suya_3.jpg", cat: "grills", stock: 30 },
  { slug: "bbq-lamb-chops", name: "BBQ Lamb Chops", description: "Four lamb chops lacquered in smoky BBQ glaze, rested and sliced.", price: 16500, unit: "per plate", image: "/images/steak_2.jpg", cat: "grills", stock: 20 },
  { slug: "grilled-prawn-skewers", name: "Grilled Prawn Skewers", description: "Jumbo prawns on skewers, brushed with garlic-pepper butter.", price: 12800, unit: "per plate", image: "/images/seafood_3.jpg", cat: "grills", stock: 25 },
  { slug: "deluxe-mixed-grill", name: "The Deluxe Mixed Grill", description: "Ribeye, lamb chop, chicken and prawns — the full charcoal board for two.", price: 19500, unit: "per board", image: "/images/steak_3.jpg", cat: "grills", stock: 15, featured: true },

  // Seafood
  { slug: "peppered-king-prawns", name: "Peppered King Prawns", description: "Wok-blistered king prawns in a sticky scotch-bonnet glaze.", price: 13500, unit: "per plate", image: "/images/seafood_1.jpg", cat: "seafood", stock: 30 },
  { slug: "grilled-tilapia-plantain", name: "Grilled Tilapia & Fried Plantain", description: "Butterflied tilapia in ginger-pepper marinade with golden plantain.", price: 10500, unit: "per fish", image: "/images/seafood_2.jpg", cat: "seafood", stock: 35, bestseller: true },
  { slug: "seafood-platter-deluxe", name: "Seafood Platter Deluxe", description: "A sharing board: prawns, fish, calamari and mussels with two dips.", price: 26000, unit: "for two", image: "/images/seafood_3.jpg", cat: "seafood", stock: 15, featured: true },
  { slug: "coconut-curry-fish", name: "Coconut Curry Fish", description: "Steaks of fresh fish in a gently spiced coconut curry with steamed rice.", price: 11000, unit: "per bowl", image: "/images/soup_1.jpg", cat: "seafood", stock: 25 },
  { slug: "crispy-fish-yam-chunks", name: "Crispy Fish & Yam Chunks", description: "Beer-battered fish bites with spiced fried yam and pepper dip.", price: 9500, unit: "per plate", image: "/images/party_tray_1.jpg", cat: "seafood", stock: 35 },

  // Desserts
  { slug: "molten-lava-cake", name: "Molten Chocolate Lava Cake", description: "Dark chocolate cake with a flowing centre and vanilla cream.", price: 5500, unit: "per serving", image: "/images/dessert_1.jpg", cat: "desserts", stock: 40, bestseller: true },
  { slug: "coconut-cheesecake", name: "Coconut Cheesecake", description: "Toasted coconut filling on a buttery crumb base, citrus cream.", price: 5000, unit: "per slice", image: "/images/dessert_2.jpg", cat: "desserts", stock: 35 },
  { slug: "mango-panna-cotta", name: "Mango Panna Cotta", description: "Set vanilla cream under fresh Nigerian mango coulis.", price: 4800, unit: "per serving", image: "/images/dessert_3.jpg", cat: "desserts", stock: 35, featured: true },
  { slug: "puffpuff-chocolate-dip", name: "Puff-Puff & Chocolate Dip", description: "Warm puff-puff spheres with molten chocolate and cinnamon sugar.", price: 3800, unit: "per basket", image: "/images/dessert_2.jpg", cat: "desserts", stock: 50 },
  { slug: "carrot-walnut-cake", name: "Carrot & Walnut Cake", description: "Spiced carrot sponge, walnuts and soft cream-cheese frosting.", price: 4500, unit: "per slice", image: "/images/dessert_3.jpg", cat: "desserts", stock: 30 },

  // Beverages
  { slug: "zobo-royale", name: "Zobo Royale", description: "Chilled hibiscus infusion with ginger, pineapple and mint.", price: 2800, unit: "per glass", image: "/images/drinks_1.jpg", cat: "beverages", stock: 100, bestseller: true },
  { slug: "chapman-deluxe", name: "Chapman Deluxe", description: "The classic bitters-and-grenadine cooler, crowned with citrus.", price: 3200, unit: "per glass", image: "/images/drinks_2.jpg", cat: "beverages", stock: 100 },
  { slug: "pineapple-ginger-cooler", name: "Pineapple & Ginger Cooler", description: "Cold-pressed pineapple with a slow ginger kick.", price: 2800, unit: "per glass", image: "/images/drinks_3.jpg", cat: "beverages", stock: 100 },
  { slug: "kunun-aya-smoothie", name: "Kunun Aya Smoothie", description: "Creamy tiger-nut and date blend, lightly spiced.", price: 3000, unit: "per glass", image: "/images/drinks_1.jpg", cat: "beverages", stock: 80 },
  { slug: "virgin-mojito", name: "Virgin Mojito", description: "Muddled mint, lime and soda over crushed ice.", price: 3500, unit: "per glass", image: "/images/drinks_2.jpg", cat: "beverages", stock: 90 },
  { slug: "cappuccino", name: "Cappuccino", description: "Double shot, velvet-steamed milk, cocoa dust.", price: 2500, unit: "per cup", image: "/images/drinks_2.jpg", cat: "beverages", stock: 120 },
];

const SHOP_PRODUCTS: Prod[] = [
  { slug: "premium-long-grain-rice-5kg", name: "Premium Long-Grain Rice", description: "Stone-free, double-polished long-grain rice in a resealable 5kg pack — the everyday deluxe staple.", price: 8500, unit: "5kg bag", image: "/images/rice_bag_1.jpg", cat: "rice-grains", stock: 200, bestseller: true, badge: "Bestseller" },
  { slug: "golden-sella-basmati-2kg", name: "Golden Sella Basmati", description: "Aged basmati that stays long, separate and fragrant — 2kg vacuum-sealed.", price: 6800, unit: "2kg bag", image: "/images/rice_bag_2.jpg", cat: "rice-grains", stock: 120 },
  { slug: "ofada-rice-2kg", name: "Ofada Rice (Stone-Free)", description: "Unpolished local ofada, hand-sorted for stones, ready for ayamase nights.", price: 4800, unit: "2kg bag", image: "/images/rice_bag_3.jpg", cat: "rice-grains", stock: 100 },

  { slug: "smoked-yaji-suya-spice", name: "Smoked Yaji Suya Spice", description: "Our restaurant-grade yaji: groundnut, ginger, paprika and smoked pepper. The same blend our grills use.", price: 2500, unit: "200g tin", image: "/images/spices_1.jpg", cat: "spices-seasonings", stock: 150, featured: true, bestseller: true, badge: "House blend" },
  { slug: "deluxe-curry-thyme-blend", name: "Deluxe Curry & Thyme Blend", description: "Balanced curry, thyme and herbs for stews, rice and roasts.", price: 2200, unit: "150g jar", image: "/images/spices_2.jpg", cat: "spices-seasonings", stock: 140 },
  { slug: "scotch-bonnet-pepper-mix", name: "Scotch Bonnet Pepper Mix (Ata Rodo)", description: "Blended rodo, tatashe and onion — cleaned and ready for the pot.", price: 2800, unit: "300g pack", image: "/images/spices_3.jpg", cat: "spices-seasonings", stock: 130 },

  { slug: "premium-groundnut-oil-2l", name: "Premium Groundnut Oil", description: "Light, clean-filtered groundnut oil for frying and everyday cooking.", price: 6800, unit: "2L bottle", image: "/images/oil_bottle_1.jpg", cat: "oils-sauces", stock: 90, bestseller: true },
  { slug: "palm-oil-idodo-1l", name: "Palm Oil (Idodo)", description: "Traditional red palm oil with deep colour and clean finish.", price: 4200, unit: "1L bottle", image: "/images/oil_bottle_2.jpg", cat: "oils-sauces", stock: 85 },
  { slug: "deluxe-pepper-sauce", name: "Deluxe Pepper Sauce", description: "Our house pepper sauce — rodo, onion and oil, jarred for your kitchen.", price: 3500, unit: "350ml jar", image: "/images/tomato_1.jpg", cat: "oils-sauces", stock: 110, featured: true },
  { slug: "rich-tomato-cooking-mix", name: "Rich Tomato Cooking Mix", description: "Concentrated tomato and tatashe base that cuts cooking time in half.", price: 2900, unit: "400g pack", image: "/images/tomato_2.jpg", cat: "oils-sauces", stock: 120 },

  { slug: "whole-frozen-chicken", name: "Whole Frozen Chicken", description: "Cold-chain whole chicken, cleaned inside and out, 1.5kg average.", price: 7200, unit: "1.5kg", image: "/images/frozen_1.jpg", cat: "frozen-proteins", stock: 60, bestseller: true },
  { slug: "beef-cuts-1kg", name: "Beef Cuts (Buruto)", description: "Hand-cut lean beef for stew, grill and pepper soup.", price: 6500, unit: "1kg pack", image: "/images/frozen_2.jpg", cat: "frozen-proteins", stock: 70 },
  { slug: "atlantic-croaker-1kg", name: "Atlantic Croaker (Cleaned)", description: "Fresh-frozen croaker, gutted and scaled — grill-ready.", price: 5800, unit: "1kg", image: "/images/frozen_3.jpg", cat: "frozen-proteins", stock: 50 },

  { slug: "family-party-pack", name: "Family Party Pack", description: "Smoky jollof, grilled chicken, fried plantain and small chops — a complete spread that serves six.", price: 35000, unit: "serves 6", image: "/images/party_tray_1.jpg", cat: "party-packs", stock: 25, featured: true, badge: "Feeds 6" },
  { slug: "small-chops-celebration-tray", name: "Small Chops Celebration Tray", description: "Spring rolls, samosa, puff-puff and pepper dip on a serve-ready tray for ten.", price: 18000, unit: "serves 10", image: "/images/party_tray_2.jpg", cat: "party-packs", stock: 30, bestseller: true },
  { slug: "corporate-lunch-pack", name: "Corporate Lunch Pack", description: "Ten boxed lunches: jollof or pasta, protein, side and drink — built for the office.", price: 45000, unit: "10 boxes", image: "/images/party_tray_3.jpg", cat: "party-packs", stock: 20, featured: true },
  { slug: "grill-combo-pack", name: "Grill Combo Pack", description: "Suya ribeye, chicken skewers, prawn skewers and sides for a table of four.", price: 28000, unit: "serves 4", image: "/images/table_spread_1.jpg", cat: "party-packs", stock: 18 },

  { slug: "zobo-concentrate-1l", name: "Zobo Concentrate", description: "Double-strength hibiscus and ginger concentrate — just add ice and water.", price: 2500, unit: "1L bottle", image: "/images/drinks_2.jpg", cat: "shop-beverages", stock: 100, bestseller: true },
  { slug: "chapman-mixer-1l", name: "Chapman Mixer", description: "Our chapman base with bitters and citrus — pour, garnish, serve.", price: 3000, unit: "1L bottle", image: "/images/drinks_3.jpg", cat: "shop-beverages", stock: 80 },
];

const PROMOTIONS = [
  { slug: "weekend-feast", title: "The Weekend Feast", subtitle: "Fifteen percent off every family pack", description: "From Friday evening to Sunday night, all Family Party Packs and Grill Combo Packs carry 15% off — because the weekend deserves a proper spread.", image: "/images/table_spread_2.jpg", tag: "Weekend Offer", discount_label: "−15%", cta_label: "Shop Family Packs", cta_href: "/shop?category=party-packs", sort: 1 },
  { slug: "corporate-bulk-supply", title: "Corporate Bulk Supply", subtitle: "Save up to 20% on recurring office supply", description: "Set up a weekly or monthly supply plan for your office or team and unlock tiered discounts from 10% to 20%, with one invoice and a named account manager.", image: "/images/catering_1.jpg", tag: "Corporate", discount_label: "−20%", cta_label: "Request a Quote", cta_href: "/corporate-orders", sort: 2 },
  { slug: "free-delivery-weekends", title: "Free Delivery Weekends", subtitle: "Zero delivery fee on orders above ₦80,000", description: "Stock up for the household — every delivery order above ₦80,000 ships free on Saturdays and Sundays, tracked from our kitchen to your door.", image: "/images/van_3.jpg", tag: "Delivery Offer", discount_label: "₦0 fee", cta_label: "Start Shopping", cta_href: "/shop", sort: 3 },
  { slug: "family-sunday-bundle", title: "Family Sunday Bundle", subtitle: "Jollof, grill and dessert in one box", description: "Smoked jollof for four, a full chicken suya platter and four lava cakes, boxed together every Sunday at a saving of eighteen percent.", image: "/images/jollof_2.jpg", tag: "Seasonal Bundle", discount_label: "Save 18%", cta_label: "Order the Bundle", cta_href: "/shop?category=party-packs", sort: 4 },
  { slug: "festive-catering-early-bird", title: "Festive Catering — Early Bird", subtitle: "Book December events before the rush", description: "Confirm your December event catering early and lock in this season's menu pricing, plus a complimentary tasting for confirmed bookings above twenty guests.", image: "/images/catering_3.jpg", tag: "Event Catering", discount_label: "Early bird", cta_label: "Plan Your Event", cta_href: "/corporate-orders", sort: 5 },
  { slug: "grill-fridays", title: "Grill Fridays", subtitle: "Ten percent off the whole grill board", description: "Every Friday, the charcoal comes out early — ribeyes, lamb chops, prawn skewers and the mixed grill, all ten percent lighter on the wallet.", image: "/images/steak_2.jpg", tag: "Weekly Special", discount_label: "−10%", cta_label: "See the Grills", cta_href: "/menu#grills", sort: 6 },
];

export function seed(db: Database.Database) {
  const now = new Date();
  const iso = (d: Date) => d.toISOString().replace("T", " ").slice(0, 19);

  const insCat = db.prepare(
    "INSERT INTO categories (slug, name, kind, description, image, sort) VALUES (?,?,?,?,?,?)"
  );
  const catId: Record<string, number> = {};
  for (const c of [...MENU_CATEGORIES, ...SHOP_CATEGORIES]) {
    const r = insCat.run(c.slug, c.name, c.kind, c.description, c.image, c.sort);
    catId[c.slug] = Number(r.lastInsertRowid);
  }

  const insProd = db.prepare(
    `INSERT INTO products (slug, name, description, price, unit, image, category_id, stock, is_featured, is_bestseller, is_active, badge)
     VALUES (?,?,?,?,?,?,?,?,?,?,1,?)`
  );
  for (const p of [...MENU_PRODUCTS, ...SHOP_PRODUCTS]) {
    insProd.run(
      p.slug, p.name, p.description, p.price, p.unit, p.image,
      catId[p.cat], p.stock, p.featured ? 1 : 0, p.bestseller ? 1 : 0, p.badge ?? ""
    );
  }

  const insPromo = db.prepare(
    `INSERT INTO promotions (slug, title, subtitle, description, image, tag, discount_label, cta_label, cta_href, is_active, sort)
     VALUES (?,?,?,?,?,?,?,?,?,1,?)`
  );
  for (const p of PROMOTIONS) {
    insPromo.run(p.slug, p.title, p.subtitle, p.description, p.image, p.tag, p.discount_label, p.cta_label, p.cta_href, p.sort);
  }

  // Staff account — change the password via ADMIN_PASSWORD env before first run.
  const adminPw = process.env.ADMIN_PASSWORD || "DeluxeAdmin2026!";
  db.prepare("INSERT INTO users (name, email, phone, password_hash, role) VALUES (?,?,?,?,?)")
    .run("Deluxe Admin", "admin@deluxefoods.ng", "", hashPassword(adminPw), "admin");

  // Demo customer (so account history can be demonstrated) — password documented in README.
  db.prepare("INSERT INTO users (name, email, phone, password_hash, role) VALUES (?,?,?,?,?)")
    .run("Aisha Bello", "customer@deluxefoods.ng", "+234 801 234 5678", hashPassword("Customer2026!"), "customer");

  // Two real demo orders (live records the tracker can look up).
  const insOrder = db.prepare(
    `INSERT INTO orders (order_number, user_id, customer_name, email, phone, address, city, instructions, delivery_type,
      subtotal, delivery_fee, total, status, payment_method, payment_status, payment_reference, created_at, updated_at)
     VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`
  );
  const insItem = db.prepare(
    "INSERT INTO order_items (order_id, product_id, product_name, unit_price, quantity, line_total) VALUES (?,?,?,?,?,?)"
  );
  const insEvent = db.prepare(
    "INSERT INTO order_events (order_id, status, note, created_at) VALUES (?,?,?,?)"
  );

  const daysAgo = (n: number, h = 10) => iso(new Date(now.getTime() - n * 86400000 + (h - 12) * 3600000));

  // Delivered order
  const jollof = db.prepare("SELECT id FROM products WHERE slug = 'smoked-jollof-royale'").get() as { id: number };
  const zobo = db.prepare("SELECT id FROM products WHERE slug = 'zobo-royale'").get() as { id: number };
  const lava = db.prepare("SELECT id FROM products WHERE slug = 'molten-lava-cake'").get() as { id: number };
  const sub1 = 8500 * 2 + 2800 * 3 + 5500;
  const r1 = insOrder.run(
    "DF-102348", 2, "Aisha Bello", "customer@deluxefoods.ng", "+234 801 234 5678",
    "12b Adeola Odeku Street, Victoria Island", "Lagos", "Please ring the gate bell twice.", "delivery",
    sub1, 3500, sub1 + 3500, "delivered", "pay_on_delivery", "paid", null,
    daysAgo(3, 12), daysAgo(3, 18)
  );
  const o1 = Number(r1.lastInsertRowid);
  insItem.run(o1, jollof.id, "Smoked Jollof Royale", 8500, 2, 17000);
  insItem.run(o1, zobo.id, "Zobo Royale", 2800, 3, 8400);
  insItem.run(o1, lava.id, "Molten Chocolate Lava Cake", 5500, 1, 5500);
  insEvent.run(o1, "confirmed", "Order confirmed. Thank you for choosing Deluxe Foods.", daysAgo(3, 12));
  insEvent.run(o1, "processing", "Payment method: pay on delivery.", daysAgo(3, 12));
  insEvent.run(o1, "preparation", "Your order entered the kitchen queue.", daysAgo(3, 13));
  insEvent.run(o1, "dispatched", "Handed to our delivery partner.", daysAgo(3, 16));
  insEvent.run(o1, "out_for_delivery", "Rider en route to Victoria Island.", daysAgo(3, 17));
  insEvent.run(o1, "delivered", "Delivered and signed for. Enjoy!", daysAgo(3, 18));

  // In-kitchen order
  const suya = db.prepare("SELECT id FROM products WHERE slug = 'family-party-pack'").get() as { id: number };
  const rice = db.prepare("SELECT id FROM products WHERE slug = 'premium-long-grain-rice-5kg'").get() as { id: number };
  const sub2 = 35000 + 8500 * 2;
  const r2 = insOrder.run(
    "DF-102351", null, "Emeka Okafor", "emeka.okafor@example.com", "+234 802 987 6543",
    "7 Awolowo Road, Ikoyi", "Lagos", "Call on arrival.", "delivery",
    sub2, 0, sub2, "preparation", "paystack", "pending", null,
    daysAgo(0, 9), daysAgo(0, 11)
  );
  const o2 = Number(r2.lastInsertRowid);
  insItem.run(o2, suya.id, "Family Party Pack", 35000, 1, 35000);
  insItem.run(o2, rice.id, "Premium Long-Grain Rice", 8500, 2, 17000);
  insEvent.run(o2, "confirmed", "Order confirmed. Thank you for choosing Deluxe Foods.", daysAgo(0, 9));
  insEvent.run(o2, "processing", "Payment method: Paystack (pending merchant activation).", daysAgo(0, 9));
  insEvent.run(o2, "preparation", "Your order entered the kitchen queue.", daysAgo(0, 11));
}
