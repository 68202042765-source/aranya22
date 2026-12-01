// ==============================
// CAT HOUSE - STORE SYSTEM
// ==============================

const DEFAULT_PRODUCTS = [
  {
    id: 101,
    name: "Whiskas",
    category: "อาหาร",
    price: 175,
    stock: 10,
    image: "./9yuQvRUllRoz5qVfc6xeTUr5HjfkumPlMvQfMv9X54YSLLF4E1Y47C37SbQUVC-FLdTtRC1qJhO20QKXkbk9Qa0DGLKhLyIgkWGuOn3sIoZ25WbyZun15xDNjYaWb9cZo-KuHWezQzdpjZIHYIUokxudxyGCNK9Hgwoo2y_oUHk.jfif",
    description: ""
  },
  {
    id: 102,
    name: "Me-O",
    category: "อาหาร",
    price: 125,
    stock: 10,
    image: "./INCYx3icDcltDkMwAADQEyE6YiTLor6SZUNs2PyjpAxtrUXmILvbbrO9v-_7aYVg3FKUhqDXm4mmlkRFgIy5KEWHZERHhbeUsY7g43T4n2WHtRmga94Xw3hxMNMztbcfU35qKmI4C4gHcnbj4QbSNJOgUcG7u0v0J_QNbY4ic595NkcqLaHbglkLAM2TzcfehhYbwEKvw3WNfmqXNGM.webp",
    description: ""
  },
  {
    id: 103,
    name: "SmartHeart Adult Chicken & Tuna",
    category: "อาหาร",
    price: 145,
    stock: 10,
    image: "./uRxTEL20Q5vmiU7NrJAv-upjGMS8d1OD4BqSyBMtDvUpKQ7B8UALAgznvtIzvGjRo2HsLIdcCbcb1eEOvaxHzVbBdcw5vfJ_rFsB_Ff7zsd2Z4IF3q5uzbCPSFyNZaKgyJAk04qFgbzMx6U2196NNRMNZILvPEq5dqEnVeGJOj2bLO_wtvDnx5k88tL7pLAuNmtiONMzYm3MfCN2QISuvvgeyhCBZvryeGJlQM4S.webp",
    description: ""
  },
  {
    id: 104,
    name: "Nekko Holistic & Grain-Free",
    category: "อาหาร",
    price: 165,
    stock: 10,
    image: "./-SmN2tTfjigPBDn3n4pgEnjmhrwLBXeS1OAiNwmstLFbK3gIWJv3o7f6e1lNN1OhVVQxAdAvlDKzWzs36DewO7RroLuHL-6J3-gQcVnowJqFqE7-Mu-1nYpUS1Iomg5Ke_5fqFSwZFpfNgrP0ZuKmWLqGxC2RywiOc1C5HIYVWyF_sR3m6b-cJWQXdvT2fSA.jfif",
    description: ""
  },
  {
    id: 105,
    name: "Purina Pro Plan",
    category: "อาหาร",
    price: 225,
    stock: 10,
    image: "./WyLikqwq4KPFalssMcq-GLjF7yIXR5A1EMyX9R3cgcTS3MeLvb2s24VRzk7hMTOfzXz7FVrfFzcqC3T-mKxMF6FWmzpMOZqIygR-YhIzlWHglTAm_gdEJPMHoD-qooauFcjf_R86OUmXMEnTUW-Ts7Rd6_2bd-yfum8IfAHDwh0.jfif",
    description: ""
  },
  {
    id: 106,
    name: "CIAO Churu",
    category: "ขนม",
    price: 50,
    stock: 10,
    image: "./xsNP0j5m-G6pcj8Q1AY1vzP-e0--jMJmlsuv9mmpUIkBs3tDlXWIlvaGBp344AqdLQ3ke9vwftHeJsSkmRKkmjsGUMvyRFJ2uNoGjV_dIM7OwQ11VnB3v87wrKVg3Z2xrenRxlww1vpYE6AaJaD3KXLZmdTRNYBe7c5YAEggMy24IYelllKmkD7jt10M-Obo.jfif",
    description: ""
  },
  {
    id: 107,
    name: "TEMPTATIONS Cat Treats",
    category: "ขนม",
    price: 99,
    stock: 10,
    image: "./fYQZDientqmvFp9IWlMLhNAWiXCWmOBfI3NDJeHEMp-XiSzIWtV48w7E-XpLQ-uUQFcIYrEBYytyZtrC9ifWniL_Gy8-CxNIB_5s6pJPrJSENYAk2iqWLjKCvYVipCj4UoWJL-qnsMH7g6zqeUAdsroaqirXW12vTft3kQ9hW4X6HgPD-d7fA43NCT-I-Jay.jfif",
    description: ""
  },
  {
    id: 108,
    name: "Me-O Creamy Treat",
    category: "ขนม",
    price: 65,
    stock: 10,
    image: "./_Qxvl0PoyRH61i8OzOQNnRNFL2Qe5jca_QV91sTxbtYip8iaG--tyaGZMasBPfDLNfrs7bUZDZyV2qxYoFSAFNbA6xF6zSjoZeY_uOASRMtb6dmwZ595ZPbj_zwE09Fw9M3MzrGsVAtz64CaBmhWGTHGgr87rQPvwEE0Jw7TDINONEpKe4leNLmahVAlRNn3.jfif",
    description: ""
  },
  {
    id: 109,
    name: "อกไก่ฟรีซดราย",
    category: "ขนม",
    price: 129,
    stock: 10,
    image: "./UHMqIz7RUOfNP0GT3gdXyXqTyT1i_flUoqWdx0N4V0XFOkMvPCKjcX-QwXZEs8unZi6z3Q9WrD32c4e6lMGUYBhWTF7Y-6ou3rPJA_GAHC9M-UALmsyAbiYb99EvGD2e7Zy-b4OBIA7WCIBg6FoxeMkvquBb5LTq6lQp9h2mHuleUW4QvpzV8hsSvVrWrRcl.jfif",
    description: ""
  },
  {
    id: 110,
    name: "Moochie Creamy Treats",
    category: "ขนม",
    price: 55,
    stock: 10,
    image: "./images.jfif",
    description: ""
  },
  {
    id: 111,
    name: "กระบะทรายแมว KUMA",
    category: "ของใช้",
    price: 239,
    stock: 10,
    image: "./75663972.jpg",
    description: ""
  },
  {
    id: 112,
    name: "ที่ตักทรายแมวสแตนเลส",
    category: "ของใช้",
    price: 39,
    stock: 10,
    image: "./g5O_9BQXidaf-sBnuJx6vSb6hMWRIbqYaq_oEwCcjUO6-5sgo17kOer1ZAb0IzCmZ8ErMkVkJfHFKWSo_QkNx2BX52xHGN3oI8ul-RH96qQ9kCuNpdc3Mkr7mxdasQB9wKvXVTGRkYP3jvE8a7BXaeJ7bZnqO_5mnMpEiBt4OBCEA9WiekzQDVvBtjHT9_ek.jfif",
    description: ""
  },
  {
    id: 113,
    name: "ชามอาหารคู่พร้อมขวดให้น้ำ KUMA",
    category: "ของใช้",
    price: 100,
    stock: 10,
    image: "./fh9UIYx9A7okSY5NI7PKgil6a9dLm-7CSiTx9kJPB_s4QxB3RIOe9gBE6zH3IQBwLiBXwk_5ZHvW_ZU5tHK2t-SQWSbFNxEvA3Rg4mrkPjKYkVP8sYr3umOhGczWzLnaSPO1fHSym5ExKilHiUDKIW6axpnajYEoAVRsZyhigUVUujJueRrYg9zxefHR68HP.jfif",
    description: ""
  },
  {
    id: 114,
    name: "น้ำพุแมว อัจฉริยะไร้สาย",
    category: "ของใช้",
    price: 359,
    stock: 10,
    image: "./Y6cB2ZEXSLN-6f7YPalegWh7QOAarbbmDPe_29CoT8X-BTKtV7TFBC45YOAe_Npu2MRrwZXqvq_Qu6owq-ZVOWoDd6Y-of8NiH8XpY9MQxd6b_72LgEUhoDTGtT-TVt4Ycw-nPQO853lHFBJe2zjl-It-EK6cZTFV0SVwPtrMnxqhH6zd-ioXTQvt5xlBL6W.jfif",
    description: ""
  },
  {
    id: 115,
    name: "KASTY Original Tofu Litter",
    category: "ของใช้",
    price: 250,
    stock: 10,
    image: "./6EXJ0PFioS9QiSkXwjM84MKaJ0_F0xNvSF8DwXxOCYMtwuGjDPAC6bk9Oq2u-GTaEHWW2zHuW7nDl_l5AQfzdq24mvZZLiziU8V1NZOOFAXnHvY1Y3oAbQa7xD3RpL1zR_JtTbYgKLRCX2j-cIc_qm3HSN55Z2OxaaVB8fkjQ_o1fGjfYWjfUNli8vVy_TVV.jfif",
    description: ""
  },
  {
    id: 116,
    name: "ไม้ล่อแมวขนนก",
    category: "ของเล่น",
    price: 29,
    stock: 10,
    image: "./j0SJLC2mZqHsjTkVc-Gmf2KHWLwA3RfhV5PqTGFjbfKyNJHL7aM61MNNdmwakxQEpN0Eqjk7YiVj9OWJscym_0at5irO0eL35Qdy9g9L4FRqfISKfsj7vGyhnBNFuInuZxD31Wi7T5Jtj6p97h3hym4eoyd7_rOF4kd5YdKoo59eQsdD14wBxW9HOfgeeaLb.jfif",
    description: ""
  },
  {
    id: 117,
    name: "รางบอลแมว 3 ชั้น",
    category: "ของเล่น",
    price: 45,
    stock: 10,
    image: "./jSMbSPX8tJZlAsu3AeQIDcnN7mkO601Y66rMQ_kQicEBl2yX36SiTiZvG_BQ6u6mKhUkEJCXZYWmPOhTAb-lfnrOo2Q9ALlilhwWWnI-Lddbqek4tAuuU2atyUrePRduJ6eU9nniiMtcBm2VcjAvCtEbXHDGnrF5O2fMXg3lcs2xn3ygRrZr-0hJ6u2tBG0h.jfif",
    description: ""
  },
  {
    id: 118,
    name: "ตุ๊กตาปลาแคทนิป",
    category: "ของเล่น",
    price: 35,
    stock: 10,
    image: "./1XqhXY2j9A3SndzHCsg_EBWO0It_x9SHun4aOYUsV2oKpWdaEZ25H7EovpHD7E8IzkxBpBPlQYFo6M9HJtQUHG2FifbDv3AnJPJvN7Kfkb2nyUlUWC16CkxRYpp5wsUisx9ycpRvLFlitC7dLk-qKuoPvLTnDglCwWPB7Bmakei-5WkE-I51SSJw_QLAvLHW.jfif",
    description: ""
  },
  {
    id: 119,
    name: "ลูกบอลแมวอัตโนมัติ",
    category: "ของเล่น",
    price: 49,
    stock: 10,
    image: "./17704864416db6b3ff607962920fb1f22a16f4ce52_thumbnail_750x999.jpg",
    description: ""
  },
  {
    id: 120,
    name: "อุโมงค์ผ้าแมว",
    category: "ของเล่น",
    price: 60,
    stock: 10,
    image: "./1761479933ea253ecd5d5106214cf35637b86c3210_thumbnail_750x999.jpg",
    description: ""
  }
];

