const STORE_KEY = "tarana_thrift_demo_products";
const AUTH_KEY = "tarana_thrift_demo_auth";

export const DEMO_ADMIN_EMAIL = "demo@tarana.ph";
export const DEMO_ADMIN_PASSWORD = "demo1234";

const placeholder = (title, subtitle) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000" viewBox="0 0 800 1000"><rect width="800" height="1000" fill="#e9e2d6"/><text x="400" y="470" font-family="Georgia, serif" font-size="44" fill="#57534e" text-anchor="middle">${title}</text><text x="400" y="540" font-family="Arial, sans-serif" font-size="24" fill="#a8a29e" text-anchor="middle">${subtitle}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

const hoursAgo = (hours) => new Date(Date.now() - hours * 3600 * 1000).toISOString();

const seed = [
  {
    name: "Vintage Oversized Polo",
    price: 450,
    category: "T-Shirt",
    size: "Large",
    condition: "Good",
    description: "Vintage oversized polo in good condition. Perfect for casual outfits and layering over tees.",
    status: "available",
    createdAt: hoursAgo(2),
  },
  {
    name: "90s Graphic Tee",
    price: 350,
    category: "T-Shirt",
    size: "Medium",
    condition: "Good",
    description: "Classic 90s graphic tee with a worn-in vintage feel. Great streetwear staple.",
    status: "available",
    createdAt: hoursAgo(6),
  },
  {
    name: "Denim Trucker Jacket",
    price: 800,
    category: "Jackets",
    size: "Large",
    condition: "Good",
    description: "Classic denim trucker jacket with a clean look. Pairs well with almost anything.",
    status: "available",
    createdAt: hoursAgo(20),
  },
  {
    name: "Cargo Shorts",
    price: 380,
    category: "Shorts",
    size: "32",
    condition: "Like New",
    description: "Utility cargo shorts in great shape. Multiple pockets, relaxed fit.",
    status: "available",
    createdAt: hoursAgo(28),
  },
  {
    name: "Chunky Knit Jacket",
    price: 420,
    category: "Jackets",
    size: "Medium",
    condition: "Good",
    description: "Cozy chunky knit jacket, perfect for cool weather. Soft and comfortable.",
    status: "available",
    createdAt: hoursAgo(50),
  },
  {
    name: "Vintage Striped Tee",
    price: 300,
    category: "T-Shirt",
    size: "Large",
    condition: "Good",
    description: "Trendy striped vintage tee in good condition. Clean and easy to style.",
    status: "available",
    createdAt: hoursAgo(70),
  },
  {
    name: "High-Waist Denim Shorts",
    price: 350,
    category: "Shorts",
    size: "28",
    condition: "Good",
    description: "High-waist denim shorts with a soft flow. Great for everyday wear.",
    status: "available",
    createdAt: hoursAgo(90),
  },
  {
    name: "Pleated Shorts",
    price: 380,
    category: "Shorts",
    size: "Medium",
    condition: "Fair",
    description: "Pleated shorts with a clean vintage look. Good condition.",
    status: "sold",
    createdAt: hoursAgo(120),
  },
  {
    name: "Vintage Button-Up Tee",
    price: 420,
    category: "T-Shirt",
    size: "Medium",
    condition: "Good",
    description: "Vintage button-up tee with a relaxed fit. Great for smart-casual looks.",
    status: "sold",
    createdAt: hoursAgo(150),
  },
];

function load() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  const products = seed.map((p, i) => ({
    id: `demo-${i + 1}`,
    ...p,
    images: [placeholder(p.name, "Tara na Thrift"), placeholder(p.name, "Tara na Thrift (2)")],
  }));
  save(products);
  return products;
}

function save(products) {
  localStorage.setItem(STORE_KEY, JSON.stringify(products));
}

const delay = (ms = 350) => new Promise((resolve) => setTimeout(resolve, ms));

const demoService = {
  getProducts: async () => {
    await delay();
    return [...load()].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  },
  getProduct: async (id) => {
    await delay(250);
    return load().find((p) => p.id === id) || null;
  },
  addProduct: async (data) => {
    await delay();
    const products = load();
    const product = {
      id: `demo-${Date.now()}`,
      ...data,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    products.push(product);
    save(products);
    return product;
  },
  updateProduct: async (id, data) => {
    await delay();
    const products = load().map((p) =>
      p.id === id ? { ...p, ...data, updatedAt: new Date().toISOString() } : p,
    );
    save(products);
    return products.find((p) => p.id === id);
  },
  deleteProduct: async (id) => {
    await delay();
    save(load().filter((p) => p.id !== id));
  },
  getSettings: async () => {
    await delay(150);
    try {
      const raw = localStorage.getItem("tarana_thrift_demo_settings");
      if (raw) return JSON.parse(raw);
    } catch {
      // ignore
    }
    return null;
  },
  updateSettings: async (settings) => {
    await delay();
    localStorage.setItem("tarana_thrift_demo_settings", JSON.stringify(settings));
    return settings;
  },
  uploadImages: async (files) => {
    await delay(700);
    return Promise.all(
      files.map((file) => {
        return new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });
      }),
    );
  },
  deleteImages: async () => {},
  getSession: () => localStorage.getItem(AUTH_KEY),
  signIn: async (email, password) => {
    await delay(600);
    if (
      email.trim().toLowerCase() === DEMO_ADMIN_EMAIL &&
      password === DEMO_ADMIN_PASSWORD
    ) {
      localStorage.setItem(AUTH_KEY, JSON.stringify({ email, uid: "demo-admin" }));
      return { email, uid: "demo-admin" };
    }
    throw new Error("Invalid email or password.");
  },
  signOut: async () => {
    localStorage.removeItem(AUTH_KEY);
  },
};

export default demoService;