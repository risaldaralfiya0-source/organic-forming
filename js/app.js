/**
 * ============================================================================
 * SHARED SITE LOGIC (Language Toggle, WhatsApp Links, Products, Bulk Form)
 * ============================================================================
 */

(function () {
  const LANG_STORAGE_KEY = "organic_farm_lang";

  function getLang() {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    return saved === "hi" ? "hi" : "en";
  }

  function setLang(lang) {
    const next = lang === "hi" ? "hi" : "en";
    localStorage.setItem(LANG_STORAGE_KEY, next);
    applyPageState();
  }

  function getConfig() {
    return window.FARM_CONFIG || {};
  }

  function formatWithConfig(template, lang) {
    const cfg = getConfig();
    const farmName = (cfg.farmName && cfg.farmName[lang]) || "[FARM NAME]";
    const districtState =
      lang === "hi"
        ? (cfg.location && cfg.location.districtStateHi) || "[DISTRICT, STATE]"
        : (cfg.location && cfg.location.districtStateEn) || "[DISTRICT, STATE]";
    const city =
      lang === "hi"
        ? (cfg.location && cfg.location.cityHi) || "[CITY]"
        : (cfg.location && cfg.location.cityEn) || "[CITY]";
    const number = (cfg.contact && cfg.contact.phoneDisplay) || "[NUMBER]";

    return String(template || "")
      .replaceAll("{farmName}", farmName)
      .replaceAll("{districtState}", districtState)
      .replaceAll("{city}", city)
      .replaceAll("{number}", number);
  }

  function t(key, lang) {
    const activeLang = lang || getLang();
    const dict = (window.I18N && window.I18N[activeLang]) || {};
    const fallback = (window.I18N && window.I18N.en) || {};
    const raw = dict[key] !== undefined ? dict[key] : fallback[key] || key;
    return formatWithConfig(raw, activeLang);
  }

  function buildWhatsAppUrl(message) {
    const cfg = getConfig();
    const rawNum = (cfg.contact && cfg.contact.whatsappNumber) || "";
    let digits = String(rawNum).replace(/\D/g, "");
    if (digits.length === 10) {
      digits = "91" + digits;
    }
    const encoded = encodeURIComponent(message || "");
    if (digits.length >= 10) {
      return `https://wa.me/${digits}?text=${encoded}`;
    }
    return `https://wa.me/?text=${encoded}`;
  }

  function buildTelUrl() {
    const cfg = getConfig();
    const rawNum = (cfg.contact && cfg.contact.phoneDisplay) || "";
    const cleaned = String(rawNum).replace(/[^\d+]/g, "");
    return cleaned.length >= 6 ? `tel:${cleaned}` : "#contact-details";
  }

  function buildProductOrderMessage(product, lang) {
    const cfg = getConfig();
    const farmName = (cfg.farmName && cfg.farmName[lang]) || "[FARM NAME]";
    const name = product.name[lang] || product.name.en;
    const price = product.pricePerKg;

    if (lang === "hi") {
      if (product.availability === "out_of_stock") {
        return `नमस्ते ${farmName}, कृपया बताएं कि "${name}" की अगली ताज़ी फसल कब उपलब्ध होगी?`;
      }
      return `नमस्ते ${farmName}, मुझे यह जैविक उपज ऑर्डर करनी है:\n• उत्पाद: ${name}\n• भाव: ₹${price}/किलो\n• मात्रा: ___ किलो\n\nकृपया उपलब्धता और डिलीवरी की जानकारी दें।`;
    }

    if (product.availability === "out_of_stock") {
      return `Hello ${farmName}, could you please let me know when "${name}" will be available in the next harvest?`;
    }
    return `Hello ${farmName}, I would like to order:\n• Item: ${name}\n• Price: ₹${price}/kg\n• Quantity: ___ kg\n\nPlease confirm availability and delivery details.`;
  }

  function getStatusInfo(availability, lang) {
    if (availability === "available") {
      return { cls: "status-available", label: t("statusAvailable", lang) };
    }
    if (availability === "limited") {
      return { cls: "status-limited", label: t("statusLimited", lang) };
    }
    return { cls: "status-out_of_stock", label: t("statusOutOfStock", lang) };
  }

  function createProductCard(product, lang) {
    const otherLang = lang === "hi" ? "en" : "hi";
    const status = getStatusInfo(product.availability, lang);
    const waMessage = buildProductOrderMessage(product, lang);
    const waUrl = buildWhatsAppUrl(waMessage);
    const btnText =
      product.availability === "out_of_stock"
        ? t("askHarvestBtn", lang)
        : t("orderWhatsappBtn", lang);
    const btnClass =
      product.availability === "out_of_stock" ? "btn-outline" : "btn-whatsapp";

    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <div class="product-img-wrap">
        <img src="${escapeAttr(product.image)}" alt="${escapeAttr(product.name[lang])}" width="480" height="360" loading="lazy" />
        <span class="status-badge ${status.cls}">${escapeHtml(status.label)}</span>
      </div>
      <div class="product-body">
        <h3 class="product-title">${escapeHtml(product.name[lang])}</h3>
        <p class="product-subname">${escapeHtml(product.name[otherLang])}</p>
        <div class="product-meta">
          <span class="product-price">₹${escapeHtml(String(product.pricePerKg))} / ${escapeHtml(t("perKg", lang))}</span>
          <span class="product-season">${escapeHtml(t("seasonLabel", lang))} ${escapeHtml(product.season[lang])}</span>
        </div>
        <p class="product-note">${escapeHtml((product.note && product.note[lang]) || "")}</p>
        <a class="btn ${btnClass} btn-block" href="${escapeAttr(waUrl)}" target="_blank" rel="noopener noreferrer">
          ${escapeHtml(btnText)}
        </a>
      </div>
    `;
    return card;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/'/g, "&#39;");
  }

  // Translation application for all static DOM elements
  function applyTranslations(lang) {
    document.documentElement.lang = lang === "hi" ? "hi" : "en";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      el.textContent = t(key, lang);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      el.setAttribute("placeholder", t(key, lang));
    });

    // Update brand header & config tokens
    const cfg = getConfig();
    const farmName = (cfg.farmName && cfg.farmName[lang]) || "[FARM NAME]";
    const districtState =
      lang === "hi"
        ? (cfg.location && cfg.location.districtStateHi) || "[DISTRICT, STATE]"
        : (cfg.location && cfg.location.districtStateEn) || "[DISTRICT, STATE]";

    document.querySelectorAll("[data-config='farmName']").forEach((el) => {
      el.textContent = farmName;
    });
    document.querySelectorAll("[data-config='districtState']").forEach((el) => {
      el.textContent = districtState;
    });
    document.querySelectorAll("[data-config='phoneDisplay']").forEach((el) => {
      el.textContent = (cfg.contact && cfg.contact.phoneDisplay) || "[NUMBER]";
    });

    // Language toggle button
    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.textContent = t("langButton", lang);
      langBtn.setAttribute("aria-label", t("langButtonAria", lang));
    }

    // General WhatsApp links
    document.querySelectorAll("[data-wa-general]").forEach((link) => {
      const msg =
        lang === "hi"
          ? `नमस्ते ${farmName}, मुझे ताज़ी जैविक सब्ज़ियों के बारे में जानकारी और ऑर्डर करना है।`
          : `Hello ${farmName}, I would like to know today's available organic vegetables and place an order.`;
      link.setAttribute("href", buildWhatsAppUrl(msg));
    });

    // Tel links
    document.querySelectorAll("[data-tel-link]").forEach((link) => {
      link.setAttribute("href", buildTelUrl());
    });
  }

  // Page-specific renderers
  function renderFeaturedProducts(lang) {
    const container = document.getElementById("featured-products-grid");
    if (!container || !Array.isArray(window.PRODUCTS_DATA)) return;

    container.innerHTML = "";
    const featured = window.PRODUCTS_DATA.filter((p) => p.featured).slice(0, 4);
    featured.forEach((product) => {
      container.appendChild(createProductCard(product, lang));
    });
  }

  let currentProductFilter = "all";

  function renderAllProducts(lang) {
    const container = document.getElementById("all-products-grid");
    if (!container || !Array.isArray(window.PRODUCTS_DATA)) return;

    container.innerHTML = "";
    const items = window.PRODUCTS_DATA.filter((p) => {
      if (currentProductFilter === "available") return p.availability === "available";
      if (currentProductFilter === "limited") return p.availability === "limited";
      return true;
    });

    if (items.length === 0) {
      const empty = document.createElement("p");
      empty.className = "text-muted";
      empty.textContent = t("noProductsFound", lang);
      container.appendChild(empty);
      return;
    }

    items.forEach((product) => {
      container.appendChild(createProductCard(product, lang));
    });
  }

  function renderFarmPage(lang) {
    const storyContainer = document.getElementById("farm-story-body");
    const cfg = getConfig();
    if (storyContainer && cfg.farmStory) {
      const paras =
        lang === "hi"
          ? cfg.farmStory.storyParagraphsHi
          : cfg.farmStory.storyParagraphsEn;
      storyContainer.innerHTML = "";
      (paras || []).forEach((text) => {
        const p = document.createElement("p");
        p.textContent = formatWithConfig(text, lang);
        storyContainer.appendChild(p);
      });
    }

    // Strict honesty rule: show certification ONLY when explicitly provided and enabled
    const certSection = document.getElementById("certification-section");
    if (certSection) {
      const cert = cfg.certification || {};
      const title = lang === "hi" ? cert.titleHi : cert.titleEn;
      const body = lang === "hi" ? cert.bodyHi : cert.bodyEn;
      if (cert.show === true && (title || body)) {
        certSection.hidden = false;
        const titleEl = document.getElementById("cert-title");
        const bodyEl = document.getElementById("cert-body");
        const idEl = document.getElementById("cert-id");
        if (titleEl) titleEl.textContent = title || "";
        if (bodyEl) bodyEl.textContent = body || "";
        if (idEl) {
          idEl.textContent = cert.certificateId
            ? `${lang === "hi" ? "प्रमाणपत्र संख्या:" : "Certificate ID:"} ${cert.certificateId}`
            : "";
        }
      } else {
        certSection.hidden = true;
      }
    }
  }

  function renderContactPage(lang) {
    const cfg = getConfig();
    const areasList = document.getElementById("delivery-areas-list");
    if (areasList && cfg.delivery) {
      const areas = lang === "hi" ? cfg.delivery.areasHi : cfg.delivery.areasEn;
      areasList.innerHTML = "";
      (areas || []).forEach((area) => {
        const li = document.createElement("li");
        li.textContent = formatWithConfig(area, lang);
        areasList.appendChild(li);
      });

      const scheduleEl = document.getElementById("delivery-schedule-text");
      if (scheduleEl) {
        scheduleEl.textContent =
          lang === "hi" ? cfg.delivery.scheduleHi : cfg.delivery.scheduleEn;
      }
    }

    const mapContainer = document.getElementById("farm-map-box");
    if (mapContainer && cfg.contact) {
      const query = cfg.contact.mapQuery || "[DISTRICT, STATE]";
      const embedUrl = cfg.contact.mapEmbedUrl || "";
      const isPlaceholder = query.includes("[");

      const mapsLink = isPlaceholder
        ? "https://maps.google.com/?q=India"
        : `https://maps.google.com/?q=${encodeURIComponent(query)}`;

      if (embedUrl) {
        mapContainer.innerHTML = `
          <iframe src="${escapeAttr(embedUrl)}" title="${escapeAttr(t("mapTitle", lang))}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
        `;
      } else if (!isPlaceholder) {
        const autoEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
        mapContainer.innerHTML = `
          <iframe src="${escapeAttr(autoEmbed)}" title="${escapeAttr(t("mapTitle", lang))}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
          <div style="padding:12px;text-align:center;background:#fff;">
            <a class="btn btn-outline" href="${escapeAttr(mapsLink)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("openMapBtn", lang))}</a>
          </div>
        `;
      } else {
        mapContainer.innerHTML = `
          <div class="map-placeholder">
            <h3>${escapeHtml(t("mapPlaceholderTitle", lang))}</h3>
            <p class="text-muted">${escapeHtml(t("mapPlaceholderText", lang))}</p>
            <a class="btn btn-outline mt-12" href="${escapeAttr(mapsLink)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("openMapBtn", lang))}</a>
          </div>
        `;
      }
    }
  }

  function applyPageState() {
    const lang = getLang();
    applyTranslations(lang);
    renderFeaturedProducts(lang);
    renderAllProducts(lang);
    renderFarmPage(lang);
    renderContactPage(lang);
  }

  function setupInteractions() {
    // Language toggle
    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        setLang(getLang() === "hi" ? "en" : "hi");
      });
    }

    // Mobile nav toggle
    const menuBtn = document.getElementById("menu-toggle");
    const nav = document.getElementById("site-nav");
    if (menuBtn && nav) {
      menuBtn.addEventListener("click", () => {
        const expanded = menuBtn.getAttribute("aria-expanded") === "true";
        menuBtn.setAttribute("aria-expanded", String(!expanded));
        nav.classList.toggle("is-open", !expanded);
      });
    }

    // Product filter buttons
    const filterButtons = document.querySelectorAll("[data-filter]");
    if (filterButtons.length > 0) {
      filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
          currentProductFilter = btn.getAttribute("data-filter") || "all";
          filterButtons.forEach((b) => b.classList.remove("is-active"));
          btn.classList.add("is-active");
          renderAllProducts(getLang());
        });
      });
    }

    // Bulk order enquiry form
    const bulkForm = document.getElementById("bulk-order-form");
    if (bulkForm) {
      bulkForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const lang = getLang();
        const cfg = getConfig();
        const farmName = (cfg.farmName && cfg.farmName[lang]) || "[FARM NAME]";

        const buyerTypeEl = document.getElementById("bulk-buyer-type");
        const buyerType =
          buyerTypeEl.options[buyerTypeEl.selectedIndex].textContent;
        const orgName = document.getElementById("bulk-org-name").value.trim();
        const contactName = document.getElementById("bulk-contact-name").value.trim();
        const phone = document.getElementById("bulk-phone").value.trim();
        const items = document.getElementById("bulk-items").value.trim();
        const freqEl = document.getElementById("bulk-frequency");
        const frequency = freqEl.options[freqEl.selectedIndex].textContent;
        const area = document.getElementById("bulk-area").value.trim();
        const notes = document.getElementById("bulk-notes").value.trim();

        const msg =
          lang === "hi"
            ? [
                `नमस्ते ${farmName}, थोक ऑर्डर पूछताछ:`,
                `• प्रकार: ${buyerType}`,
                `• दुकान/सोसाइटी: ${orgName}`,
                `• संपर्क व्यक्ति: ${contactName}`,
                `• फ़ोन: ${phone}`,
                `• ज़रूरी सब्ज़ियाँ व मात्रा: ${items}`,
                `• डिलीवरी आवृत्ति: ${frequency}`,
                `• क्षेत्र: ${area}`,
                notes ? `• अन्य जानकारी: ${notes}` : "",
              ]
                .filter(Boolean)
                .join("\n")
            : [
                `Hello ${farmName}, Bulk Order Enquiry:`,
                `• Buyer Type: ${buyerType}`,
                `• Business / Society: ${orgName}`,
                `• Contact Name: ${contactName}`,
                `• Phone: ${phone}`,
                `• Items & Approx. Qty: ${items}`,
                `• Frequency: ${frequency}`,
                `• Delivery Area: ${area}`,
                notes ? `• Notes: ${notes}` : "",
              ]
                .filter(Boolean)
                .join("\n");

        const waUrl = buildWhatsAppUrl(msg);
        const resultBox = document.getElementById("bulk-result");
        const previewEl = document.getElementById("bulk-message-preview");
        const waBtn = document.getElementById("bulk-open-whatsapp");
        const copyBtn = document.getElementById("bulk-copy-btn");

        if (previewEl) previewEl.textContent = msg;
        if (waBtn) waBtn.setAttribute("href", waUrl);
        if (resultBox) {
          resultBox.hidden = false;
          resultBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }

        if (copyBtn) {
          copyBtn.onclick = async () => {
            try {
              await navigator.clipboard.writeText(msg);
              copyBtn.textContent = t("bulkCopied", getLang());
              setTimeout(() => {
                copyBtn.textContent = t("bulkCopyBtn", getLang());
              }, 2000);
            } catch (_) {
              // Clipboard unavailable in some contexts; preview text remains selectable
            }
          };
        }

        window.open(waUrl, "_blank", "noopener,noreferrer");
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    setupInteractions();
    applyPageState();
  });
})();