// ==============================
// STORAGE
// ==============================

const LEGACY_DEFAULT_PRODUCTS = [
  {
    id: 1,
    name: "อาหารแมว Royal Canin",
    category: "อาหาร",
    price: 450,
    stock: 20,
    image: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=600",
    description: "อาหารแมวคุณภาพสำหรับแมวโต"
  },
  {
    id: 2,
    name: "ขนมแมวเลีย Tuna",
    category: "ขนม",
    price: 89,
    stock: 35,
    image: "./170594.jpg",
    description: "ขนมแมวเลียรสปลาทูน่า"
  },
  {
    id: 3,
    name: "ทรายแมวเต้าหู้",
    category: "ของใช้",
    price: 159,
    stock: 12,
    image: "https://images.unsplash.com/photo-1545249390-6bdfa286032f?w=600",
    description: "ทรายแมวเต้าหู้ จับตัวเป็นก้อน"
  },
  {
    id: 4,
    name: "ของเล่นลูกบอล",
    category: "ของเล่น",
    price: 59,
    stock: 4,
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600",
    description: "ของเล่นสำหรับแมวทุกวัย"
  }
];

function loadData(key, fallback) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch (error) {
    console.error("Storage error:", error);
    return fallback;
  }
}

const savedProducts = loadData("catHouseProducts", null);
const hasLegacyDefaults =
  Array.isArray(savedProducts) &&
  savedProducts.length === LEGACY_DEFAULT_PRODUCTS.length &&
  savedProducts.every((product, index) => {
    const legacy = LEGACY_DEFAULT_PRODUCTS[index];
    return product.id === legacy.id &&
      product.name === legacy.name &&
      product.category === legacy.category &&
      Number(product.price) === legacy.price &&
      Number(product.stock) === legacy.stock &&
      product.image === legacy.image &&
      product.description === legacy.description;
  });

