import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.158.0/build/three.module.js';
import { GLTFLoader } from 'https://cdn.jsdelivr.net/npm/three@0.158.0/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'https://cdn.jsdelivr.net/npm/three@0.158.0/examples/jsm/controls/OrbitControls.js';
import { initThreeScene } from './three-scene.js';

/* LOEHOER CORP - INTERACTIVITY & SIMULATION ENGINE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================
  // 1. MOCK DATA BASE (PRD Section 4 & 11)
  // ==========================================
  const catalogDatabase = [
    // 🛍️ Produk Fisik (Commission 7%)
    {
      id: 'p1',
      category: 'produk',
      name: 'Jaket Denim Premium - Loehoer Apparels',
      description: 'Jaket denim tebal berkelas dengan potongan modis. Tahan lama, nyaman dipakai untuk santai maupun bepergian.',
      price: 350000,
      priceFormatted: 'Rp 350.000',
      icon: 'fa-solid fa-shirt',
      rating: 4.8,
      commissionRate: 0.07, // 7% commission (BR-01)
      extra: 'Varian: M, L, XL | Stok: 42'
    },
    {
      id: 'p2',
      category: 'produk',
      name: 'Wireless Mechanical Keyboard',
      description: 'Keyboard mechanical layout 75% dengan gateron yellow switch, bluetooth 5.0, baterai 4000mAh, hotswappable.',
      price: 890000,
      priceFormatted: 'Rp 890.000',
      icon: 'fa-solid fa-keyboard',
      rating: 4.9,
      commissionRate: 0.05, // 5% commission (BR-01)
      extra: 'Varian: Grey, White | Stok: 12'
    },
    
    // 🔧 Jasa Profesional (Commission 12%)
    {
      id: 'j1',
      category: 'jasa',
      name: 'Desain Logo & Corporate Branding',
      description: 'Paket branding profesional lengkap dengan panduan warna, tipografi, dan aset digital resolusi tinggi.',
      price: 750000,
      priceFormatted: 'Rp 750.000',
      icon: 'fa-solid fa-pen-nib',
      rating: 4.7,
      commissionRate: 0.12, // 12% commission (BR-01)
      extra: 'Waktu Booking: Min. 3 hari sebelumnya'
    },
    {
      id: 'j2',
      category: 'jasa',
      name: 'Jasa Web Development (Next.js)',
      description: 'Pengembangan website responsif berkinerja tinggi, SEO friendly, integrasi API, dan panel admin.',
      price: 3200000,
      priceFormatted: 'Rp 3.200.000',
      icon: 'fa-solid fa-code',
      rating: 4.9,
      commissionRate: 0.10, // 10% commission (BR-01)
      extra: 'Waktu Booking: Slot tersedia minggu depan'
    },
    
    // 💻 Layanan Digital (Commission 15%)
    {
      id: 'd1',
      category: 'digital',
      name: 'Hosting SaaS Starter Plan - 1 Tahun',
      description: 'Server cloud super cepat dengan storage NVMe 20GB, bandwidth unlimited, free SSL, auto backup, uptime 99.9%.',
      price: 450000,
      priceFormatted: 'Rp 450.000',
      icon: 'fa-solid fa-server',
      rating: 4.6,
      commissionRate: 0.15, // 15% commission (BR-01)
      extra: 'Lisensi: Personal | Ukuran: SaaS/Cloud'
    },
    {
      id: 'd2',
      category: 'digital',
      name: 'Lightroom Preset Bundle & Asset Grafis',
      description: '50+ Preset foto profesional kualitas premium, template PPT presentasi modern, dan ikon vektor kreatif.',
      price: 150000,
      priceFormatted: 'Rp 150.000',
      icon: 'fa-solid fa-image',
      rating: 4.8,
      commissionRate: 0.18, // 18% commission (BR-01)
      extra: 'Lisensi: Komersial | Ukuran: 185 MB (ZIP)'
    }
  ];

  // State Management
  let cart = [];
  const shippingCostMock = 25000;
  const serviceFeeMock = 10000;

  // ==========================================
  // 2. RENDER CATALOGS TO INTERFACE
  // ==========================================
  function renderCatalogs() {
    const productsGrid = document.getElementById('products-catalog');
    const servicesGrid = document.getElementById('services-catalog');
    const digitalGrid = document.getElementById('digital-catalog');

    if (!productsGrid || !servicesGrid || !digitalGrid) return;

    productsGrid.innerHTML = '';
    servicesGrid.innerHTML = '';
    digitalGrid.innerHTML = '';

    catalogDatabase.forEach(item => {
      const card = document.createElement('div');
      card.className = 'catalog-card';
      
      const isProduct = item.category === 'produk';
      const isJasa = item.category === 'jasa';
      const isDigital = item.category === 'digital';
      
      let badgeClass = '';
      let tagLabel = '';
      let optionHTML = '';
      let btnLabel = 'Beli Sekarang';
      
      if (isProduct) {
        badgeClass = 'bg-prod';
        tagLabel = '🛍️ PRODUK FISIK';
        optionHTML = `
          <div class="form-group" style="margin-top: 10px; margin-bottom: 0;">
            <select class="card-select-mock" style="padding: 6px; font-size: 0.75rem; border-radius: 6px;">
              <option>Pilih Varian (Default)</option>
              <option>Ukuran M</option>
              <option>Ukuran L</option>
            </select>
          </div>
        `;
        btnLabel = 'Tambah';
      } else if (isJasa) {
        badgeClass = 'bg-jasa';
        tagLabel = '🔧 JASA PROFESIONAL';
        optionHTML = `
          <div class="form-group" style="margin-top: 10px; margin-bottom: 0;">
            <input type="date" class="card-select-mock" style="padding: 6px; font-size: 0.75rem; border-radius: 6px; width: 100%; color: var(--text-secondary); background: rgba(0,0,0,0.15);" value="2026-05-28">
          </div>
        `;
        btnLabel = 'Booking';
      } else if (isDigital) {
        badgeClass = 'bg-digital';
        tagLabel = '💻 LAYANAN DIGITAL';
        optionHTML = `
          <div class="form-group" style="margin-top: 10px; margin-bottom: 0;">
            <select class="card-select-mock" style="padding: 6px; font-size: 0.75rem; border-radius: 6px;">
              <option>Lisensi Personal (Normal)</option>
              <option>Lisensi Komersial (+Rp 100K)</option>
            </select>
          </div>
        `;
        btnLabel = 'Unduh';
      }

      card.innerHTML = `
        <div class="card-img-placeholder ${item.category === 'produk' ? 'bg-prod-soft' : item.category === 'jasa' ? 'bg-jasa-soft' : 'bg-digital-soft'}">
          <span class="tag-badge ${badgeClass}">${tagLabel}</span>
          <i class="${item.icon}"></i>
        </div>
        <div class="catalog-card-body">
          <h4>${item.name}</h4>
          <p class="catalog-card-desc">${item.description}</p>
          <span style="font-size: 0.75rem; color: var(--text-muted); display: block; margin-bottom: 12px;">
            <i class="fa-solid fa-circle-info"></i> ${item.extra}
          </span>
          <div class="catalog-card-meta">
            <span class="card-price">${item.priceFormatted}</span>
            <button class="btn btn-card-action add-to-cart-trigger" data-id="${item.id}">
              <i class="fa-solid fa-plus"></i> ${btnLabel}
            </button>
          </div>
          ${optionHTML}
        </div>
      `;
      
      if (isProduct) productsGrid.appendChild(card);
      if (isJasa) servicesGrid.appendChild(card);
      if (isDigital) digitalGrid.appendChild(card);
    });

    // Add listeners to newly generated buttons
    document.querySelectorAll('.add-to-cart-trigger').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = btn.getAttribute('data-id');
        toggleCartItem(id);
      });
    });
  }

  // ==========================================
  // 3. TAB CONTROLS (🛍️ / 🔧 / 💻)
  // ==========================================
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');

  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Deactivate active buttons and panes
      tabButtons.forEach(btn => btn.classList.remove('active'));
      tabPanes.forEach(pane => pane.classList.remove('active'));

      // Activate clicked tab
      button.classList.add('active');
      const tabId = button.getAttribute('data-tab');
      document.getElementById(tabId).classList.add('active');
    });
  });

  // ==========================================
  // 4. INTERACTIVE GLOBAL SEARCH (Hero)
  // ==========================================
  const searchInput = document.getElementById('global-search-input');
  const searchResultsDropdown = document.getElementById('search-results');
  const queryDisplay = document.getElementById('search-query-display');
  
  const colProducts = document.querySelector('#res-products .result-items');
  const colServices = document.querySelector('#res-services .result-items');
  const colDigital = document.querySelector('#res-digital .result-items');

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase().trim();
      
      if (query.length === 0) {
        searchResultsDropdown.classList.remove('visible');
        return;
      }

      // Show dropdown
      searchResultsDropdown.classList.add('visible');
      if (queryDisplay) queryDisplay.textContent = e.target.value;

      // Filter database
      const filtered = catalogDatabase.filter(item => 
        item.name.toLowerCase().includes(query) || 
        item.description.toLowerCase().includes(query)
      );

      // Reset result views
      colProducts.innerHTML = '';
      colServices.innerHTML = '';
      colDigital.innerHTML = '';

      let prodCount = 0;
      let jasaCount = 0;
      let digCount = 0;

      filtered.forEach(item => {
        const div = document.createElement('div');
        div.className = 'result-item';
        div.innerHTML = `
          <span class="result-item-name">${item.name}</span>
          <span class="result-item-sub">${item.priceFormatted}</span>
        `;
        div.addEventListener('click', () => {
          toggleCartItem(item.id);
          searchResultsDropdown.classList.remove('visible');
          searchInput.value = '';
          // Smooth scroll to simulator
          document.getElementById('simulator').scrollIntoView({ behavior: 'smooth' });
        });

        if (item.category === 'produk') {
          colProducts.appendChild(div);
          prodCount++;
        } else if (item.category === 'jasa') {
          colServices.appendChild(div);
          jasaCount++;
        } else if (item.category === 'digital') {
          colDigital.appendChild(div);
          digCount++;
        }
      });

      // Show empty state if no column items
      if (prodCount === 0) {
        colProducts.innerHTML = '<span style="font-size: 0.75rem; color: var(--text-muted);">Tidak ada hasil</span>';
      }
      if (jasaCount === 0) {
        colServices.innerHTML = '<span style="font-size: 0.75rem; color: var(--text-muted);">Tidak ada hasil</span>';
      }
      if (digCount === 0) {
        colDigital.innerHTML = '<span style="font-size: 0.75rem; color: var(--text-muted);">Tidak ada hasil</span>';
      }
    });

    // Close dropdown on click outside
    document.addEventListener('click', (e) => {
      if (!searchInput.contains(e.target) && !searchResultsDropdown.contains(e.target)) {
        searchResultsDropdown.classList.remove('visible');
      }
    });
  }

  // ==========================================
  // 5. UNIFIED CHECKOUT CART SIMULATOR
  // ==========================================
  const emptyCartMsg = document.getElementById('empty-cart-msg');
  const cartDetails = document.getElementById('cart-details');
  const cartTableBody = document.getElementById('cart-table-body');
  
  const subtotalVal = document.getElementById('subtotal-val');
  const feesVal = document.getElementById('fees-val');
  const totalVal = document.getElementById('total-val');
  const cartBadge = document.getElementById('cart-count');
  
  const splitVisualsContainer = document.getElementById('split-visuals-container');

  // Toggle cart item
  function toggleCartItem(id) {
    const databaseItem = catalogDatabase.find(item => item.id === id);
    if (!databaseItem) return;

    const cartIndex = cart.findIndex(item => item.id === id);
    
    if (cartIndex > -1) {
      // Remove from cart
      cart.splice(cartIndex, 1);
    } else {
      // Add to cart
      cart.push(databaseItem);
    }

    updateCartUI();
  }

  // Update simulator UI
  function updateCartUI() {
    // 1. Sync button states in left selector list
    document.querySelectorAll('.sim-item-row').forEach(row => {
      const id = row.getAttribute('data-id');
      const isItemInCart = cart.some(item => item.id === id);
      
      const btn = row.querySelector('.btn-toggle-cart');
      
      if (isItemInCart) {
        row.classList.add('active');
        btn.innerHTML = '<i class="fa-solid fa-check"></i> <span>Ditambah</span>';
      } else {
        row.classList.remove('active');
        btn.innerHTML = '<i class="fa-solid fa-plus"></i> <span>Tambah</span>';
      }
    });

    // 2. Sync global badge
    if (cartBadge) cartBadge.textContent = cart.length;

    // 3. Render Cart Summary Panel
    if (cart.length === 0) {
      if (emptyCartMsg) emptyCartMsg.classList.remove('hidden');
      if (cartDetails) cartDetails.classList.add('hidden');
      return;
    }

    if (emptyCartMsg) emptyCartMsg.classList.add('hidden');
    if (cartDetails) cartDetails.classList.remove('hidden');

    if (cartTableBody) {
      cartTableBody.innerHTML = '';
      cart.forEach(item => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td><strong>${item.name.split(' - ')[0]}</strong></td>
          <td><span class="sim-category-tag ${item.category === 'produk' ? 'prod-tag' : item.category === 'jasa' ? 'jasa-tag' : 'dig-tag'}">${item.category.toUpperCase()}</span></td>
          <td class="text-right">${item.priceFormatted}</td>
        `;
        cartTableBody.appendChild(tr);
      });
    }

    // 4. Calculate Subtotals, Fees, and Totals
    let subtotal = 0;
    let shippingFee = 0;
    let serviceFee = 0;

    cart.forEach(item => {
      subtotal += item.price;
      if (item.category === 'produk') {
        shippingFee = shippingCostMock; // add shipping once if products in cart
      }
      serviceFee = serviceFeeMock; // platform service fee
    });

    const totalFees = shippingFee + serviceFee;
    const finalTotal = subtotal + totalFees;

    if (subtotalVal) subtotalVal.textContent = formatRupiah(subtotal);
    if (feesVal) feesVal.textContent = formatRupiah(totalFees);
    if (totalVal) totalVal.textContent = formatRupiah(finalTotal);

    // 5. Render Provider Splits Visualizer (BR-01 & BR-02 logic)
    if (splitVisualsContainer) {
      splitVisualsContainer.innerHTML = '';
      
      cart.forEach(item => {
        const commPercent = item.commissionRate * 100;
        const platformComm = item.price * item.commissionRate;
        const providerShare = item.price - platformComm;
        
        const splitRow = document.createElement('div');
        splitRow.className = 'split-bar-row';
        splitRow.innerHTML = `
          <div class="split-bar-labels">
            <span>${item.name.substring(0, 22)}...</span>
            <span>
              Mitra: <strong style="color: var(--accent-green)">${formatRupiah(providerShare)}</strong> 
              <span class="split-percent">(${100 - commPercent}%)</span>
            </span>
          </div>
          <div class="split-track">
            <div class="split-fill-provider ${item.category === 'produk' ? 'bg-prod' : item.category === 'jasa' ? 'bg-jasa' : 'bg-digital'}" style="width: ${100 - commPercent}%;"></div>
            <div class="split-fill-platform" style="width: ${commPercent}%;" title="Komisi Loehoer Corp (${commPercent}%): ${formatRupiah(platformComm)}"></div>
          </div>
        `;
        splitVisualsContainer.appendChild(splitRow);
      });
    }
  }

  function formatRupiah(num) {
    return 'Rp ' + num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  // Setup selector trigger buttons directly in simulator
  document.querySelectorAll('.btn-toggle-cart').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      toggleCartItem(id);
    });
  });

  // ==========================================
  // 6. PAYMENT DIALOG & BILLING SIMULATOR
  // ==========================================
  const paymentModal = document.getElementById('payment-modal');
  const invoiceModal = document.getElementById('invoice-modal');
  const payModalTotal = document.getElementById('pay-modal-total');
  
  const btnPaySimulator = document.getElementById('btn-pay-simulator');
  const btnConfirmPayment = document.getElementById('btn-confirm-payment');
  const btnFinishInvoice = document.getElementById('btn-finish-invoice');

  const closePaymentBtn = document.getElementById('close-payment');
  const closeInvoiceBtn = document.getElementById('close-invoice');

  // Open Payment Modal
  if (btnPaySimulator) {
    btnPaySimulator.addEventListener('click', () => {
      if (cart.length === 0) return;
      
      let subtotal = 0;
      let shippingFee = 0;
      let serviceFee = 0;

      cart.forEach(item => {
        subtotal += item.price;
        if (item.category === 'produk') shippingFee = shippingCostMock;
        serviceFee = serviceFeeMock;
      });

      const finalTotal = subtotal + shippingFee + serviceFee;
      if (payModalTotal) payModalTotal.textContent = formatRupiah(finalTotal);

      paymentModal.classList.remove('hidden');
    });
  }

  // Handle payment method toggles
  const payRadioButtons = document.querySelectorAll('input[name="pay-method"]');
  const qrisView = document.getElementById('qris-view');
  const otherPayView = document.getElementById('other-pay-view');

  payRadioButtons.forEach(radio => {
    radio.addEventListener('change', (e) => {
      // Toggle active border class
      document.querySelectorAll('.pay-method-option').forEach(opt => opt.classList.remove('active'));
      e.target.closest('.pay-method-option').classList.add('active');

      if (e.target.value === 'qris') {
        qrisView.classList.remove('hidden');
        otherPayView.classList.add('hidden');
      } else {
        qrisView.classList.add('hidden');
        otherPayView.classList.remove('hidden');
        
        // Random VA code
        const randomVa = '8809 ' + Math.floor(1000 + Math.random() * 9000) + ' ' + Math.floor(1000 + Math.random() * 9000) + ' ' + Math.floor(1000 + Math.random() * 9000);
        document.getElementById('va-number').textContent = randomVa;
      }
    });
  });

  // Confirm Payment (BR-02 - Payout logs / Invoice generator)
  if (btnConfirmPayment) {
    btnConfirmPayment.addEventListener('click', () => {
      paymentModal.classList.add('hidden');
      
      // Render Invoice Details
      const invoiceDate = document.getElementById('invoice-date');
      const invoiceItemsBody = document.getElementById('invoice-items-body');
      
      const invoiceSubtotal = document.getElementById('invoice-subtotal');
      const invoiceFees = document.getElementById('invoice-fees');
      const invoiceTotal = document.getElementById('invoice-total');

      const today = new Date();
      if (invoiceDate) {
        invoiceDate.textContent = today.toLocaleDateString('id-ID', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        }) + ' WIB';
      }

      if (invoiceItemsBody) {
        invoiceItemsBody.innerHTML = '';
        cart.forEach(item => {
          const tr = document.createElement('tr');
          tr.innerHTML = `
            <td><strong>${item.name}</strong></td>
            <td>${item.category.toUpperCase()}</td>
            <td class="text-right">${item.priceFormatted}</td>
          `;
          invoiceItemsBody.appendChild(tr);
        });
      }

      let subtotal = 0;
      let shippingFee = 0;
      let serviceFee = 0;

      cart.forEach(item => {
        subtotal += item.price;
        if (item.category === 'produk') shippingFee = shippingCostMock;
        serviceFee = serviceFeeMock;
      });

      const totalFees = shippingFee + serviceFee;
      const finalTotal = subtotal + totalFees;

      if (invoiceSubtotal) invoiceSubtotal.textContent = formatRupiah(subtotal);
      if (invoiceFees) invoiceFees.textContent = formatRupiah(totalFees);
      if (invoiceTotal) invoiceTotal.textContent = formatRupiah(finalTotal);

      // Open success invoice modal
      invoiceModal.classList.remove('hidden');
    });
  }

  // Finish invoice & reset
  if (btnFinishInvoice) {
    btnFinishInvoice.addEventListener('click', () => {
      invoiceModal.classList.add('hidden');
      resetCart();
    });
  }

  function resetCart() {
    cart = [];
    updateCartUI();
  }

  // Modal Closures
  if (closePaymentBtn) {
    closePaymentBtn.addEventListener('click', () => {
      paymentModal.classList.add('hidden');
    });
  }
  if (closeInvoiceBtn) {
    closeInvoiceBtn.addEventListener('click', () => {
      invoiceModal.classList.add('hidden');
      resetCart();
    });
  }

  // ==========================================
  // 7. GLOSARIUM MODAL POPUPS
  // ==========================================
  const glossaryModal = document.getElementById('glossary-modal');
  const glossaryBtn = document.getElementById('glossary-btn');
  const triggerGlossaryFooter = document.getElementById('trigger-glossary-footer');
  const closeGlossaryBtn = document.getElementById('close-glossary');

  function openGlossary() {
    glossaryModal.classList.remove('hidden');
  }

  function closeGlossary() {
    glossaryModal.classList.add('hidden');
  }

  if (glossaryBtn) glossaryBtn.addEventListener('click', openGlossary);
  if (triggerGlossaryFooter) triggerGlossaryFooter.addEventListener('click', (e) => {
    e.preventDefault();
    openGlossary();
  });
  if (closeGlossaryBtn) closeGlossaryBtn.addEventListener('click', closeGlossary);

  // Close modals on clicking backdrop
  window.addEventListener('click', (e) => {
    if (e.target === glossaryModal) closeGlossary();
    if (e.target === paymentModal) paymentModal.classList.add('hidden');
    if (e.target === invoiceModal) {
      invoiceModal.classList.add('hidden');
      resetCart();
    }
  });

  // ==========================================
  // 8. MITRA REGISTRATION SIMULATOR
  // ==========================================
  const mitraForm = document.getElementById('mitra-sim-form');
  const ktpUploadZone = document.getElementById('ktp-upload-zone');
  const ktpFileInput = document.getElementById('ktp-file-input');
  const ktpUploadSuccess = document.getElementById('ktp-upload-success');
  const ktpFilename = document.getElementById('ktp-filename');
  const btnRegisterMitra = document.getElementById('btn-register-mitra');

  if (ktpUploadZone && ktpFileInput) {
    // Click area triggers input file
    ktpUploadZone.addEventListener('click', () => {
      ktpFileInput.click();
    });

    ktpFileInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files.length > 0) {
        const file = e.target.files[0];
        ktpFilename.textContent = `${file.name} (${(file.size / 1024).toFixed(1)} KB) terunggah`;
        ktpUploadZone.classList.add('hidden');
        ktpUploadSuccess.classList.remove('hidden');
      }
    });

    // Drag-and-drop simulation
    ktpUploadZone.addEventListener('dragover', (e) => {
      e.preventDefault();
      ktpUploadZone.style.borderColor = 'var(--accent-purple)';
      ktpUploadZone.style.background = 'rgba(139, 92, 246, 0.05)';
    });

    ktpUploadZone.addEventListener('dragleave', () => {
      ktpUploadZone.style.borderColor = 'var(--border-glass)';
      ktpUploadZone.style.background = 'rgba(0,0,0,0.15)';
    });

    ktpUploadZone.addEventListener('drop', (e) => {
      e.preventDefault();
      ktpUploadZone.style.borderColor = 'var(--border-glass)';
      ktpUploadZone.style.background = 'rgba(0,0,0,0.15)';
      
      if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        const file = e.dataTransfer.files[0];
        ktpFilename.textContent = `${file.name} terunggah via drag-drop`;
        ktpUploadZone.classList.add('hidden');
        ktpUploadSuccess.classList.remove('hidden');
      }
    });
  }

  if (btnRegisterMitra) {
    btnRegisterMitra.addEventListener('click', () => {
      const bizName = document.getElementById('mitra-name').value;
      const bizType = document.getElementById('mitra-type').value;

      if (!bizName || !bizType) {
        alert('Silakan lengkapi nama bisnis dan pilih jenis lini kemitraan!');
        return;
      }

      // Successful registration notification popup
      alert(`Selamat! Pengajuan bisnis "${bizName}" berhasil terdaftar di sistem. \n\nSesuai Aturan Bisnis (BR-06): Dokumen Anda akan diverifikasi manual oleh tim admin Loehoer Corp dalam waktu maksimal 2x24 jam.`);
      
      // Reset form
      document.getElementById('mitra-name').value = '';
      document.getElementById('mitra-type').value = '';
      if (ktpUploadZone) ktpUploadZone.classList.remove('hidden');
      if (ktpUploadSuccess) ktpUploadSuccess.classList.add('hidden');
      if (ktpFileInput) ktpFileInput.value = '';
    });
  }

  // ==========================================
  // 9. FLOWS STATE TOGGLE SWITCHER
  // ==========================================
  const flowButtons = document.querySelectorAll('.flow-toggle-btn');
  const flowPanes = document.querySelectorAll('.flow-content-pane');

  flowButtons.forEach(button => {
    button.addEventListener('click', () => {
      flowButtons.forEach(btn => btn.classList.remove('active'));
      flowPanes.forEach(pane => pane.classList.remove('active'));

      button.classList.add('active');
      const flowId = button.getAttribute('data-flow');
      document.getElementById(flowId).classList.add('active');
    });
  });

  // ==========================================
  // 10. NEWSLETTER & CTAs
  // ==========================================
  const newsForm = document.getElementById('newsletter-form');
  const newsSuccess = document.getElementById('news-success');
  const btnSubscribe = document.getElementById('btn-subscribe');

  if (btnSubscribe && newsForm) {
    btnSubscribe.addEventListener('click', (e) => {
      const emailInput = document.getElementById('news-email');
      if (!emailInput || !emailInput.value || !emailInput.checkValidity()) {
        return;
      }
      
      newsForm.classList.add('hidden');
      newsSuccess.classList.remove('hidden');
    });
  }

  // ==========================================
  // 11. SCROLL REVEAL (IntersectionObserver)
  // ==========================================
  const revealElements = document.querySelectorAll('.scroll-reveal');
  
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // Reveal once
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => {
      revealObserver.observe(el);
    });
  } else {
    // Fallback if not supported
    revealElements.forEach(el => el.classList.add('visible'));
  }

  // Sticky nav border scroll toggle
  window.addEventListener('scroll', () => {
    const header = document.querySelector('.topbar');
    if (window.scrollY > 50) {
      header.classList.add('sticky-nav');
    } else {
      header.classList.remove('sticky-nav');
    }
  });

  // Initialize
  renderCatalogs();
  initThreeScene();
  updateCartUI();
});
