import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { connectDB } from '../config/db.js';
import { User } from '../models/User.js';
import { Restaurant } from '../models/Restaurant.js';
import { FoodItem } from '../models/FoodItem.js';
import { Voucher } from '../models/Voucher.js';
import { Cart } from '../models/Cart.js';
import { Order } from '../models/Order.js';
const curry =
  'https://images.pexels.com/photos/28674690/pexels-photo-28674690/free-photo-of-rich-indian-lamb-curry-in-traditional-metal-bowl.jpeg?auto=compress&dpr=1&h=750&w=1260';
const feast =
  'https://images.pexels.com/photos/19709548/pexels-photo-19709548/free-photo-of-plates-and-bowls-with-a-burger-sandwiches-and-pizza-on-a-table.jpeg?auto=compress&dpr=1&h=750&w=1260';
const dessert =
  'https://images.pexels.com/photos/3851000/pexels-photo-3851000.jpeg?auto=compress&dpr=1&h=750&w=1260';
const restaurants = [
  [
    'The Good Bowl',
    'Wholesome bowls layered with bold Indian flavours.',
    ['Healthy', 'Indian'],
    4.8,
    25,
    29,
    199,
    curry,
    'Koramangala, Bengaluru',
    true,
    '50% OFF up to ₹150',
  ],
  [
    'Spice Route',
    'North Indian classics made with slow-roasted spices.',
    ['Indian', 'Biryani'],
    4.6,
    32,
    39,
    249,
    curry,
    'Indiranagar, Bengaluru',
    true,
    '₹100 OFF',
  ],
  [
    'Pizza Corner',
    'Hand-tossed pizzas with generous, fresh toppings.',
    ['Pizza', 'Italian'],
    4.4,
    30,
    29,
    199,
    feast,
    'HSR Layout, Bengaluru',
    true,
    '20% OFF',
  ],
  [
    'Burger House',
    'Big, juicy burgers and loaded sides.',
    ['Burgers', 'American'],
    4.3,
    24,
    19,
    149,
    feast,
    'BTM Layout, Bengaluru',
    false,
    '',
  ],
  [
    'Biryani Junction',
    'Dum biryani sealed with tradition.',
    ['Biryani', 'Indian'],
    4.7,
    38,
    49,
    299,
    curry,
    'Jayanagar, Bengaluru',
    true,
    'Free delivery',
  ],
  [
    'South Indian Kitchen',
    'Comforting dosas, idlis and filter coffee.',
    ['South Indian'],
    4.5,
    20,
    19,
    99,
    curry,
    'Malleshwaram, Bengaluru',
    false,
    '10% OFF',
  ],
  [
    'Green Bowl',
    'Bright salads and protein-rich grain bowls.',
    ['Healthy'],
    4.6,
    22,
    29,
    199,
    feast,
    'Whitefield, Bengaluru',
    true,
    '',
  ],
  [
    'Sweet Cravings',
    'Celebration-worthy desserts, baked fresh.',
    ['Desserts', 'Beverages'],
    4.7,
    28,
    25,
    149,
    dessert,
    'JP Nagar, Bengaluru',
    true,
    '20% OFF',
  ],
];
const menus = [
  [
    ['Grilled Chicken Bowl', 249, false],
    ['Paneer Power Bowl', 219, true],
    ['Dal Khichdi Bowl', 179, true],
    ['Fresh Lime Soda', 69, true],
  ],
  [
    ['Paneer Butter Masala', 229, true],
    ['Butter Naan', 49, true],
    ['Chicken Tikka Masala', 279, false],
    ['Jeera Rice', 129, true],
  ],
  [
    ['Margherita Pizza', 199, true],
    ['Farmhouse Pizza', 299, true],
    ['Chicken Pepperoni Pizza', 349, false],
    ['Garlic Bread', 119, true],
  ],
  [
    ['Classic Veg Burger', 149, true],
    ['Chicken Burger', 189, false],
    ['Loaded Fries', 139, true],
    ['Cold Coffee', 109, true],
  ],
  [
    ['Chicken Biryani', 249, false],
    ['Paneer Biryani', 219, true],
    ['Mutton Biryani', 329, false],
    ['Gulab Jamun', 89, true],
  ],
  [
    ['Masala Dosa', 99, true],
    ['Idli Vada Combo', 89, true],
    ['Mini Tiffin', 149, true],
    ['Filter Coffee', 59, true],
  ],
  [
    ['Mediterranean Bowl', 239, true],
    ['Teriyaki Chicken Bowl', 269, false],
    ['Avocado Salad', 229, true],
    ['Berry Smoothie', 129, true],
  ],
  [
    ['Chocolate Brownie', 119, true],
    ['Rasmalai', 109, true],
    ['Chocolate Truffle Cake', 169, true],
    ['Mango Shake', 119, true],
  ],
];
async function seed() {
  await connectDB();
  await Promise.all([
    User.deleteMany({}),
    Restaurant.deleteMany({}),
    FoodItem.deleteMany({}),
    Voucher.deleteMany({}),
    Cart.deleteMany({}),
    Order.deleteMany({}),
  ]);
  const docs = await Restaurant.insertMany(
    restaurants.map(
      ([
        name,
        description,
        cuisine,
        rating,
        deliveryTime,
        deliveryFee,
        minimumOrder,
        image,
        address,
        featured,
        offer,
      ]) => ({
        name,
        description,
        cuisine,
        rating,
        deliveryTime,
        deliveryFee,
        minimumOrder,
        image,
        address,
        isOpen: true,
        featured,
        offer,
      }),
    ),
  );
  await FoodItem.insertMany(
    docs.flatMap((r, i) =>
      menus[i]!.map(([name, price, isVeg], j) => ({
        restaurantId: r._id,
        name,
        description: `Freshly prepared ${String(name).toLowerCase()} with quality ingredients.`,
        category:
          i === 2
            ? 'Pizza'
            : i === 3
              ? 'Burgers'
              : i === 7
                ? 'Desserts'
                : i === 5
                  ? 'South Indian'
                  : i === 4
                    ? 'Biryani'
                    : i === 6
                      ? 'Healthy'
                      : 'Indian',
        price,
        image: i === 7 ? dessert : i === 2 || i === 3 || i === 6 ? feast : curry,
        isVeg,
        isAvailable: true,
        rating: 4.2 + (j % 3) * 0.2,
        preparationTime: 15 + j * 5,
      })),
    ),
  );
  await Voucher.insertMany(
    [
      {
        code: 'WELCOME50',
        description: '50% off up to ₹150',
        discountType: 'PERCENT',
        discountValue: 50,
        maxDiscount: 150,
        minimumOrder: 299,
      },
      {
        code: 'FOODIE100',
        description: 'Flat ₹100 off',
        discountType: 'FLAT',
        discountValue: 100,
        minimumOrder: 499,
      },
      {
        code: 'SAVE20',
        description: '20% off up to ₹200',
        discountType: 'PERCENT',
        discountValue: 20,
        maxDiscount: 200,
        minimumOrder: 599,
      },
      {
        code: 'FREEDEL',
        description: 'Free delivery',
        discountType: 'FREE_DELIVERY',
        discountValue: 0,
        minimumOrder: 399,
      },
    ].map(v => ({ ...v, isActive: true, expiryDate: new Date('2030-12-31') })),
  );
  const password = await bcrypt.hash('Foodie@123', 12);
  await User.create([
    { name: 'Demo User', email: 'demo@foodie.test', phone: '9876543210', password, role: 'USER' },
    {
      name: 'Foodie Admin',
      email: 'admin@foodie.test',
      phone: '9999999999',
      password,
      role: 'ADMIN',
    },
  ]);
  console.log(`Seeded ${docs.length} restaurants, 32 foods, 4 vouchers and 2 users.`);
  process.exit(0);
}
seed().catch(err => {
  console.error(err);
  process.exit(1);
});