let products = hasLegacyDefaults
  ? DEFAULT_PRODUCTS
  : (savedProducts || DEFAULT_PRODUCTS);

if (hasLegacyDefaults) {
  localStorage.setItem("catHouseProducts", JSON.stringify(products));
}

let cart = loadData("catHouseCart", []);

function saveProducts() {
  localStorage.setItem("catHouseProducts", JSON.stringify(products));
}

function saveCart() {
  localStorage.setItem("catHouseCart", JSON.stringify(cart));
}

// ==============================
// HELPERS
// ==============================

function money(number) {
  return Number(number).toLocaleString("th-TH") + " บาท";
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function safeImage(url) {
  if (/^(https?:\/\/|data:image\/|\.\/)/i.test(url || "")) {
    return url;
  }
  return "";
}

function placeholderImage() {
  const placeholder = '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="500" viewBox="0 0 600 500"><rect width="600" height="500" fill="#f0ebe3"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#776650" font-family="Arial, sans-serif" font-size="38" font-weight="bold">CAT HOUSE</text></svg>';
  return `data:image/svg+xml,${encodeURIComponent(placeholder)}`;
}

// ==============================
// STORE DISPLAY
// ==============================

let selectedCategory = "ทั้งหมด";

function displayProducts() {
  const grid = document.getElementById("productGrid");
  const keyword = document.getElementById("searchInput")
    .value.trim().toLowerCase();

  const filtered = products.filter(product => {
    const matchCategory =
      selectedCategory === "ทั้งหมด" ||
      product.category === selectedCategory;

    const matchSearch =
      product.name.toLowerCase().includes(keyword) ||
      product.description.toLowerCase().includes(keyword);

    return matchCategory && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = "<p>ไม่พบสินค้าที่ค้นหา</p>";
    return;
  }

  grid.innerHTML = filtered.map(product => {
    const soldOut = Number(product.stock) <= 0;
    const image = safeImage(product.image) || placeholderImage();

    return `
      <article class="product-card">
        <div class="product-image">
          <img src="${escapeHTML(image)}"
               alt="${escapeHTML(product.name)}"
               onerror="this.src='${placeholderImage()}'">

          ${Number(product.stock) <= 5 && !soldOut
            ? '<span class="stock-label">เหลือน้อย</span>'
            : ''}

          ${soldOut
            ? '<span class="stock-label">สินค้าหมด</span>'
            : ''}
        </div>

        <div class="product-info">
          <small>${escapeHTML(product.category)}</small>
          <h3>${escapeHTML(product.name)}</h3>

          <p class="product-description">
            ${escapeHTML(product.description)}
          </p>

          <div class="product-bottom">
            <span class="price">${money(product.price)}</span>

            <button class="add-btn"
              ${soldOut ? "disabled" : ""}
              onclick="addToCart(${Number(product.id)})">
              +
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

// ==============================
// CATEGORY AND SEARCH
// ==============================

document.querySelectorAll(".category").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".category").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");
    selectedCategory = button.dataset.category;

    displayProducts();
  });
});

document.getElementById("searchInput")
  .addEventListener("input", displayProducts);

// ==============================
// SHOPPING CART
// ==============================

function addToCart(id) {
  const product = products.find(item => item.id === id);

  if (!product || product.stock <= 0) return;

  const item = cart.find(item => item.id === id);

  const quantityInCart = item ? item.quantity : 0;

  if (quantityInCart >= product.stock) {
    alert("สินค้าในสต็อกมีไม่เพียงพอ");
    return;
  }

  if (item) {
    item.quantity++;
  } else {
    cart.push({
      id: product.id,
      quantity: 1
    });
  }

  updateCart();
}

function updateCart() {
  cart = cart.filter(item => {
    const product = products.find(p => p.id === item.id);
    return product && item.quantity > 0;
  });

  const count = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  const total = cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartTotal").textContent = money(total);

  const container = document.getElementById("cartItems");

  if (cart.length === 0) {
    container.innerHTML = "<p>ยังไม่มีสินค้าในตะกร้า</p>";
  } else {
    container.innerHTML = cart.map(item => {
      const product = products.find(p => p.id === item.id);

      if (!product) return "";

      return `
        <div class="cart-row">
          <div>
            <strong>${escapeHTML(product.name)}</strong>
            <small>${money(product.price)}</small>
          </div>

          <div>
            <button onclick="changeCart(${product.id}, -1)">−</button>
            ${item.quantity}
            <button onclick="changeCart(${product.id}, 1)">+</button>
          </div>
        </div>
      `;
    }).join("");
  }

  saveCart();
}

function changeCart(id, amount) {
  const item = cart.find(p => p.id === id);
  const product = products.find(p => p.id === id);

  if (!item || !product) return;

  if (amount > 0 && item.quantity >= product.stock) {
    alert("สินค้าในสต็อกมีไม่เพียงพอ");
    return;
  }

  item.quantity += amount;

  cart = cart.filter(item => item.quantity > 0);

  updateCart();
}

function toggleCart() {
  document.getElementById("cartPanel").classList.add("open");
  document.getElementById("overlay").classList.add("show");
}

function closePanels() {
  document.getElementById("cartPanel").classList.remove("open");
  document.getElementById("overlay").classList.remove("show");
}

// ==============================
// CHECKOUT DEMO
// ==============================

function checkout() {
  if (cart.length === 0) {
    alert("กรุณาเลือกสินค้าก่อน");
    return;
  }

  const insufficient = cart.some(item => {
    const product = products.find(p => p.id === item.id);
    return !product || item.quantity > product.stock;
  });

  if (insufficient) {
    alert("สินค้าในสต็อกไม่เพียงพอ กรุณาตรวจสอบตะกร้า");
    return;
  }

  const confirmOrder = confirm(
    "ยืนยันการสั่งซื้อสินค้าใช่หรือไม่?"
  );

  if (!confirmOrder) return;

  cart.forEach(item => {
    const product = products.find(p => p.id === item.id);
    product.stock -= item.quantity;
  });

  products = [...products];
  cart = [];

  saveProducts();
  saveCart();

  displayProducts();
  updateCart();
  updateDashboard();
  renderAdminProducts();

  closePanels();

  alert("บันทึกคำสั่งซื้อเรียบร้อยแล้ว (ตัวอย่าง)");
}

// ==============================
// ADMIN LOGIN
// ==============================

// บัญชีตัวอย่างสำหรับทดสอบเท่านั้น
const ADMIN_USER = "admin";
const ADMIN_PASS = "admin123";

function openAdminLogin() {
  document.getElementById("loginModal").classList.add("show");
}

function closeLogin() {
  document.getElementById("loginModal").classList.remove("show");
}

document.getElementById("loginForm")
  .addEventListener("submit", event => {
    event.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === ADMIN_USER && password === ADMIN_PASS) {
      closeLogin();

      document.getElementById("adminLayout").classList.add("show");

      updateDashboard();
      renderAdminProducts();

      document.getElementById("adminLayout")
        .scrollIntoView({ behavior: "smooth" });

    } else {
      document.getElementById("loginError").textContent =
        "ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง";
    }
  });

function logoutAdmin() {
  document.getElementById("adminLayout").classList.remove("show");

  document.getElementById("shop")
    .scrollIntoView({ behavior: "smooth" });
}

// ==============================
// ADMIN DASHBOARD
// ==============================

function updateDashboard() {
  const totalStock = products.reduce(
    (sum, item) => sum + Number(item.stock), 0
  );

  const lowStock = products.filter(
    item => Number(item.stock) <= 5
  ).length;

  document.getElementById("totalProducts").textContent =
    products.length;

  document.getElementById("totalStock").textContent =
    totalStock;

  document.getElementById("lowStock").textContent =
    lowStock;
}

function renderAdminProducts() {
  const tbody = document.getElementById("adminProducts");

  tbody.innerHTML = products.map(product => `
    <tr>
      <td>
        <div class="admin-product">
          <img src="${escapeHTML(safeImage(product.image) || placeholderImage())}"
               alt=""
               onerror="this.src='${placeholderImage()}'">
          <span>${escapeHTML(product.name)}</span>
        </div>
      </td>

      <td>${escapeHTML(product.category)}</td>

      <td>${money(product.price)}</td>

      <td>
        <strong style="color:${product.stock <= 5 ? '#c64d4d' : 'inherit'}">
          ${product.stock}
        </strong>
      </td>

      <td>
        <button class="action-btn"
          onclick="editProduct(${product.id})">
          แก้ไข
        </button>

        <button class="action-btn delete-btn"
          onclick="deleteProduct(${product.id})">
          ลบ
        </button>
      </td>
    </tr>
  `).join("");
}

// ==============================
// ADD / EDIT PRODUCT
// ==============================

function openProductForm() {
  document.getElementById("productForm").reset();
  document.getElementById("productId").value = "";
  document.getElementById("formTitle").textContent = "เพิ่มสินค้า";

  document.getElementById("imagePreview").innerHTML =
    "<span>ตัวอย่างรูปสินค้า</span>";

  document.getElementById("productModal").classList.add("show");
}

function closeProductForm() {
  document.getElementById("productModal").classList.remove("show");
}

function editProduct(id) {
  const product = products.find(p => p.id === id);

  if (!product) return;

  document.getElementById("productId").value = product.id;
  document.getElementById("productName").value = product.name;
  document.getElementById("productCategory").value = product.category;
  document.getElementById("productPrice").value = product.price;
  document.getElementById("productStock").value = product.stock;
  document.getElementById("productImage").value =
    product.image.startsWith("data:image") ? "" : product.image;

  document.getElementById("productDescription").value =
    product.description;

  document.getElementById("imageFile").value = "";

  const preview = document.getElementById("imagePreview");

  preview.innerHTML = product.image
    ? `<img src="${escapeHTML(product.image)}" alt="Preview">`
    : "<span>ตัวอย่างรูปสินค้า</span>";

  document.getElementById("formTitle").textContent = "แก้ไขสินค้า";

  document.getElementById("productModal").classList.add("show");
}

function deleteProduct(id) {
  if (!confirm("คุณต้องการลบสินค้านี้หรือไม่?")) return;

  products = products.filter(p => p.id !== id);
  cart = cart.filter(p => p.id !== id);

  saveProducts();
  saveCart();

  displayProducts();
  updateCart();
  updateDashboard();
  renderAdminProducts();
}

// ==============================
// IMAGE UPLOAD
// ==============================

let uploadedImage = "";

document.getElementById("imageFile")
  .addEventListener("change", event => {
    const file = event.target.files[0];

    if (!file) {
      uploadedImage = "";
      return;
    }

    if (!file.type.startsWith("image/")) {
      alert("กรุณาเลือกไฟล์รูปภาพ");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("กรุณาเลือกรูปภาพขนาดไม่เกิน 5 MB");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = event => {
      const image = new Image();

      image.onload = () => {
        const canvas = document.createElement("canvas");
        const maxSize = 900;

        let width = image.width;
        let height = image.height;

        if (width > height && width > maxSize) {
          height = height * maxSize / width;
          width = maxSize;
        } else if (height > maxSize) {
          width = width * maxSize / height;
          height = maxSize;
        }

        canvas.width = width;
        canvas.height = height;

        const context = canvas.getContext("2d");
        context.drawImage(image, 0, 0, width, height);

        uploadedImage = canvas.toDataURL("image/jpeg", 0.8);

        document.getElementById("imagePreview").innerHTML =
          `<img src="${uploadedImage}" alt="Preview">`;
      };

      image.onerror = () => alert("ไม่สามารถอ่านรูปภาพได้");
      image.src = event.target.result;
    };

    reader.readAsDataURL(file);
  });

// ==============================
// SAVE PRODUCT
// ==============================

document.getElementById("productForm")
  .addEventListener("submit", event => {
    event.preventDefault();

    const id = document.getElementById("productId").value;

    const name = document.getElementById("productName").value.trim();
    const category = document.getElementById("productCategory").value;
    const price = Number(document.getElementById("productPrice").value);
    const stock = Number(document.getElementById("productStock").value);

    const description =
      document.getElementById("productDescription").value.trim();

    const imageUrl =
      document.getElementById("productImage").value.trim();

    const existing = id
      ? products.find(p => p.id === Number(id))
      : null;

    if (!name || !Number.isFinite(price) || price < 0 ||
        !Number.isInteger(stock) || stock < 0) {
      alert("กรุณาตรวจสอบข้อมูลสินค้า");
      return;
    }

    const image = uploadedImage ||
      safeImage(imageUrl) ||
      (existing ? existing.image : "");

    if (!image) {
      alert("กรุณาใส่ URL รูปภาพหรืออัปโหลดรูปสินค้า");
      return;
    }

    const product = {
      id: existing ? existing.id : Date.now(),
      name,
      category,
      price,
      stock,
      image,
      description
    };

    if (existing) {
      products = products.map(p =>
        p.id === existing.id ? product : p
      );
    } else {
      products.push(product);
    }

    try {
      saveProducts();
    } catch (error) {
      alert("พื้นที่จัดเก็บไม่เพียงพอ กรุณาใช้รูปที่มีขนาดเล็กลง");
      return;
    }

    uploadedImage = "";

    closeProductForm();

    displayProducts();
    updateCart();
    updateDashboard();
    renderAdminProducts();

    alert("บันทึกข้อมูลสินค้าเรียบร้อยแล้ว");
  });

// ==============================
// INITIALIZE
// ==============================

displayProducts();
updateCart();