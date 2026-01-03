// Loading Screen
window.addEventListener("load", () => {
  const loadingScreen = document.querySelector(".loading-screen");
  setTimeout(() => {
    loadingScreen.classList.add("fade-out");
    setTimeout(() => {
      loadingScreen.style.display = "none";
    }, 500);
  }, 1500);
});

// Cart Management
class ShoppingCart {
  constructor() {
    this.cart = JSON.parse(localStorage.getItem("martabakCart")) || [];
    this.updateCartDisplay();
  }

  addItem(product) {
    const existingItem = this.cart.find((item) => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += product.quantity || 1;
    } else {
      this.cart.push({
        ...product,
        quantity: product.quantity || 1,
      });
    }

    this.saveCart();
    this.updateCartDisplay();
    this.showNotification("Item ditambahkan ke keranjang!");
  }

  removeItem(id) {
    this.cart = this.cart.filter((item) => item.id !== id);
    this.saveCart();
    this.updateCartDisplay();
    this.showNotification("Item dihapus dari keranjang");
  }

  updateQuantity(id, quantity) {
    const item = this.cart.find((item) => item.id === id);
    if (item) {
      item.quantity = quantity;
      if (item.quantity <= 0) {
        this.removeItem(id);
      } else {
        this.saveCart();
        this.updateCartDisplay();
      }
    }
  }

  clearCart() {
    this.cart = [];
    this.saveCart();
    this.updateCartDisplay();
    this.showNotification("Keranjang dikosongkan");
  }

  getTotal() {
    return this.cart.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  }

  getTotalItems() {
    return this.cart.reduce((total, item) => total + item.quantity, 0);
  }

  saveCart() {
    localStorage.setItem("martabakCart", JSON.stringify(this.cart));
  }

  updateCartDisplay() {
    const cartCount = document.querySelector(".cart-count");
    const cartTotal = document.querySelector(".cart-total");
    const cartItems = document.querySelector(".cart-items");
    const cartEmpty = document.querySelector(".cart-empty");

    // Update cart count
    const totalItems = this.getTotalItems();
    cartCount.textContent = totalItems;

    // Update cart total
    cartTotal.textContent = `Total: IDR ${this.getTotal().toLocaleString()}K`;

    // Update cart items
    if (this.cart.length === 0) {
      cartItems.innerHTML = "";
      cartEmpty.style.display = "flex";
    } else {
      cartEmpty.style.display = "none";
      cartItems.innerHTML = this.cart
        .map(
          (item) => `
        <div class="cart-item" data-id="${item.id}">
          <img src="${item.image}" alt="${item.name}" />
          <div class="item-detail">
            <h3>${item.name}</h3>
            <div class="item-price">IDR ${item.price}K</div>
            <div class="item-quantity">
              <button class="quantity-btn minus"><i data-feather="minus"></i></button>
              <input type="number" value="${item.quantity}" min="1" max="10" class="quantity-input">
              <button class="quantity-btn plus"><i data-feather="plus"></i></button>
            </div>
          </div>
          <i data-feather="trash-2" class="remove-item"></i>
        </div>
      `
        )
        .join("");

      // Reinitialize feather icons
      feather.replace();
    }
  }

  showNotification(message) {
    const toast = document.getElementById("notificationToast");
    const toastMessage = toast.querySelector(".toast-message");

    toastMessage.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
      toast.classList.remove("show");
    }, 3000);
  }
}

// Initialize shopping cart
const cart = new ShoppingCart();

// DOM Elements
const navbarNav = document.querySelector(".navbar-nav");
const searchForm = document.querySelector(".search-form");
const searchBox = document.querySelector("#search-box");
const shoppingCart = document.querySelector(".shopping-cart");
const hamburgerMenu = document.querySelector("#hamburger-menu");
const searchButton = document.querySelector("#search-button");
const shoppingCartButton = document.querySelector("#shopping-cart-button");
const themeToggle = document.querySelector("#theme-toggle");
const backToTop = document.querySelector("#backToTop");
const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");
const addToCartButtons = document.querySelectorAll(
  ".add-to-cart, .add-to-cart-btn, .btn-add-to-cart"
);
const itemDetailButtons = document.querySelectorAll(
  ".item-detail-button, .btn-quick-view"
);
const itemDetailModal = document.querySelector("#item-detail-modal");
const videoModal = document.querySelector("#video-modal");
const closeModalButtons = document.querySelectorAll(".close-icon");
const contactForm = document.querySelector("#contact-form");
const newsletterForm = document.querySelector(".newsletter-form");
const quantityInputs = document.querySelectorAll(".quantity-input");
const clearCartButton = document.querySelector(".btn-clear-cart");
const checkoutButton = document.querySelector(".btn-checkout");
const statNumbers = document.querySelectorAll(".stat-number");
const searchSuggestions = document.querySelectorAll(".suggestion-item");

