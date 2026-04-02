document.addEventListener("DOMContentLoaded", () => {
  const cartBtn = document.getElementById("cartBtn");
  const cartPanel = document.getElementById("cartPanel");
  const cartCount = document.getElementById("cartCount");
  const cartItems = document.getElementById("cartItems");
  const clearCartBtn = document.getElementById("clearCart");
  const checkoutBtn = document.getElementById("checkoutBtn");

  let count = 0;
  let total = 0;

  function updateCounter() {
    cartCount.innerText = count;

    if (checkoutBtn) {
      checkoutBtn.innerText = `Pedir por WhatsApp (${count}) 🛒`;
    }
  }

  cartBtn.addEventListener("click", () => {
    cartPanel.classList.toggle("active");
  });

  const buyButtons = document.querySelectorAll(".buy");

  buyButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const product = btn.parentElement;

      const name = product.querySelector("h3")?.innerText || "Producto";

      // 🔥 SOLUCIÓN: si no hay precio, usa 0
      const priceElement = product.querySelector(".price");
      const price = priceElement ? parseInt(priceElement.innerText) : 0;

      count++;
      total += price;
      updateCounter();

      const li = document.createElement("li");
      li.innerText = `${name} - $${price}`;

      const removeBtn = document.createElement("span");
      removeBtn.innerText = "✖";
      removeBtn.classList.add("remove-item");

      removeBtn.addEventListener("click", () => {
        li.remove();
        count--;
        total -= price;
        updateCounter();
      });

      li.appendChild(removeBtn);
      cartItems.appendChild(li);

      // Animación (segura)
      const productImg = product.querySelector("img");
      if (productImg) {
        const flyingImg = productImg.cloneNode(true);
        const rect = productImg.getBoundingClientRect();

        flyingImg.style.position = "fixed";
        flyingImg.style.left = rect.left + "px";
        flyingImg.style.top = rect.top + "px";
        flyingImg.style.width = rect.width + "px";
        flyingImg.style.height = rect.height + "px";
        flyingImg.style.zIndex = 1000;
        flyingImg.style.pointerEvents = "none";
        document.body.appendChild(flyingImg);

        const cartRect = cartBtn.getBoundingClientRect();

        const startX = rect.left + rect.width / 2;
        const startY = rect.top + rect.height / 2;
        const endX = cartRect.left + cartRect.width / 2;
        const endY = cartRect.top + cartRect.height / 2;

        const controlX = (startX + endX) / 2;
        const controlY = startY - 150;

        let t = 0;

        function animate() {
          t += 0.02;
          if (t > 1) t = 1;

          const x =
            (1 - t) * (1 - t) * startX +
            2 * (1 - t) * t * controlX +
            t * t * endX;

          const y =
            (1 - t) * (1 - t) * startY +
            2 * (1 - t) * t * controlY +
            t * t * endY;

          flyingImg.style.left = x - rect.width / 2 + "px";
          flyingImg.style.top = y - rect.height / 2 + "px";
          flyingImg.style.transform = `scale(${1 - 0.7 * t})`;
          flyingImg.style.opacity = 1 - t;

          if (t < 1) {
            requestAnimationFrame(animate);
          } else {
            flyingImg.remove();
          }
        }

        requestAnimationFrame(animate);
      }
    });
  });

  clearCartBtn.addEventListener("click", () => {
    cartItems.innerHTML = "";
    count = 0;
    total = 0;
    updateCounter();
  });

  // WhatsApp
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      if (count === 0) {
        alert("Tu carrito está vacío 🛒");
        return;
      }

      const items = cartItems.querySelectorAll("li");

      let mensaje = "Hola! Quiero comprar:\n\n";

      items.forEach((item, index) => {
        const texto = item.firstChild.textContent;
        mensaje += `${index + 1}. ${texto}\n`;
      });

      mensaje += `\nTotal de productos: ${count}`;
      mensaje += `\n💰 Total: $${total}`;

      const telefono = "542984692257";
      const url = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;

      window.open(url, "_blank");
    });
  }
});