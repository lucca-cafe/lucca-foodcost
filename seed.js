/* Lucca Food Cost - seed data.
   Menu names and selling prices: real, taken from the Lucca menu (anamasry300-ai/Lucca_menu, menu/menu-data.js).
   Ingredient prices, recipes and invoices: SAMPLE ONLY, marked sample:true. Replace with real invoices and real portion sizes.
*/
window.LUCCA_SEED = {
 "version": 1,
 "meta": {
  "app": "Lucca Food Cost",
  "brand": "Lucca",
  "currency": "EGP",
  "currencyAr": "ج.م",
  "source": "Menu and prices from the Lucca menu (anamasry300-ai/Lucca_menu). Ingredient prices, recipes and invoices are SAMPLE data.",
  "generatedAt": "2026-12-14"
 },
 "settings": {
  "targetFoodCost": 35,
  "vatPct": 14,
  "pricesIncludeVat": false,
  "lang": "ar",
  "allowNegative": false
 },
 "categories": [
  {
   "id": "breakfast",
   "ar": "الفطور",
   "en": "Breakfast"
  },
  {
   "id": "pizza",
   "ar": "البيتزا",
   "en": "Pizza"
  },
  {
   "id": "specialty",
   "ar": "القهوة المختصة",
   "en": "Specialty Coffee"
  },
  {
   "id": "coffee",
   "ar": "القهوة",
   "en": "Coffee"
  },
  {
   "id": "hot",
   "ar": "مشروبات ساخنة",
   "en": "Hot Drinks"
  },
  {
   "id": "iced",
   "ar": "القهوة المثلجة",
   "en": "Iced Coffee"
  },
  {
   "id": "milkshake",
   "ar": "ميلك شيك",
   "en": "Milkshakes"
  },
  {
   "id": "juice",
   "ar": "عصائر فريش",
   "en": "Fresh Juices"
  },
  {
   "id": "desserts",
   "ar": "الحلويات",
   "en": "Desserts"
  },
  {
   "id": "smoothie",
   "ar": "سموزي",
   "en": "Smoothies"
  },
  {
   "id": "soda",
   "ar": "مشروبات صودا",
   "en": "Soda Drinks"
  },
  {
   "id": "winter",
   "ar": "مشروبات شتوية",
   "en": "Winter Drinks"
  },
  {
   "id": "cans",
   "ar": "مشروبات غازية وطاقة",
   "en": "Cans & Energy"
  },
  {
   "id": "addons",
   "ar": "الإضافات",
   "en": "Add-ons"
  }
 ],
 "items": [
  {
   "id": "it-001",
   "cat": "breakfast",
   "ar": "توست ميكس جبن (نصف)",
   "en": "Mixed Cheese Toast (Half)",
   "price": 30,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-002",
   "cat": "breakfast",
   "ar": "توست ميكس جبن (كامل)",
   "en": "Mixed Cheese Toast (Full)",
   "price": 60,
   "active": true,
   "recipe": [
    {
     "ing": "ing-toast",
     "qty": 2,
     "unit": "pc",
     "waste": 3,
     "sample": true
    },
    {
     "ing": "ing-cheese-mix",
     "qty": 0.08,
     "unit": "kg",
     "waste": 2,
     "sample": true
    },
    {
     "ing": "ing-butter",
     "qty": 0.01,
     "unit": "kg",
     "waste": 0,
     "sample": true
    }
   ]
  },
  {
   "id": "it-003",
   "cat": "breakfast",
   "ar": "توست بسطرمة (نصف)",
   "en": "Pastrami Toast (Half)",
   "price": 35,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-004",
   "cat": "breakfast",
   "ar": "توست بسطرمة (كامل)",
   "en": "Pastrami Toast (Full)",
   "price": 70,
   "active": true,
   "recipe": [
    {
     "ing": "ing-toast",
     "qty": 2,
     "unit": "pc",
     "waste": 3,
     "sample": true
    },
    {
     "ing": "ing-pastirma",
     "qty": 0.06,
     "unit": "kg",
     "waste": 2,
     "sample": true
    },
    {
     "ing": "ing-mozz",
     "qty": 0.04,
     "unit": "kg",
     "waste": 2,
     "sample": true
    }
   ]
  },
  {
   "id": "it-005",
   "cat": "breakfast",
   "ar": "توست روزبيف (نصف)",
   "en": "Roast Beef Toast (Half)",
   "price": 35,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-006",
   "cat": "breakfast",
   "ar": "توست روزبيف (كامل)",
   "en": "Roast Beef Toast (Full)",
   "price": 70,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-007",
   "cat": "breakfast",
   "ar": "توست رومي مدخن (نصف)",
   "en": "Smoked Roumy Toast (Half)",
   "price": 35,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-008",
   "cat": "breakfast",
   "ar": "توست رومي مدخن (كامل)",
   "en": "Smoked Roumy Toast (Full)",
   "price": 70,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-009",
   "cat": "breakfast",
   "ar": "توست كفيار (نصف)",
   "en": "Caviar Toast (Half)",
   "price": 50,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-010",
   "cat": "breakfast",
   "ar": "توست كفيار (كامل)",
   "en": "Caviar Toast (Full)",
   "price": 100,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-011",
   "cat": "breakfast",
   "ar": "ساندويتش ميكس جبن",
   "en": "Mixed Cheese Sandwich",
   "price": 25,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-012",
   "cat": "breakfast",
   "ar": "ساندويتش بسطرمة",
   "en": "Pastrami Sandwich",
   "price": 30,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-013",
   "cat": "pizza",
   "ar": "بيتزا سي فود",
   "en": "Seafood Pizza",
   "price": 250,
   "active": true,
   "recipe": [
    {
     "ing": "ing-dough",
     "qty": 0.25,
     "unit": "kg",
     "waste": 2,
     "sample": true
    },
    {
     "ing": "ing-mozz",
     "qty": 0.1,
     "unit": "kg",
     "waste": 3,
     "sample": true
    },
    {
     "ing": "ing-sauce",
     "qty": 0.08,
     "unit": "kg",
     "waste": 2,
     "sample": true
    }
   ]
  },
  {
   "id": "it-014",
   "cat": "pizza",
   "ar": "بيتزا سلامي",
   "en": "Salami Pizza",
   "price": 170,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-015",
   "cat": "pizza",
   "ar": "بيتزا رانش",
   "en": "Ranch Pizza",
   "price": 200,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-016",
   "cat": "pizza",
   "ar": "بيتزا دجاج",
   "en": "Chicken Pizza",
   "price": 200,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-017",
   "cat": "pizza",
   "ar": "بيتزا مارجريتا",
   "en": "Margherita Pizza",
   "price": 150,
   "active": true,
   "recipe": [
    {
     "ing": "ing-dough",
     "qty": 0.25,
     "unit": "kg",
     "waste": 2,
     "sample": true
    },
    {
     "ing": "ing-mozz",
     "qty": 0.12,
     "unit": "kg",
     "waste": 3,
     "sample": true
    },
    {
     "ing": "ing-sauce",
     "qty": 0.08,
     "unit": "kg",
     "waste": 2,
     "sample": true
    }
   ]
  },
  {
   "id": "it-018",
   "cat": "pizza",
   "ar": "بيتزا تشيكن باربكيو",
   "en": "Chicken BBQ Pizza",
   "price": 180,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-019",
   "cat": "pizza",
   "ar": "بيتزا اسبايسي رانش",
   "en": "Spicy Ranch Pizza",
   "price": 190,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-020",
   "cat": "pizza",
   "ar": "بيتزا سوبر سوبريم",
   "en": "Super Supreme Pizza",
   "price": 220,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-021",
   "cat": "specialty",
   "ar": "V60",
   "en": "V60 Pour Over",
   "price": 80,
   "active": true,
   "recipe": [
    {
     "ing": "ing-bean",
     "qty": 20,
     "unit": "g",
     "waste": 1,
     "sample": true
    },
    {
     "ing": "ing-cup8",
     "qty": 1,
     "unit": "pc",
     "waste": 0,
     "sample": true
    }
   ]
  },
  {
   "id": "it-022",
   "cat": "specialty",
   "ar": "آيس دريب",
   "en": "Iced Drip",
   "price": 80,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-023",
   "cat": "specialty",
   "ar": "قهوة اليوم",
   "en": "Coffee of the Day",
   "price": 50,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-024",
   "cat": "specialty",
   "ar": "Aeropress",
   "en": "Aeropress",
   "price": 75,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-025",
   "cat": "specialty",
   "ar": "French Press",
   "en": "French Press",
   "price": 70,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-026",
   "cat": "coffee",
   "ar": "إسبريسو",
   "en": "Espresso",
   "price": 45,
   "active": true,
   "recipe": [
    {
     "ing": "ing-bean",
     "qty": 9,
     "unit": "g",
     "waste": 1,
     "sample": true
    },
    {
     "ing": "ing-cup8",
     "qty": 1,
     "unit": "pc",
     "waste": 0,
     "sample": true
    }
   ]
  },
  {
   "id": "it-027",
   "cat": "coffee",
   "ar": "إسبريسو دبل",
   "en": "Double Espresso",
   "price": 70,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-028",
   "cat": "coffee",
   "ar": "قهوة تركي",
   "en": "Turkish Coffee",
   "price": 35,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-029",
   "cat": "coffee",
   "ar": "قهوة فرنساوي",
   "en": "French Coffee (with milk)",
   "price": 65,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-030",
   "cat": "coffee",
   "ar": "قهوة بندق",
   "en": "Hazelnut Coffee",
   "price": 70,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-031",
   "cat": "coffee",
   "ar": "ميكاتو",
   "en": "Macchiato",
   "price": 50,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-032",
   "cat": "coffee",
   "ar": "ميكاتو دبل",
   "en": "Double Macchiato",
   "price": 80,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-033",
   "cat": "coffee",
   "ar": "موكا",
   "en": "Mocha",
   "price": 75,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-034",
   "cat": "coffee",
   "ar": "وايت موكا",
   "en": "White Mocha",
   "price": 75,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-035",
   "cat": "coffee",
   "ar": "فلات وايت",
   "en": "Flat White",
   "price": 80,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-036",
   "cat": "coffee",
   "ar": "كورتادو",
   "en": "Cortado",
   "price": 75,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-037",
   "cat": "coffee",
   "ar": "كابتشينو",
   "en": "Cappuccino",
   "price": 85,
   "active": true,
   "recipe": [
    {
     "ing": "ing-bean",
     "qty": 18,
     "unit": "g",
     "waste": 1,
     "sample": true
    },
    {
     "ing": "ing-milk",
     "qty": 130,
     "unit": "ml",
     "waste": 0,
     "sample": true
    },
    {
     "ing": "ing-cup8",
     "qty": 1,
     "unit": "pc",
     "waste": 0,
     "sample": true
    }
   ]
  },
  {
   "id": "it-038",
   "cat": "coffee",
   "ar": "لاتيه",
   "en": "Latte",
   "price": 85,
   "active": true,
   "recipe": [
    {
     "ing": "ing-bean",
     "qty": 18,
     "unit": "g",
     "waste": 1,
     "sample": true
    },
    {
     "ing": "ing-milk",
     "qty": 200,
     "unit": "ml",
     "waste": 0,
     "sample": true
    },
    {
     "ing": "ing-cup12",
     "qty": 1,
     "unit": "pc",
     "waste": 0,
     "sample": true
    }
   ]
  },
  {
   "id": "it-039",
   "cat": "coffee",
   "ar": "نسكافيه",
   "en": "Nescafe",
   "price": 70,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-040",
   "cat": "coffee",
   "ar": "هوت شوكليت",
   "en": "Hot Chocolate",
   "price": 70,
   "active": true,
   "recipe": [
    {
     "ing": "ing-milk",
     "qty": 200,
     "unit": "ml",
     "waste": 0,
     "sample": true
    },
    {
     "ing": "ing-cocoa",
     "qty": 15,
     "unit": "g",
     "waste": 2,
     "sample": true
    },
    {
     "ing": "ing-sugar",
     "qty": 10,
     "unit": "g",
     "waste": 0,
     "sample": true
    },
    {
     "ing": "ing-cup12",
     "qty": 1,
     "unit": "pc",
     "waste": 0,
     "sample": true
    }
   ]
  },
  {
   "id": "it-041",
   "cat": "coffee",
   "ar": "هوت شوكليت نوتيلا",
   "en": "Nutella Hot Chocolate",
   "price": 80,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-042",
   "cat": "hot",
   "ar": "شاي",
   "en": "Tea",
   "price": 35,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-043",
   "cat": "hot",
   "ar": "شاي كرك",
   "en": "Karak Tea",
   "price": 50,
   "active": true,
   "recipe": [
    {
     "ing": "ing-tea",
     "qty": 0.005,
     "unit": "kg",
     "waste": 0,
     "sample": true
    },
    {
     "ing": "ing-milk",
     "qty": 0.08,
     "unit": "L",
     "waste": 0,
     "sample": true
    },
    {
     "ing": "ing-sugar",
     "qty": 0.01,
     "unit": "kg",
     "waste": 0,
     "sample": true
    },
    {
     "ing": "ing-cardamom",
     "qty": 0.0005,
     "unit": "kg",
     "waste": 0,
     "sample": true
    },
    {
     "ing": "ing-cup8",
     "qty": 1,
     "unit": "pc",
     "waste": 0,
     "sample": true
    }
   ]
  },
  {
   "id": "it-044",
   "cat": "hot",
   "ar": "شاي أخضر",
   "en": "Green Tea",
   "price": 35,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-045",
   "cat": "hot",
   "ar": "ميكس أعشاب",
   "en": "Mixed Herbs Tea",
   "price": 50,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-046",
   "cat": "hot",
   "ar": "شاي بالبن",
   "en": "Milk Tea",
   "price": 50,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-047",
   "cat": "hot",
   "ar": "أعشاب",
   "en": "Herbal Tea",
   "price": 35,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-048",
   "cat": "hot",
   "ar": "هوت سيدر",
   "en": "Hot Cider",
   "price": 50,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-049",
   "cat": "iced",
   "ar": "آيس كوفي",
   "en": "Iced Coffee",
   "price": 80,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-050",
   "cat": "iced",
   "ar": "آيس لاتيه",
   "en": "Iced Latte",
   "price": 85,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-051",
   "cat": "iced",
   "ar": "آيس موكا",
   "en": "Iced Mocha",
   "price": 90,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-052",
   "cat": "iced",
   "ar": "آيس وايت موكا",
   "en": "Iced White Mocha",
   "price": 90,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-053",
   "cat": "iced",
   "ar": "فرابتشينو",
   "en": "Frappuccino",
   "price": 95,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-054",
   "cat": "iced",
   "ar": "فرابيه كلاسيك",
   "en": "Classic Frappe",
   "price": 85,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-055",
   "cat": "iced",
   "ar": "فرابيه فروت",
   "en": "Fruit Frappe",
   "price": 95,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-056",
   "cat": "milkshake",
   "ar": "شوكولاتة",
   "en": "Chocolate Milkshake",
   "price": 90,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-057",
   "cat": "milkshake",
   "ar": "فانيليا",
   "en": "Vanilla Milkshake",
   "price": 90,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-058",
   "cat": "milkshake",
   "ar": "فراولة",
   "en": "Strawberry Milkshake",
   "price": 90,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-059",
   "cat": "milkshake",
   "ar": "مانجو",
   "en": "Mango Milkshake",
   "price": 90,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-060",
   "cat": "milkshake",
   "ar": "نوتيلا",
   "en": "Nutella Milkshake",
   "price": 100,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-061",
   "cat": "milkshake",
   "ar": "أوريو",
   "en": "Oreo Milkshake",
   "price": 110,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-062",
   "cat": "milkshake",
   "ar": "كراميل",
   "en": "Caramel Milkshake",
   "price": 90,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-063",
   "cat": "milkshake",
   "ar": "ميكس شوكليت",
   "en": "Mixed Chocolate Milkshake",
   "price": 120,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-064",
   "cat": "juice",
   "ar": "مانجو",
   "en": "Mango Juice",
   "price": 90,
   "active": true,
   "recipe": [
    {
     "ing": "ing-mango",
     "qty": 0.28,
     "unit": "kg",
     "waste": 12,
     "sample": true
    },
    {
     "ing": "ing-cup12",
     "qty": 1,
     "unit": "pc",
     "waste": 0,
     "sample": true
    }
   ]
  },
  {
   "id": "it-065",
   "cat": "juice",
   "ar": "فراولة",
   "en": "Strawberry Juice",
   "price": 80,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-066",
   "cat": "juice",
   "ar": "جوافة",
   "en": "Guava Juice",
   "price": 75,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-067",
   "cat": "juice",
   "ar": "برتقال",
   "en": "Orange Juice",
   "price": 75,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-068",
   "cat": "juice",
   "ar": "ليمون",
   "en": "Lemon Juice",
   "price": 70,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-069",
   "cat": "juice",
   "ar": "ليمون بالنعناع",
   "en": "Lemon Mint Juice",
   "price": 75,
   "active": true,
   "recipe": [
    {
     "ing": "ing-lemon",
     "qty": 0.08,
     "unit": "kg",
     "waste": 10,
     "sample": true
    },
    {
     "ing": "ing-mint",
     "qty": 0.5,
     "unit": "bunch",
     "waste": 5,
     "sample": true
    },
    {
     "ing": "ing-sugar",
     "qty": 0.02,
     "unit": "kg",
     "waste": 0,
     "sample": true
    },
    {
     "ing": "ing-cup12",
     "qty": 1,
     "unit": "pc",
     "waste": 0,
     "sample": true
    }
   ]
  },
  {
   "id": "it-070",
   "cat": "juice",
   "ar": "كيوي",
   "en": "Kiwi Juice",
   "price": 90,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-071",
   "cat": "desserts",
   "ar": "وافل كلاسيك",
   "en": "Classic Waffle",
   "price": 80,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-072",
   "cat": "desserts",
   "ar": "وافل شوكليت",
   "en": "Chocolate Waffle",
   "price": 140,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-073",
   "cat": "desserts",
   "ar": "سان سيباستيان",
   "en": "San Sebastian Cheesecake",
   "price": 70,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-074",
   "cat": "desserts",
   "ar": "مولتن",
   "en": "Molten Chocolate Cake",
   "price": 80,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-075",
   "cat": "desserts",
   "ar": "براونيز",
   "en": "Brownies",
   "price": 80,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-076",
   "cat": "desserts",
   "ar": "كوكيز",
   "en": "Cookies",
   "price": 40,
   "active": true,
   "recipe": [
    {
     "ing": "ing-cookie-dough",
     "qty": 0.06,
     "unit": "kg",
     "waste": 3,
     "sample": true
    },
    {
     "ing": "ing-choc",
     "qty": 0.01,
     "unit": "kg",
     "waste": 2,
     "sample": true
    }
   ]
  },
  {
   "id": "it-077",
   "cat": "desserts",
   "ar": "وافل فورسيزون",
   "en": "Four Seasons Waffle",
   "price": 120,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-078",
   "cat": "desserts",
   "ar": "وافل بابل",
   "en": "Bubble Waffle",
   "price": 85,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-079",
   "cat": "desserts",
   "ar": "وافل فواكه",
   "en": "Fruit Waffle",
   "price": 110,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-080",
   "cat": "desserts",
   "ar": "تشيز كيك",
   "en": "Cheesecake",
   "price": 90,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-081",
   "cat": "desserts",
   "ar": "موس جالاكسي",
   "en": "Galaxy Mousse",
   "price": 100,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-082",
   "cat": "smoothie",
   "ar": "من اختيارك",
   "en": "Smoothie of Your Choice",
   "price": 75,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-083",
   "cat": "soda",
   "ar": "موهيتو",
   "en": "Mojito",
   "price": 75,
   "active": true,
   "recipe": [
    {
     "ing": "ing-mint",
     "qty": 0.5,
     "unit": "bunch",
     "waste": 5,
     "sample": true
    },
    {
     "ing": "ing-lemon",
     "qty": 0.05,
     "unit": "kg",
     "waste": 10,
     "sample": true
    },
    {
     "ing": "ing-sugar",
     "qty": 0.02,
     "unit": "kg",
     "waste": 0,
     "sample": true
    },
    {
     "ing": "ing-soda",
     "qty": 0.25,
     "unit": "L",
     "waste": 0,
     "sample": true
    },
    {
     "ing": "ing-cup12",
     "qty": 1,
     "unit": "pc",
     "waste": 0,
     "sample": true
    }
   ]
  },
  {
   "id": "it-084",
   "cat": "soda",
   "ar": "موهيتو فليفر",
   "en": "Flavored Mojito",
   "price": 100,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-085",
   "cat": "soda",
   "ar": "بينا كولادا",
   "en": "Pina Colada",
   "price": 75,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-086",
   "cat": "soda",
   "ar": "ميكس لوكا",
   "en": "Lucca Mix",
   "price": 80,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-087",
   "cat": "soda",
   "ar": "جيلي كولا",
   "en": "Jelly Cola",
   "price": 75,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-088",
   "cat": "soda",
   "ar": "صن شاين",
   "en": "Sunshine",
   "price": 75,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-089",
   "cat": "soda",
   "ar": "صن رايز",
   "en": "Sunrise",
   "price": 75,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-090",
   "cat": "soda",
   "ar": "شيري كولا",
   "en": "Cherry Cola",
   "price": 75,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-091",
   "cat": "soda",
   "ar": "ميكس بيري",
   "en": "Mixed Berry",
   "price": 80,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-092",
   "cat": "soda",
   "ar": "بلو بيري فراولة",
   "en": "Blueberry Strawberry",
   "price": 75,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-093",
   "cat": "soda",
   "ar": "باشون أناناس",
   "en": "Passion Pineapple",
   "price": 75,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-094",
   "cat": "soda",
   "ar": "ريدبول فليفر",
   "en": "Red Bull Flavored",
   "price": 120,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-095",
   "cat": "winter",
   "ar": "سحلب",
   "en": "Sahlab",
   "price": 85,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-096",
   "cat": "winter",
   "ar": "سحلب نوتيلا",
   "en": "Nutella Sahlab",
   "price": 90,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-097",
   "cat": "winter",
   "ar": "حمص الشام",
   "en": "Hummus Sham",
   "price": 80,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-098",
   "cat": "winter",
   "ar": "بليلة",
   "en": "Belila",
   "price": 85,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-099",
   "cat": "winter",
   "ar": "شاي كرك",
   "en": "Karak Tea",
   "price": 50,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-100",
   "cat": "winter",
   "ar": "قرفة",
   "en": "Cinnamon",
   "price": 50,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-101",
   "cat": "winter",
   "ar": "ينسون",
   "en": "Anise",
   "price": 40,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-102",
   "cat": "winter",
   "ar": "زنجبيل",
   "en": "Ginger",
   "price": 40,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-103",
   "cat": "winter",
   "ar": "بابونج",
   "en": "Chamomile",
   "price": 40,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-104",
   "cat": "cans",
   "ar": "بيبسي",
   "en": "Pepsi",
   "price": 35,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-105",
   "cat": "cans",
   "ar": "سفن أب",
   "en": "7Up",
   "price": 35,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-106",
   "cat": "cans",
   "ar": "ميرندا",
   "en": "Mirinda",
   "price": 35,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-107",
   "cat": "cans",
   "ar": "ريد بول",
   "en": "Red Bull",
   "price": 85,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-108",
   "cat": "cans",
   "ar": "تويست",
   "en": "Twist",
   "price": 35,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-109",
   "cat": "cans",
   "ar": "فيروز",
   "en": "Fayrouz",
   "price": 40,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-110",
   "cat": "cans",
   "ar": "بيريل",
   "en": "Perrier",
   "price": 50,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-111",
   "cat": "cans",
   "ar": "مياه",
   "en": "Water",
   "price": 10,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-112",
   "cat": "addons",
   "ar": "جبن",
   "en": "Cheese",
   "price": 15,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-113",
   "cat": "addons",
   "ar": "شيكولاتة",
   "en": "Chocolate",
   "price": 15,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-114",
   "cat": "addons",
   "ar": "مكسرات",
   "en": "Nuts",
   "price": 20,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-115",
   "cat": "addons",
   "ar": "نوتيلا",
   "en": "Nutella",
   "price": 25,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-116",
   "cat": "addons",
   "ar": "كارت",
   "en": "Card",
   "price": 5,
   "active": true,
   "recipe": []
  },
  {
   "id": "it-117",
   "cat": "addons",
   "ar": "طاولة",
   "en": "Table",
   "price": 20,
   "active": true,
   "recipe": []
  }
 ],
 "ingredients": [
  {
   "id": "ing-bean",
   "ar": "بن إسبريسو",
   "en": "Espresso beans",
   "unit": "kg",
   "price": 750,
   "supplier": "مورد تجريبي",
   "updated": "2026-12-10",
   "sample": true,
   "history": [
    {
     "date": "2026-12-10",
     "price": 750,
     "invoice": "INV-S-1001",
     "sample": true
    }
   ]
  },
  {
   "id": "ing-milk",
   "ar": "حليب كامل الدسم",
   "en": "Full-fat milk",
   "unit": "L",
   "price": 40,
   "supplier": "مورد تجريبي",
   "updated": "2026-12-10",
   "sample": true,
   "history": [
    {
     "date": "2026-12-10",
     "price": 40,
     "invoice": "INV-S-1001",
     "sample": true
    }
   ]
  },
  {
   "id": "ing-sugar",
   "ar": "سكر",
   "en": "Sugar",
   "unit": "kg",
   "price": 45,
   "supplier": "مورد تجريبي",
   "updated": "2026-12-10",
   "sample": true,
   "history": [
    {
     "date": "2026-12-10",
     "price": 45,
     "invoice": "INV-S-1001",
     "sample": true
    }
   ]
  },
  {
   "id": "ing-toast",
   "ar": "شريحة توست",
   "en": "Toast slice",
   "unit": "pc",
   "price": 2,
   "supplier": "مورد تجريبي",
   "updated": "2026-12-10",
   "sample": true,
   "history": [
    {
     "date": "2026-12-10",
     "price": 2,
     "invoice": "INV-S-1001",
     "sample": true
    }
   ]
  },
  {
   "id": "ing-cheese-mix",
   "ar": "ميكس جبنة",
   "en": "Cheese mix",
   "unit": "kg",
   "price": 240,
   "supplier": "مورد تجريبي",
   "updated": "2026-12-10",
   "sample": true,
   "history": [
    {
     "date": "2026-12-10",
     "price": 240,
     "invoice": "INV-S-1001",
     "sample": true
    }
   ]
  },
  {
   "id": "ing-pastirma",
   "ar": "بسطرمة",
   "en": "Pastirma",
   "unit": "kg",
   "price": 480,
   "supplier": "مورد تجريبي",
   "updated": "2026-12-10",
   "sample": true,
   "history": [
    {
     "date": "2026-12-10",
     "price": 480,
     "invoice": "INV-S-1001",
     "sample": true
    }
   ]
  },
  {
   "id": "ing-roastbeef",
   "ar": "روزبيف",
   "en": "Roast beef",
   "unit": "kg",
   "price": 520,
   "supplier": "مورد تجريبي",
   "updated": "2026-12-10",
   "sample": true,
   "history": [
    {
     "date": "2026-12-10",
     "price": 520,
     "invoice": "INV-S-1001",
     "sample": true
    }
   ]
  },
  {
   "id": "ing-caviar",
   "ar": "كفيار",
   "en": "Caviar",
   "unit": "kg",
   "price": 700,
   "supplier": "مورد تجريبي",
   "updated": "2026-12-10",
   "sample": true,
   "history": [
    {
     "date": "2026-12-10",
     "price": 700,
     "invoice": "INV-S-1001",
     "sample": true
    }
   ]
  },
  {
   "id": "ing-roumy",
   "ar": "جبنة رومي",
   "en": "Roumy cheese",
   "unit": "kg",
   "price": 420,
   "supplier": "مورد تجريبي",
   "updated": "2026-12-10",
   "sample": true,
   "history": [
    {
     "date": "2026-12-10",
     "price": 420,
     "invoice": "INV-S-1001",
     "sample": true
    }
   ]
  },
  {
   "id": "ing-mozz",
   "ar": "موزاريلا",
   "en": "Mozzarella",
   "unit": "kg",
   "price": 260,
   "supplier": "مورد تجريبي",
   "updated": "2026-12-10",
   "sample": true,
   "history": [
    {
     "date": "2026-12-10",
     "price": 260,
     "invoice": "INV-S-1001",
     "sample": true
    }
   ]
  },
  {
   "id": "ing-sauce",
   "ar": "صلصة طماطم",
   "en": "Tomato sauce",
   "unit": "kg",
   "price": 60,
   "supplier": "مورد تجريبي",
   "updated": "2026-12-10",
   "sample": true,
   "history": [
    {
     "date": "2026-12-10",
     "price": 60,
     "invoice": "INV-S-1001",
     "sample": true
    }
   ]
  },
  {
   "id": "ing-dough",
   "ar": "عجينة بيتزا",
   "en": "Pizza dough",
   "unit": "kg",
   "price": 35,
   "supplier": "مورد تجريبي",
   "updated": "2026-12-10",
   "sample": true,
   "history": [
    {
     "date": "2026-12-10",
     "price": 35,
     "invoice": "INV-S-1001",
     "sample": true
    }
   ]
  },
  {
   "id": "ing-butter",
   "ar": "زبدة",
   "en": "Butter",
   "unit": "kg",
   "price": 230,
   "supplier": "مورد تجريبي",
   "updated": "2026-12-10",
   "sample": true,
   "history": [
    {
     "date": "2026-12-10",
     "price": 230,
     "invoice": "INV-S-1001",
     "sample": true
    }
   ]
  },
  {
   "id": "ing-nutella",
   "ar": "نوتيلا",
   "en": "Nutella",
   "unit": "kg",
   "price": 330,
   "supplier": "مورد تجريبي",
   "updated": "2026-12-10",
   "sample": true,
   "history": [
    {
     "date": "2026-12-10",
     "price": 330,
     "invoice": "INV-S-1001",
     "sample": true
    }
   ]
  },
  {
   "id": "ing-cocoa",
   "ar": "كاكاو",
   "en": "Cocoa",
   "unit": "kg",
   "price": 350,
   "supplier": "مورد تجريبي",
   "updated": "2026-12-10",
   "sample": true,
   "history": [
    {
     "date": "2026-12-10",
     "price": 350,
     "invoice": "INV-S-1001",
     "sample": true
    }
   ]
  },
  {
   "id": "ing-choc",
   "ar": "شوكولاتة خام",
   "en": "Dark chocolate",
   "unit": "kg",
   "price": 300,
   "supplier": "مورد تجريبي",
   "updated": "2026-12-10",
   "sample": true,
   "history": [
    {
     "date": "2026-12-10",
     "price": 300,
     "invoice": "INV-S-1001",
     "sample": true
    }
   ]
  },
  {
   "id": "ing-cookie-dough",
   "ar": "عجينة كوكيز",
   "en": "Cookie dough",
   "unit": "kg",
   "price": 90,
   "supplier": "مورد تجريبي",
   "updated": "2026-12-10",
   "sample": true,
   "history": [
    {
     "date": "2026-12-10",
     "price": 90,
     "invoice": "INV-S-1001",
     "sample": true
    }
   ]
  },
  {
   "id": "ing-mango",
   "ar": "مانجو",
   "en": "Mango",
   "unit": "kg",
   "price": 60,
   "supplier": "مورد تجريبي",
   "updated": "2026-12-10",
   "sample": true,
   "history": [
    {
     "date": "2026-12-10",
     "price": 60,
     "invoice": "INV-S-1001",
     "sample": true
    }
   ]
  },
  {
   "id": "ing-lemon",
   "ar": "ليمون",
   "en": "Lemon",
   "unit": "kg",
   "price": 30,
   "supplier": "مورد تجريبي",
   "updated": "2026-12-10",
   "sample": true,
   "history": [
    {
     "date": "2026-12-10",
     "price": 30,
     "invoice": "INV-S-1001",
     "sample": true
    }
   ]
  },
  {
   "id": "ing-mint",
   "ar": "نعناع",
   "en": "Mint",
   "unit": "bunch",
   "price": 5,
   "supplier": "مورد تجريبي",
   "updated": "2026-12-10",
   "sample": true,
   "history": [
    {
     "date": "2026-12-10",
     "price": 5,
     "invoice": "INV-S-1001",
     "sample": true
    }
   ]
  },
  {
   "id": "ing-tea",
   "ar": "شاي أسود",
   "en": "Black tea",
   "unit": "kg",
   "price": 180,
   "supplier": "مورد تجريبي",
   "updated": "2026-12-10",
   "sample": true,
   "history": [
    {
     "date": "2026-12-10",
     "price": 180,
     "invoice": "INV-S-1001",
     "sample": true
    }
   ]
  },
  {
   "id": "ing-cardamom",
   "ar": "هيل",
   "en": "Cardamom",
   "unit": "kg",
   "price": 900,
   "supplier": "مورد تجريبي",
   "updated": "2026-12-10",
   "sample": true,
   "history": [
    {
     "date": "2026-12-10",
     "price": 900,
     "invoice": "INV-S-1001",
     "sample": true
    }
   ]
  },
  {
   "id": "ing-soda",
   "ar": "مياه غازية",
   "en": "Soda water",
   "unit": "L",
   "price": 15,
   "supplier": "مورد تجريبي",
   "updated": "2026-12-10",
   "sample": true,
   "history": [
    {
     "date": "2026-12-10",
     "price": 15,
     "invoice": "INV-S-1001",
     "sample": true
    }
   ]
  },
  {
   "id": "ing-cup12",
   "ar": "كوب ورقي 12 أونصة",
   "en": "Paper cup 12oz",
   "unit": "pc",
   "price": 3,
   "supplier": "مورد تجريبي",
   "updated": "2026-12-10",
   "sample": true,
   "history": [
    {
     "date": "2026-12-10",
     "price": 3,
     "invoice": "INV-S-1001",
     "sample": true
    }
   ]
  },
  {
   "id": "ing-cup8",
   "ar": "كوب ورقي 8 أونصة",
   "en": "Paper cup 8oz",
   "unit": "pc",
   "price": 2,
   "supplier": "مورد تجريبي",
   "updated": "2026-12-10",
   "sample": true,
   "history": [
    {
     "date": "2026-12-10",
     "price": 2,
     "invoice": "INV-S-1001",
     "sample": true
    }
   ]
  }
 ],
 "invoices": [
  {
   "id": "inv-s-1",
   "number": "INV-S-1001",
   "supplier": "مورد تجريبي (بن) Sample supplier",
   "date": "2026-12-10",
   "sample": true,
   "lines": [
    {
     "ing": "ing-bean",
     "qty": 5,
     "unit": "kg",
     "unitPrice": 750
    },
    {
     "ing": "ing-cocoa",
     "qty": 1,
     "unit": "kg",
     "unitPrice": 350
    }
   ]
  },
  {
   "id": "inv-s-2",
   "number": "INV-S-1002",
   "supplier": "مورد تجريبي (ألبان) Sample supplier",
   "date": "2026-12-11",
   "sample": true,
   "lines": [
    {
     "ing": "ing-milk",
     "qty": 40,
     "unit": "L",
     "unitPrice": 40
    },
    {
     "ing": "ing-butter",
     "qty": 5,
     "unit": "kg",
     "unitPrice": 230
    }
   ]
  }
 ]
};