// Sample products data
const products = [
  {
    id: 1,
    name: "Martabak Coklat Lava",
    price: 30,
    image: "img/products/1.jpg",
    category: "hot",
    description:
      "Martabak spesial dengan lelehan coklat premium berkualitas tinggi.",
    rating: 4,
    reviews: 128,
    features: [
      "Bahan premium import",
      "Dibuat fresh setiap hari",
      "Gratis ongkir area Bandung",
    ],
  },
  {
    id: 2,
    name: "Martabak Mix Deluxe",
    price: 40,
    image: "img/products/2.jpg",
    category: "new",
    description: "Perpaduan sempurna keju, coklat, dan kacang.",
    rating: 5,
    reviews: 95,
    features: ["Topping melimpah", "Ukuran jumbo", "Cocok untuk 4-5 orang"],
  },
  {
    id: 3,
    name: "Martabak Velvet Supreme",
    price: 35,
    image: "img/products/3.jpg",
    category: "sale",
    description: "Red velvet premium dengan cream cheese spesial.",
    rating: 3,
    reviews: 67,
    features: [
      "Red velvet authentic",
      "Cream cheese premium",
      "Potongan sempurna",
    ],
  },
];

// Toggle class active untuk hamburger menu
hamburgerMenu.onclick = (e) => {
  navbarNav.classList.toggle("active");
  e.preventDefault();
};

// Toggle class active untuk search form
searchButton.onclick = (e) => {
  searchForm.classList.toggle("active");
  if (searchForm.classList.contains("active")) {
    searchBox.focus();
  }
  e.preventDefault();
};

// Toggle class active untuk shopping cart
shoppingCartButton.onclick = (e) => {
  shoppingCart.classList.toggle("active");
  e.preventDefault();
};

// Theme toggle
themeToggle.onclick = (e) => {
  document.body.classList.toggle("light-mode");
  const icon = themeToggle.querySelector("i");
  if (document.body.classList.contains("light-mode")) {
    icon.setAttribute("data-feather", "sun");
    localStorage.setItem("theme", "light");
  } else {
    icon.setAttribute("data-feather", "moon");
    localStorage.setItem("theme", "dark");
  }
  feather.replace();
  e.preventDefault();
};

// Load saved theme
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "light") {
  document.body.classList.add("light-mode");
  const icon = themeToggle.querySelector("i");
  icon.setAttribute("data-feather", "sun");
  feather.replace();
}

// Close modals when clicking outside
document.addEventListener("click", function (e) {
  // Close navbar when clicking outside
  if (!hamburgerMenu.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove("active");
  }

  // Close search form when clicking outside
  if (!searchButton.contains(e.target) && !searchForm.contains(e.target)) {
    searchForm.classList.remove("active");
  }

  // Close shopping cart when clicking outside
  if (
    !shoppingCartButton.contains(e.target) &&
    !shoppingCart.contains(e.target)
  ) {
    shoppingCart.classList.remove("active");
  }

  // Close modal when clicking on overlay
  if (e.target.classList.contains("modal")) {
    e.target.style.display = "none";
  }
});

// Back to top button
window.addEventListener("scroll", () => {
  if (window.pageYOffset > 300) {
    backToTop.classList.add("show");
    navbar.classList.add("scrolled");
  } else {
    backToTop.classList.remove("show");
    navbar.classList.remove("scrolled");
  }
});

backToTop.onclick = () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};

// Menu filtering
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Remove active class from all buttons
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    // Add active class to clicked button
    button.classList.add("active");

    const filter = button.dataset.filter;

    menuCards.forEach((card) => {
      if (filter === "all" || card.dataset.category.includes(filter)) {
        card.style.display = "block";
        setTimeout(() => {
          card.style.opacity = "1";
          card.style.transform = "translateY(0)";
        }, 100);
      } else {
        card.style.opacity = "0";
        card.style.transform = "translateY(2rem)";
        setTimeout(() => {
          card.style.display = "none";
        }, 300);
      }
    });
  });
});

// Add to cart functionality
addToCartButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    const productId = parseInt(button.dataset.product || button.dataset.item);
    const product = products.find((p) => p.id === productId);

    if (product) {
      cart.addItem(product);

      // Animate cart button
      button.style.transform = "scale(1.2)";
      setTimeout(() => {
        button.style.transform = "scale(1)";
      }, 300);
    }

    e.preventDefault();
  });
});

// Item detail modal
itemDetailButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    const productId = parseInt(button.dataset.product || button.dataset.item);
    const product = products.find((p) => p.id === productId);

    if (product) {
      // Update modal content
      const modal = document.getElementById("item-detail-modal");
      modal.querySelector("img").src = product.image;
      modal.querySelector("h3").textContent = product.name;
      modal.querySelector(".modal-description").textContent =
        product.description;
      modal.querySelector(
        ".price-current"
      ).textContent = `IDR ${product.price}K`;
      modal.querySelector(
        ".rating-count"
      ).textContent = `(${product.reviews} reviews)`;

      // Update stars
      const stars = modal.querySelectorAll(".product-stars i");
      stars.forEach((star, index) => {
        if (index < Math.floor(product.rating)) {
          star.classList.add("star-full");
        } else {
          star.classList.remove("star-full");
        }
      });

      // Update features
      const featuresContainer = modal.querySelector(".modal-features");
      featuresContainer.innerHTML = product.features
        .map(
          (feature) => `
        <div class="feature">
          <i data-feather="check"></i>
          <span>${feature}</span>
        </div>
      `
        )
        .join("");

      // Update add to cart button
      const addToCartBtn = modal.querySelector(".add-to-cart-modal");
      addToCartBtn.dataset.product = product.id;

      // Show modal
      modal.style.display = "flex";
      document.body.style.overflow = "hidden";

      // Reinitialize feather icons
      feather.replace();
    }

    e.preventDefault();
  });
});

