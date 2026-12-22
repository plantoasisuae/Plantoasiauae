(() => {
  "use strict";
  const WA_NUMBER = "971522434935";
  const imageSets = {
    date: ["date-palm-small-01.webp", "date-palm-small-05.webp", "date-palm-small-06.webp", "date-palm-medium-01.webp", "date-palm-medium-02.webp", "date-palm-medium-03.webp", "date-palm-large-01.webp", "date-palm-large-02.webp"],
    wash: ["washingtonian-palm-medium-01.webp", "washingtonian-palm-medium-02.webp", "washingtonian-palm-medium-03.webp", "washingtonian-palm-large-01.webp", "washingtonian-palm-large-02.webp", "washingtonian-palm-large-03.webp"],
    wax: ["wax-palm-small-01.webp", "wax-palm-medium-01.webp"],
    coconut: ["coconut-palm-small-01.webp", "coconut-palm-medium-01.webp", "coconut-palm-medium-02.webp"],
    olive: ["olive-tree-small-02.webp", "olive-tree-medium-02.webp", "olive-tree-medium-03.webp", "olive-tree-medium-04.webp", "olive-tree-large-01.webp", "olive-tree-large-02.webp", "olive-tree-main.webp"]
  };
  const asset = name => `assets/images/${name}`;
  const makeWhatsApp = message => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
  const openWhatsApp = message => window.open(makeWhatsApp(message), "_blank", "noopener,noreferrer");
  const productPrices = {
    "Date Palm": {"2": "AED 800", "4": "AED 1,600", "6": "AED 2,400"},
    "Washingtonian Palm": {meter: true, standard: "AED 800 / meter", bulk: "AED 700 / meter (10+ plants)"},
    "Wax Palm": {meter: true, standard: "AED 850 / meter"},
    "Coconut Palm": {meter: true, standard: "AED 999 / meter"},
    "Olive Tree": {meter: true, standard: "AED 649 / meter"}
  };
  const priceFor = (plant, size, quantity) => {
    const prices = productPrices[plant];
    if (!prices) return "Quotation required / not applicable";
    const qty = Math.max(1, Number(quantity) || 1);
    if (prices.meter) {
      const heightMatch = String(size).match(/[0-9]+(?:\.[0-9]+)?/);
      const height = heightMatch ? Number(heightMatch[0]) : 0;
      const rate = plant === "Washingtonian Palm" && qty >= 10 ? 700 : Number(prices.standard.match(/[0-9,]+/)[0].replace(/,/g, ""));
      if (!height) return `${plant === "Washingtonian Palm" && qty >= 10 ? "AED 700" : prices.standard} (per meter; total to be confirmed)`;
      const total = rate * height * qty;
      return `AED ${rate.toLocaleString("en-US")} per meter; estimated total AED ${total.toLocaleString("en-US")} (${height} m × ${qty} plant${qty === 1 ? "" : "s"})`;
    }
    const match = String(size).match(/[0-9]+(?:\.[0-9]+)?/);
    const key = match ? String(Number(match[0])) : "";
    const unit = prices[key];
    if (!unit) return "Please confirm size-based price";
    const amount = Number(unit.replace(/[^0-9]/g, ""));
    return `${unit} each; total AED ${(amount * qty).toLocaleString("en-US")} for ${qty} plant${qty === 1 ? "" : "s"}`;
  };
  const enquiryMessage = ({name, plant, price, size, quantity, location, note = ""}) => [
    "Hello PlantOasis, I would like to make an enquiry.",
    `Customer name: ${name || "Not provided"}`,
    `Selected plant / service: ${plant || "Not selected"}`,
    `Confirmed listed price: ${price || "To be confirmed"}`,
    `Selected size: ${size || "Not provided"}`,
    `Quantity: ${quantity || "Not provided"}`,
    `Customer location: ${location || "Not provided"}`,
    note ? `Additional message: ${note}` : "",
    "Delivery and plantation are included in listed plant prices."
  ].filter(Boolean).join("\n");

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  menuButton.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open"); menuButton.setAttribute("aria-expanded", "false");
  }));

  const form = document.querySelector("#enquiry-form");
  const formSelect = document.querySelector("#enquiry-type");
  const sizeInput = document.querySelector("#plant-size");
  const quantityInput = document.querySelector("#plant-quantity");
  document.querySelectorAll(".order-btn").forEach(button => {
    button.addEventListener("click", () => {
      formSelect.value = button.dataset.product;
      sizeInput.value = "";
      quantityInput.value = "1";
      sizeInput.placeholder = button.dataset.product === "Date Palm" ? "Choose 2, 4 or 6 meters" : "Enter required height in meters";
      document.querySelector("#contact").scrollIntoView({behavior:"smooth"});
      sizeInput.focus({preventScroll:true});
    });
  });
  document.querySelectorAll(".service-link").forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      formSelect.value = link.dataset.service;
      sizeInput.value = "Not applicable - service enquiry";
      quantityInput.value = "1";
      document.querySelector("#contact").scrollIntoView({behavior:"smooth"});
      document.querySelector("#customer-name").focus({preventScroll:true});
    });
  });
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const plant = String(data.get("interest") || "");
    const size = String(data.get("size") || "").trim();
    const quantity = String(data.get("quantity") || "").trim();
    const location = String(data.get("location") || "").trim();
    const note = String(data.get("message") || "").trim();
    const price = priceFor(plant, size, quantity);
    openWhatsApp(enquiryMessage({name, plant, price, size, quantity, location, note}));
  });

  // Product and project photo lightbox: all supplied category photos are browsable.
  const modal = document.querySelector("#gallery-modal");
  const modalImage = document.querySelector("#modal-image");
  const modalCaption = document.querySelector("#modal-caption");
  let currentImages = [], currentIndex = 0, currentTitle = "";
  function showImage(index) {
    if (!currentImages.length) return;
    currentIndex = (index + currentImages.length) % currentImages.length;
    const file = currentImages[currentIndex];
    modalImage.src = asset(file);
    modalImage.alt = `${currentTitle} photograph ${currentIndex + 1}`;
    modalCaption.textContent = `${currentTitle} · ${currentIndex + 1} of ${currentImages.length}`;
  }
  function openGallery(key) {
    currentImages = imageSets[key] || [];
    currentTitle = ({date:"Date Palm",wash:"Washingtonian Palm",wax:"Wax Palm",coconut:"Coconut Palm",olive:"Olive Tree"})[key] || "PlantOasis";
    if (!currentImages.length) return;
    showImage(0); modal.classList.add("open"); modal.setAttribute("aria-hidden","false");
    document.body.classList.add("no-scroll"); modal.querySelector(".modal-close").focus();
  }
  document.querySelectorAll("[data-gallery]").forEach(el => el.addEventListener("click", () => openGallery(el.dataset.gallery)));
  function closeGallery() {
    modal.classList.remove("open"); modal.setAttribute("aria-hidden","true");
    document.body.classList.remove("no-scroll"); modalImage.removeAttribute("src");
  }
  modal.querySelectorAll("[data-close]").forEach(el => el.addEventListener("click", closeGallery));
  modal.querySelector(".prev").addEventListener("click", () => showImage(currentIndex - 1));
  modal.querySelector(".next").addEventListener("click", () => showImage(currentIndex + 1));
  document.addEventListener("keydown", event => {
    if (!modal.classList.contains("open")) return;
    if (event.key === "Escape") closeGallery();
    if (event.key === "ArrowLeft") showImage(currentIndex - 1);
    if (event.key === "ArrowRight") showImage(currentIndex + 1);
  });
  document.querySelector("#year").textContent = new Date().getFullYear();
  document.querySelectorAll("img").forEach(img => img.addEventListener("error", () => {
    img.classList.add("image-missing"); img.alt = `${img.alt || "PlantOasis image"} (image unavailable)`;
  }));
})();
