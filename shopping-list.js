const products = [
      {
        id: 1,
        name: "Aurora Glass Headphones",
        desc: "Bezprzewodowe słuchawki z półprzezroczystą obudową i świetlną aurą reagującą na muzykę.",
        price: 799,
        tag: "Nowość",
        rating: 4.9,
        ratingCount: 312,
        badge: "Dostawa dzisiaj"
      },
      {
        id: 2,
        name: "Nebula Smart Watch",
        desc: "Szklany zegarek z efektem mgławicy, który płynnie animuje się przy każdym ruchu nadgarstka.",
        price: 1199,
        tag: "Bestseller",
        rating: 4.8,
        ratingCount: 842,
        badge: "Limitowana edycja"
      },
      {
        id: 3,
        name: "Prism Desk Lamp",
        desc: "Lampa biurkowa z pryzmatycznym szkłem, tworząca miękkie, kolorowe refleksy na ścianach.",
        price: 449,
        tag: "Studio",
        rating: 4.7,
        ratingCount: 198,
        badge: "Idealna do pracy"
      },
      {
        id: 4,
        name: "Halo Keyboard",
        desc: "Klawiatura z półprzezroczystymi keycapami i halo podświetleniem reagującym na nacisk.",
        price: 699,
        tag: "Creator",
        rating: 4.9,
        ratingCount: 521,
        badge: "Ultra responsywna"
      },
      {
        id: 5,
        name: "Crystal Touchpad",
        desc: "Szklany touchpad z haptyką i subtelnym, rozproszonym podświetleniem krawędzi.",
        price: 399,
        tag: "Minimal",
        rating: 4.6,
        ratingCount: 143,
        badge: "Ultra gładki"
      },
      {
        id: 6,
        name: "Spectrum Soundbar",
        desc: "Soundbar z gradientowym szkłem, który wizualizuje dźwięk w czasie rzeczywistym.",
        price: 1299,
        tag: "Cinema",
        rating: 4.8,
        ratingCount: 267,
        badge: "Kinowe wrażenia"
      }
    ];

    const productGrid = document.getElementById("product-grid");
    const cartTotalEl = document.getElementById("cart-total");
    const cartCountEl = document.getElementById("cart-count");
    const cartSummary = document.querySelector(".cart-summary");
    const cartCountPill = document.querySelector(".cart-count-pill");
    const sidebarChip = document.getElementById("sidebar-chip");
    const summaryItems = document.getElementById("summary-items");
    const summaryDiscount = document.getElementById("summary-discount");
    const summaryFee = document.getElementById("summary-fee");
    const summaryTotal = document.getElementById("summary-total");
    const checkoutBtn = document.getElementById("checkout-btn");
    const confettiLayer = document.getElementById("confetti-layer");
    const sparkLayer = document.getElementById("spark-layer");

    let cart = {
      items: [],
      total: 0
    };

    function formatPrice(value) {
      return value.toLocaleString("pl-PL", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      });
    }

    function renderProducts() {
      productGrid.innerHTML = "";
      products.forEach((product) => {
        const card = document.createElement("article");
        card.className = "product-card";
        card.dataset.productId = product.id;

        card.innerHTML = `
          <div class="product-card-inner">
            <div class="product-badge-row">
              <div class="product-badge">
                <span class="product-badge-dot"></span>
                ${product.badge}
              </div>
              <div class="product-tag">${product.tag}</div>
            </div>

            <div class="product-visual">
              <div class="product-blob">
                <div class="product-blob-orbit"></div>
                <div class="product-blob-core"></div>
              </div>
            </div>

            <div class="product-info">
              <div class="product-name-row">
                <div class="product-name">${product.name}</div>
                <div class="product-rating">
                  ★ ${product.rating.toFixed(1)}
                  <span>(${product.ratingCount})</span>
                </div>
              </div>
              <div class="product-desc">${product.desc}</div>
              <div class="product-meta-row">
                <div class="product-price-block">
                  <div class="product-price">
                    ${formatPrice(product.price)} zł
                    <span>/ szt.</span>
                  </div>
                  <div class="product-badge-small">
                    <span class="product-badge-small-dot"></span>
                    Glass ready
                  </div>
                </div>
                <div class="product-cta">
                  <button class="add-btn" type="button" data-product-id="${product.id}">
                    <span class="icon">＋</span>
                    <span>Dodaj</span>
                  </button>
                  <div class="add-hint">tap</div>
                </div>
              </div>
            </div>
          </div>
        `;

        productGrid.appendChild(card);
      });
    }

    function updateCartUI() {
      const count = cart.items.reduce((acc, item) => acc + item.qty, 0);
      const subtotal = cart.items.reduce((acc, item) => acc + item.qty * item.price, 0);

      const discount = subtotal > 0 ? Math.round(subtotal * 0.07) : 0;
      const fee = subtotal > 0 ? 19 : 0;
      const total = subtotal - discount + fee;

      cart.total = total;

      cartTotalEl.textContent = formatPrice(total);
      cartCountEl.textContent = count;
      sidebarChip.textContent = `${count} pozycji`;
      summaryItems.textContent = `${formatPrice(subtotal)} zł`;
      summaryDiscount.textContent = `${formatPrice(discount)} zł`;
      summaryFee.textContent = `${formatPrice(fee)} zł`;
      summaryTotal.textContent = `${formatPrice(total)} zł`;

      if (count === 0) {
        cartCountPill.classList.add("empty");
        checkoutBtn.classList.add("disabled");
      } else {
        cartCountPill.classList.remove("empty");
        checkoutBtn.classList.remove("disabled");
      }
    }

    function addToCart(productId) {
      const product = products.find((p) => p.id === productId);
      if (!product) return;

      const existing = cart.items.find((item) => item.id === productId);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.items.push({
          id: product.id,
          name: product.name,
          price: product.price,
          qty: 1
        });
      }

      updateCartUI();
    }

    function createConfettiBurst(x, y) {
      const colors = [
        "#38bdf8",
        "#a855f7",
        "#f97316",
        "#22c55e",
        "#e5e7eb",
        "#facc15"
      ];

      const pieces = 40 + Math.floor(Math.random() * 20);

      for (let i = 0; i < pieces; i++) {
        const piece = document.createElement("div");
        piece.className = "confetti-piece";

        const angle = Math.random() * Math.PI * 2;
        const distance = 80 + Math.random() * 80;
        const xEnd = Math.cos(angle) * distance;
        const yEnd = Math.sin(angle) * distance + 80;

        const duration = 700 + Math.random() * 500;

        piece.style.left = `${x}px`;
        piece.style.top = `${y}px`;
        piece.style.background = colors[Math.floor(Math.random() * colors.length)];
        piece.style.setProperty("--x-start", "0px");
        piece.style.setProperty("--y-start", "0px");
        piece.style.setProperty("--x-end", `${xEnd}px`);
        piece.style.setProperty("--y-end", `${yEnd}px`);
        piece.style.setProperty("--rz", `${Math.random() * 720 - 360}deg`);
        piece.style.setProperty("--ry", `${Math.random() * 720 - 360}deg`);
        piece.style.animation = `confetti-fall ${duration}ms cubic-bezier(0.16, 1, 0.3, 1) forwards`;

        confettiLayer.appendChild(piece);

        setTimeout(() => {
          piece.remove();
        }, duration + 50);
      }
    }

    function createSpark(x, y) {
      const spark = document.createElement("div");
      spark.className = "spark";
      spark.style.left = `${x - 60}px`;
      spark.style.top = `${y - 60}px`;
      spark.style.animation = `spark-burst 520ms cubic-bezier(0.16, 1, 0.3, 1) forwards`;

      sparkLayer.appendChild(spark);

      setTimeout(() => {
        spark.remove();
      }, 520 + 50);
    }

    function bumpCart() {
      cartSummary.classList.remove("cart-bump");
      void cartSummary.offsetWidth;
      cartSummary.classList.add("cart-bump");
      setTimeout(() => {
        cartSummary.classList.remove("cart-bump");
      }, 420);
    }

    function pulseButton(btn) {
      btn.classList.remove("added-pulse");
      void btn.offsetWidth;
      btn.classList.add("added-pulse");
      setTimeout(() => {
        btn.classList.remove("added-pulse");
      }, 520);
    }

    function markButtonAdded(btn) {
      btn.classList.add("added");
      const icon = btn.querySelector(".icon");
      const label = btn.querySelector("span:nth-child(2)");
      if (icon && label) {
        icon.textContent = "✓";
        label.textContent = "Dodano";
      }
    }

    function handleAddClick(event) {
      const btn = event.target.closest(".add-btn");
      if (!btn) return;

      const productId = Number(btn.dataset.productId);
      if (!productId) return;

      addToCart(productId);
      markButtonAdded(btn);
      pulseButton(btn);
      bumpCart();

      const rect = btn.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;

      createConfettiBurst(x, y);
      createSpark(x, y);
    }

    function init() {
      renderProducts();
      updateCartUI();

      productGrid.addEventListener("click", handleAddClick);

      cartSummary.addEventListener("click", () => {
        bumpCart();
        const rect = cartSummary.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        createConfettiBurst(x, y);
        createSpark(x, y);
      });

      checkoutBtn.addEventListener("click", () => {
        if (checkoutBtn.classList.contains("disabled")) return;
        const rect = checkoutBtn.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        createConfettiBurst(x, y);
        createSpark(x, y);
      });
    }

    init();