// Video modal
const videoButtons = document.querySelectorAll(".btn-secondary");
videoButtons.forEach((button) => {
  if (button.textContent.includes("Video")) {
    button.addEventListener("click", (e) => {
      videoModal.style.display = "flex";
      document.body.style.overflow = "hidden";
      e.preventDefault();
    });
  }
});

// Close modal buttons
closeModalButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    const modal = button.closest(".modal");
    modal.style.display = "none";
    document.body.style.overflow = "auto";
    e.preventDefault();
  });
});

// Quantity controls
document.addEventListener("click", (e) => {
  if (e.target.closest(".quantity-btn")) {
    const button = e.target.closest(".quantity-btn");
    const input = button.parentElement.querySelector(".quantity-input");
    let value = parseInt(input.value);

    if (button.classList.contains("minus")) {
      value = Math.max(1, value - 1);
    } else if (button.classList.contains("plus")) {
      value = Math.min(10, value + 1);
    }

    input.value = value;

    // Update cart if this is a cart item
    const cartItem = button.closest(".cart-item");
    if (cartItem) {
      const itemId = parseInt(cartItem.dataset.id);
      cart.updateQuantity(itemId, value);
    }
  }
});

// Remove item from cart
document.addEventListener("click", (e) => {
  if (e.target.closest(".remove-item")) {
    const cartItem = e.target.closest(".cart-item");
    const itemId = parseInt(cartItem.dataset.id);
    cart.removeItem(itemId);
  }
});

// Clear cart
if (clearCartButton) {
  clearCartButton.addEventListener("click", () => {
    if (confirm("Apakah Anda yakin ingin mengosongkan keranjang?")) {
      cart.clearCart();
    }
  });
}

// Checkout
if (checkoutButton) {
  checkoutButton.addEventListener("click", () => {
    if (cart.getTotalItems() === 0) {
      alert("Keranjang belanja masih kosong!");
    } else {
      alert(
        `Terima kasih! Total belanja Anda: IDR ${cart
          .getTotal()
          .toLocaleString()}K`
      );
      cart.clearCart();
      shoppingCart.classList.remove("active");
    }
  });
}

// Animate numbers
function animateNumbers() {
  statNumbers.forEach((stat) => {
    const target = parseInt(stat.dataset.count);
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      stat.textContent = Math.floor(current);
    }, 16);
  });
}

// Intersection Observer for number animation
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateNumbers();
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);

const heroSection = document.querySelector(".hero");
if (heroSection) {
  observer.observe(heroSection);
}

// Search suggestions
searchSuggestions.forEach((suggestion) => {
  suggestion.addEventListener("click", (e) => {
    searchBox.value = suggestion.dataset.search;
    searchForm.classList.remove("active");
    // Scroll to products section
    const productsSection = document.querySelector("#products");
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// Form submissions
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert(
      "Terima kasih! Pesan Anda telah dikirim. Kami akan menghubungi Anda dalam 1x24 jam."
    );
    contactForm.reset();
  });
}

if (newsletterForm) {
  newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = newsletterForm.querySelector('input[type="email"]').value;
    alert(
      `Terima kasih! Email ${email} telah berhasil didaftarkan untuk newsletter.`
    );
    newsletterForm.reset();
  });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");

    if (href === "#") return;

    e.preventDefault();
    const targetElement = document.querySelector(href);

    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: "smooth",
      });

      // Close mobile menu if open
      navbarNav.classList.remove("active");
    }
  });
});

// Initialize animations on scroll
const animatedElements = document.querySelectorAll(
  ".menu-card, .product-card, .testimonial-card, .info-card"
);

const scrollObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  },
  { threshold: 0.1 }
);

animatedElements.forEach((element) => {
  element.style.opacity = "0";
  element.style.transform = "translateY(2rem)";
  element.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  scrollObserver.observe(element);
});

// Keyboard shortcuts
document.addEventListener("keydown", (e) => {
  // Close modals with Escape key
  if (e.key === "Escape") {
    document.querySelectorAll(".modal").forEach((modal) => {
      modal.style.display = "none";
      document.body.style.overflow = "auto";
    });

    // Also close cart and search
    shoppingCart.classList.remove("active");
    searchForm.classList.remove("active");
    navbarNav.classList.remove("active");
  }

  // Focus search with Ctrl+K or Cmd+K
  if ((e.ctrlKey || e.metaKey) && e.key === "k") {
    e.preventDefault();
    searchForm.classList.add("active");
    searchBox.focus();
  }
});
