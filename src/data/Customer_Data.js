export const customerOrders = [
  {
    id: "GM-240618",
    date: "18 Jun 2025",
    status: "Out for Delivery",
    statusKey: "out-for-delivery",
    total: "₹251",
    deliveryDate: "Today, 6:00 PM - 8:00 PM",
    paymentMethod: "Cash on Delivery",
    address: {
      name: "Aarav Sharma",
      phone: "+91 98765 43210",
      text: "24 Green Park, near City Garden, New Delhi, 110016",
    },
    items: [
      {
        id: "milk",
        name: "Full Cream Milk",
        size: "500 ml",
        quantity: 2,
        price: "₹76",
        image:
          "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=160&q=80",
      },
      {
        id: "apples",
        name: "Fresh Red Apples",
        size: "4 pcs",
        quantity: 1,
        price: "₹120",
        image:
          "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=160&q=80",
      },
      {
        id: "bread",
        name: "Whole Wheat Bread",
        size: "400 g",
        quantity: 1,
        price: "₹45",
        image:
          "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=160&q=80",
      },
    ],
    bill: {
      itemTotal: "₹241",
      delivery: "₹25",
      handling: "₹5",
      discount: "-₹20",
      payable: "₹251",
    },
  },
  {
    id: "GM-240592",
    date: "16 Jun 2025",
    status: "Processing",
    statusKey: "processing",
    total: "₹152",
    deliveryDate: "Tomorrow, 9:00 AM - 11:00 AM",
    paymentMethod: "UPI",
    address: {
      name: "Aarav Sharma",
      phone: "+91 98765 43210",
      text: "8th Floor, Orion Tower, Connaught Place, New Delhi, 110001",
    },
    items: [
      {
        id: "curd",
        name: "Plain Pouch Curd",
        size: "380 g",
        quantity: 2,
        price: "₹74",
        image:
          "https://images.unsplash.com/photo-1571212515416-fef01fc43637?auto=format&fit=crop&w=160&q=80",
      },
      {
        id: "tomatoes",
        name: "Farm Tomatoes",
        size: "500 g",
        quantity: 2,
        price: "₹64",
        image:
          "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=160&q=80",
      },
    ],
    bill: {
      itemTotal: "₹138",
      delivery: "₹25",
      handling: "₹5",
      discount: "-₹16",
      payable: "₹152",
    },
  },
  {
    id: "GM-240501",
    date: "12 Jun 2025",
    status: "Delivered",
    statusKey: "delivered",
    total: "₹96",
    deliveryDate: "Delivered on 12 Jun 2025",
    paymentMethod: "Credit / Debit Card",
    address: {
      name: "Aarav Sharma",
      phone: "+91 98765 43210",
      text: "24 Green Park, near City Garden, New Delhi, 110016",
    },
    items: [
      {
        id: "banana",
        name: "Fresh Bananas",
        size: "6 pcs",
        quantity: 1,
        price: "₹45",
        image:
          "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=160&q=80",
      },
      {
        id: "spinach",
        name: "Fresh Spinach",
        size: "250 g",
        quantity: 1,
        price: "₹28",
        image:
          "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=160&q=80",
      },
    ],
    bill: {
      itemTotal: "₹73",
      delivery: "₹25",
      handling: "₹5",
      discount: "-₹7",
      payable: "₹96",
    },
  },
  {
    id: "GM-240477",
    date: "08 Jun 2025",
    status: "Cancelled",
    statusKey: "cancelled",
    total: "₹130",
    deliveryDate: "Cancelled on 08 Jun 2025",
    paymentMethod: "Wallet",
    address: {
      name: "Aarav Sharma",
      phone: "+91 98765 43210",
      text: "24 Green Park, near City Garden, New Delhi, 110016",
    },
    items: [
      {
        id: "orange-juice",
        name: "Orange Juice",
        size: "1 l",
        quantity: 1,
        price: "₹110",
        image:
          "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=160&q=80",
      },
    ],
    bill: {
      itemTotal: "₹110",
      delivery: "₹25",
      handling: "₹5",
      discount: "₹10",
      payable: "₹130",
    },
  },
];

export const customerAddresses = [
  {
    id: "home",
    label: "Home",
    name: "Aarav Sharma",
    phone: "+91 98765 43210",
    address: "24 Green Park, near City Garden, New Delhi, 110016",
  },
  {
    id: "work",
    label: "Work",
    name: "Aarav Sharma",
    phone: "+91 98765 43210",
    address: "8th Floor, Orion Tower, Connaught Place, New Delhi, 110001",
  },
];
