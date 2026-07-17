const SITE_CONFIG = {
  salesName: "Rediawan",
  whatsappNumber: "6287733340006",
  phoneDisplay: "0877-3334-0006",
  serviceAreaId: "Denpasar dan Gianyar",
  serviceAreaEn: "Denpasar and Gianyar",
  googleMapsApiKey: "GANTI_API_KEY_GOOGLE_MAPS_ANDA"
};

const PACKAGE_DATA = {
  "LITE Home Internet": [
    { speed: "300 Mbps", price: "Rp300.000" },
    { speed: "500 Mbps", price: "Rp500.000" }
  ],
  "LITE PLUS": [
    { speed: "300 Mbps", price: "Rp700.000" },
    { speed: "500 Mbps", price: "Rp1.000.000" }
  ],
  "SIGNATURE Business": Array.from({ length: 10 }, (_, index) => ({
    speed: index === 9 ? "1 Gbps" : `${(index + 1) * 100} Mbps`,
    price: `Rp${((index + 1) * 1_000_000).toLocaleString("id-ID")}`
  }))
};

const FORM_PACKAGE_OPTIONS = [
  { value: "Lite Home 300 Mbps", packageName: "LITE Home Internet", speed: "300 Mbps" },
  { value: "Lite Home 500 Mbps", packageName: "LITE Home Internet", speed: "500 Mbps" },
  { value: "Lite Plus 300 Mbps", packageName: "LITE PLUS", speed: "300 Mbps" },
  { value: "Lite Plus 500 Mbps", packageName: "LITE PLUS", speed: "500 Mbps" },
  { value: "Signature Business", packageName: "SIGNATURE Business", speed: "" }
];

const EN_TRANSLATIONS = {
  "Lewati ke konten": "Skip to content",
  "Buka menu": "Open menu",
  "Tentang": "About",
  "Paket": "Packages",
  "Perbandingan": "Comparison",
  "Promo": "Promotions",
  "Daftar": "Subscribe",
  "Chat WhatsApp": "Chat on WhatsApp",
  "Internet rumah & bisnis": "Home & business internet",
  "WiFi Cepat dan Stabil untuk Rumah & Bisnis": "Fast and Stable WiFi for Homes & Businesses",
  "Nikmati koneksi internet fiber optic untuk bekerja, belajar, streaming, gaming, dan menjalankan bisnis tanpa hambatan. Pilih paket terbaik dan kami bantu proses pemasangan sampai aktif.": "Enjoy a fiber-optic internet connection for work, study, streaming, gaming, and running your business without interruptions. Choose the best package and we will assist the installation until your service is active.",
  "Lihat paket": "View packages",
  "Konsultasi via WhatsApp": "Consult via WhatsApp",
  "Unlimited tanpa FUP": "Unlimited with no FUP",
  "Kecepatan hingga 1 Gbps": "Speeds up to 1 Gbps",
  "Dibantu hingga pemasangan": "Assisted through installation",
    "Sales Representative GlobalXtreme": "GlobalXtreme Sales Representative",
  "Tentang saya": "About me",
  "Saya Siap Membantu Anda Memilih dan Memasang WiFi yang Tepat": "I Am Ready to Help You Choose and Install the Right WiFi",
  "Halo, saya Rediawan, Sales Representative GlobalXtreme untuk area Denpasar dan Gianyar. Saya siap membantu kebutuhan internet rumah maupun bisnis, mulai dari memilih paket, mengecek jangkauan jaringan, proses pendaftaran, hingga mendampingi proses pemasangan sampai internet aktif.": "Hello, I am Rediawan, a GlobalXtreme Sales Representative for the Denpasar and Gianyar areas. I am ready to assist with home and business internet needs, from choosing a package and checking network coverage to registration and installation until the service is active.",
  "Rekomendasi paket sesuai kebutuhan dan anggaran": "Package recommendations based on your needs and budget",
  "Pengecekan jangkauan jaringan di lokasi Anda": "Network coverage checking at your location",
  "Bantuan pendaftaran dan pengajuan pemasangan": "Registration and installation request assistance",
  "Konsultasi Gratis via WhatsApp →": "Free Consultation via WhatsApp →",
  "Our package": "Our packages",
  "Pilih paket yang sesuai kebutuhan.": "Choose a package that fits your needs.",
  "Harga per bulan, belum termasuk PPN 11%. Biaya instalasi mulai Rp300.000 dan mengikuti hasil pengecekan lokasi.": "Monthly prices exclude 11% VAT. Installation starts from Rp300,000 and is subject to the location assessment.",
  "Untuk rumah": "For homes",
  "Internet ekonomis untuk browsing, streaming, gaming, dan aktivitas keluarga.": "Affordable internet for browsing, streaming, gaming, and everyday family use.",
  "/bulan": "/month",
  "Bandwidth tipe up to": "Up-to bandwidth",
  "Unlimited data tanpa FUP": "Unlimited data with no FUP",
  "Kebutuhan internet rumah": "Home internet needs",
  "Pilih LITE": "Choose LITE",
  "Lite Plus": "Lite Plus",
  "Dengan IP Public": "Include IP Public",
  "Untuk rumah premium, CCTV, remote access, atau usaha yang membutuhkan IP Public.": "For premium homes, CCTV, remote access, or businesses that need a Public IP.",
  "Pilih LITE PLUS": "Choose LITE PLUS",
  "Untuk bisnis": "For business",
  "Internet bisnis dengan bandwidth guaranteed dan layanan prioritas.": "Business internet with guaranteed bandwidth and priority service.",
  "Pilih kecepatan": "Choose speed",
  "Harga paket": "Package price",
  "100% bandwidth guaranteed via kabel": "100% guaranteed bandwidth via wired connection",
  "Static Public IP & priority service": "Static Public IP & priority service",
  "Pilih SIGNATURE": "Choose SIGNATURE",
  "Tersedia pilihan paket hingga 1 Gbps.": "Package options are available up to 1 Gbps.",
  "Perbedaan setiap paket.": "How each package differs.",
  "Bandwidth up to": "Up-to bandwidth",
  "Garansi bandwidth 100% melalui koneksi kabel": "100% guaranteed bandwidth through a wired connection",
  "Layanan standar": "Standard service",
  "Layanan prioritas": "Priority service",
  "Layanan prioritas tinggi": "High-priority service",
  "IP privat": "Private IP",
  "IP publik statis via DHCP": "Static Public IP via DHCP",
  "Untuk kebutuhan rumahan seperti browsing, streaming, gaming, dan keluarga.": "Suitable for home activities such as browsing, streaming, gaming, and family use.",
  "Ideal untuk pekerja remote, kreator konten, gamer, dan penggemar teknologi.": "Ideal for remote workers, content creators, gamers, and technology enthusiasts.",
  "Internet bisnis untuk kantor, hotel, vila, restoran, dan perusahaan.": "Business internet for offices, hotels, villas, restaurants, and companies.",
  "Internet untuk kebutuhan rumah": "Internet for home use",
  "Internet untuk rumah premium dan usaha": "Internet for premium homes and businesses",
  "Internet untuk kebutuhan bisnis": "Internet for business needs",
  "Bandwidth tipe": "Bandwidth type",
  "melalui koneksi kabel": "through a wired connection",
  "Browsing, streaming, gaming, dan keluarga": "Browsing, streaming, gaming, and family use",
  "CCTV, remote access, server ringan, dan usaha": "CCTV, remote access, light servers, and business use",
  "Kantor, hotel, vila, restoran, dan perusahaan": "Offices, hotels, villas, restaurants, and companies",
  "300 Mbps dan 500 Mbps": "300 Mbps and 500 Mbps",
  "300 Mbps dan 500 Mbps dengan Static Public IP via DHCP": "300 Mbps and 500 Mbps with Static Public IP via DHCP",
  "100 Mbps–1 Gbps dengan Static Public IP dan priority service": "100 Mbps–1 Gbps with Static Public IP and priority service",
  "Promo pasang baru": "New installation promotion",
  "Pilih periode langganan.": "Choose your subscription period.",
  "Dapatkan gratis router dengan berlangganan 3 bulan di awal pemasangan.": "Get a free router by subscribing for three months at the start of installation.",
  "3 bulan": "3 months",
  "Gratis router": "Free router",
  "Mulai berlangganan dengan pembayaran 3 bulan di awal.": "Start your subscription with a three-month upfront payment.",
  "6 bulan": "6 months",
  "Gratis router + diskon 10%": "Free router + 10% discount",
  "Lebih hemat untuk pembayaran enam bulan di awal.": "Save more with a six-month upfront payment.",
  "12 bulan": "12 months",
  "Gratis router + diskon 20%": "Free router + 20% discount",
  "Pilihan terbaik untuk manfaat dan penghematan maksimal.": "The best choice for maximum benefits and savings.",
  "Khusus SIGNATURE:": "SIGNATURE special:",
  "langganan 1 bulan sudah mendapatkan gratis router.": "a one-month subscription already includes a free router.",
  "Prosedur berlangganan": "Subscription procedure",
  "Bagaimana proses pemasangannya?": "How does the installation process work?",
  "Survei Lokasi": "Site Survey",
  "Sales akan datang ke lokasi untuk survei penempatan alat dan jalur kabel.": "A sales representative will visit the location to survey equipment placement and the cable route.",
  "Registrasi": "Registration",
  "Sales akan mendaftarkan akun pelanggan. Diperlukan kartu identitas dan email aktif pelanggan.": "The sales representative will register the customer account. A valid identity card and active email address are required.",
  "Pembayaran": "Payment",
  "Setelah registrasi, pelanggan akan dikirimkan invoice untuk melakukan pembayaran.": "After registration, the customer will receive an invoice for payment.",
  "Pemasangan": "Installation",
  "3–4 hari setelah pembayaran, teknisi akan datang ke lokasi pelanggan untuk melakukan pemasangan.": "Three to four days after payment, a technician will visit the customer location to complete the installation.",
  "Form berlangganan": "Subscription form",
  "Ajukan pemasangan internet.": "Request an internet installation.",
  "Isi data berikut. Setelah dikirim, WhatsApp akan terbuka dengan rangkuman pengajuan Anda.": "Complete the form below. WhatsApp will open with a summary of your request after submission.",
  "Data pelanggan": "Customer details",
  "Lengkapi data pemasangan.": "Complete the installation details.",
  "Nama lengkap *": "Full name *",
  "Nomor WhatsApp *": "WhatsApp number *",
  "Alamat pemasangan *": "Installation address *",
  "Kebutuhan internet *": "Internet needs *",
  "Pilih kebutuhan": "Choose a need",
  "Rumah / keluarga": "Home / family",
  "Gaming & streaming": "Gaming & streaming",
  "CCTV & remote access": "CCTV & remote access",
  "Usaha / toko": "Business / shop",
  "Kantor": "Office",
  "Hotel / vila": "Hotel / villa",
  "Restoran": "Restaurant",
  "Lainnya": "Other",
  "Paket yang diinginkan *": "Preferred package *",
  "Lokasi pemasangan *": "Installation location *",
  "Pakai lokasi saat ini atau geser pin ke titik pemasangan yang tepat.": "Use your current location or drag the pin to the exact installation point.",
  "Gunakan lokasi saat ini": "Use current location",
    "Klik peta atau geser pin untuk menentukan lokasi.": "Click the map or drag the pin to choose a location.",
  "Link Google Maps": "Google Maps link",
  "Link Google Maps *": "Google Maps link *",
  "Link dapat terisi otomatis dari peta atau ditempel secara manual.": "The link can be generated from the map or pasted manually.",
  "Catatan tambahan": "Additional notes",
  "Saya menyetujui data ini digunakan untuk konsultasi, pengecekan jaringan, dan pengajuan pemasangan.": "I agree that this information may be used for consultation, coverage checking, and the installation request.",
  "Kirim pengajuan via WhatsApp": "Send request via WhatsApp",
  "Data tidak disimpan di website ini.": "Your data is not stored on this website.",
  "Pertanyaan umum.": "Frequently asked questions.",
  "Informasi akhir tetap mengikuti hasil pengecekan area dan syarat layanan GlobalXtreme.": "Final information remains subject to the coverage assessment and GlobalXtreme service terms.",
  "Apakah semua paket unlimited tanpa FUP?": "Are all packages unlimited with no FUP?",
  "Ya, paket pada brosur menawarkan unlimited data. Ketentuan layanan mengikuti kebijakan GlobalXtreme.": "Yes. The packages shown offer unlimited data. Service terms follow GlobalXtreme policies.",
  "Apa perbedaan LITE, LITE PLUS, dan SIGNATURE?": "What is the difference between LITE, LITE PLUS, and SIGNATURE?",
  "LITE untuk rumah dengan bandwidth up to. LITE PLUS menambahkan Static Public IP via DHCP. SIGNATURE untuk bisnis dengan bandwidth guaranteed dan priority service.": "LITE is for homes with up-to bandwidth. LITE PLUS adds a Static Public IP via DHCP. SIGNATURE is for businesses with guaranteed bandwidth and priority service.",
  "Apakah harga sudah termasuk PPN?": "Do the prices include VAT?",
  "Belum. Harga belum termasuk PPN 11%. Biaya instalasi mulai Rp300.000.": "No. Prices exclude 11% VAT. Installation starts from Rp300,000.",
  "Bagaimana cara mengecek jaringan?": "How do I check service availability?",
  "Isi alamat pemasangan dan kirim link lokasi Google Maps melalui formulir. Sales akan membantu pengecekan area.": "Enter the installation address and send the Google Maps location link through the form. The sales representative will assist with the coverage check.",
  "Belum yakin memilih paket?": "Not sure which package to choose?",
  "Kirim kebutuhan dan lokasi Anda untuk mendapatkan rekomendasi awal.": "Send your requirements and location to receive an initial recommendation.",
  "Website promosi dan pengajuan pemasangan baru GlobalXtreme.": "GlobalXtreme promotion and new installation request website.",
  "Kontak": "Contact",
  "Catatan": "Notes",
  "Harga, promo, biaya instalasi, dan ketersediaan layanan mengikuti syarat serta hasil pengecekan lokasi.": "Prices, promotions, installation fees, and service availability are subject to terms and the location assessment.",
  "Pilih bahasa": "Choose language",
  "Beranda GlobalXtreme": "GlobalXtreme home",
  "Navigasi utama": "Main navigation",
  "Keunggulan layanan": "Service benefits",
  "Peta lokasi pemasangan": "Installation location map",
  "Chat sales melalui WhatsApp": "Chat with sales on WhatsApp",
  "Nama Anda": "Your name",
  "Alamat lengkap pemasangan": "Full installation address",
  "Link akan terisi setelah lokasi dipilih": "The link will appear after a location is selected",
  "Kebutuhan khusus atau waktu terbaik untuk dihubungi": "Special requirements or the best time to contact you",
  "Cari lokasi atau alamat": "Search location or address",
  "Cari lokasi": "Search location",
  "Detail lokasi": "Location details",
  "Alamat akan muncul di sini.": "The detected address will appear here.",
  "GlobalXtreme | Internet Rumah & Bisnis": "GlobalXtreme | Home & Business Internet"
};

const NEED_LABELS = {
  id: {
    home: "Rumah / keluarga",
    gaming: "Gaming & streaming",
    cctv: "CCTV & remote access",
    business: "Usaha / toko",
    office: "Kantor",
    hospitality: "Hotel / vila",
    restaurant: "Restoran",
    other: "Lainnya"
  },
  en: {
    home: "Home / family",
    gaming: "Gaming & streaming",
    cctv: "CCTV & remote access",
    business: "Business / shop",
    office: "Office",
    hospitality: "Hotel / villa",
    restaurant: "Restaurant",
    other: "Other"
  }
};

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

let currentLanguage = "id";
let staticTextNodes = [];
let staticAttributes = [];
let lastMapStatus = { key: "map.choose", isError: false };

function tr(source) {
  return currentLanguage === "en" ? (EN_TRANSLATIONS[source] || source) : source;
}

function message(key) {
  const messages = {
    id: {
      "map.choose": "Klik peta atau geser pin untuk menentukan lokasi.",
      "map.selected": "Lokasi sudah dipilih. Geser pin jika titiknya belum tepat.",
      "map.detecting": "Mendeteksi lokasi Anda…",
      "map.getting": "Mengambil lokasi perangkat…",
      "map.unsupported": "Browser ini tidak mendukung lokasi otomatis. Silakan pilih titik langsung pada peta.",
      "map.denied": "Izin lokasi tidak diberikan. Klik peta atau geser pin untuk menentukan lokasi secara manual.",
      "map.failed": "Lokasi otomatis belum tersedia. Klik peta atau geser pin secara manual.",
      "map.searchFailed": "Lokasi tidak ditemukan. Coba tulis nama jalan, desa, kecamatan, atau kabupaten dengan lebih lengkap.",
      "map.unavailable": "Peta tidak dapat dimuat. Pastikan perangkat terhubung ke internet.",
      "map.unavailableLink": "Peta tidak dapat dimuat. Anda tetap dapat menempel link Google Maps pada kolom di bawah.",
      "map.linkSaved": "Link Google Maps tersimpan. Untuk link pendek, posisi pratinjau peta mungkin tidak berubah.",
      "validation.required": "Bagian ini wajib diisi.",
      "validation.phone": "Masukkan nomor WhatsApp Indonesia yang valid.",
      "validation.url": "Gunakan link lengkap yang diawali http:// atau https://",
      "validation.consent": "Persetujuan wajib dicentang.",
      "toast.incomplete": "Mohon lengkapi data wajib terlebih dahulu.",
      "toast.opened": "WhatsApp dibuka dengan rangkuman pengajuan.",
      "package.placeholder": "Pilih paket",
      "whatsapp.default": "Halo, saya ingin konsultasi paket internet GlobalXtreme."
    },
    en: {
      "map.choose": "Click the map or drag the pin to choose a location.",
      "map.selected": "Location selected. Drag the pin if the point is not exact.",
      "map.detecting": "Detecting your location…",
      "map.getting": "Getting your device location…",
      "map.unsupported": "This browser does not support automatic location. Please choose a point directly on the map.",
      "map.denied": "Location permission was not granted. Click the map or drag the pin to choose the location manually.",
      "map.failed": "Automatic location is unavailable. Click the map or drag the pin manually.",
      "map.searchFailed": "Location not found. Try a more complete street, village, district, or city name.",
      "map.unavailable": "The map could not be loaded. Make sure the device is connected to the internet.",
      "map.unavailableLink": "The map could not be loaded. You can still paste a Google Maps link below.",
      "map.linkSaved": "Google Maps link saved. The map preview may not move when a shortened link is used.",
      "validation.required": "This field is required.",
      "validation.phone": "Enter a valid Indonesian WhatsApp number.",
      "validation.url": "Use a complete link beginning with http:// or https://",
      "validation.consent": "You must accept the consent statement.",
      "toast.incomplete": "Please complete all required fields.",
      "toast.opened": "WhatsApp opened with your request summary.",
      "package.placeholder": "Choose a package",
      "whatsapp.default": "Hello, I would like to consult about a GlobalXtreme internet package."
    }
  };
  return messages[currentLanguage][key] || key;
}

function collectStaticTranslations() {
  const excludedSelector = ".js-sales-name, .js-sales-phone, .js-service-area, #year, #signature-price, #signature-speed, #form-package-choice, #map-status, #toast";
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);

  while (walker.nextNode()) {
    const node = walker.currentNode;
    const parent = node.parentElement;
    if (!parent || parent.closest(excludedSelector)) continue;
    const source = node.nodeValue.trim().replace(/\s+/g, " ");
    if (!source || !EN_TRANSLATIONS[source]) continue;
    const leading = node.nodeValue.match(/^\s*/)?.[0] || "";
    const trailing = node.nodeValue.match(/\s*$/)?.[0] || "";
    staticTextNodes.push({ node, source, leading, trailing });
  }

  ["placeholder", "aria-label", "title"].forEach((attribute) => {
    $$(`[${attribute}]`).forEach((element) => {
      const source = element.getAttribute(attribute);
      if (source && EN_TRANSLATIONS[source]) staticAttributes.push({ element, attribute, source });
    });
  });
}

function applyStaticLanguage() {
  document.documentElement.lang = currentLanguage;
  document.title = currentLanguage === "en"
    ? "GlobalXtreme | Home & Business Internet"
    : "GlobalXtreme | Internet Rumah & Bisnis";

  const description = $('meta[name="description"]');
  if (description) {
    description.content = currentLanguage === "en"
      ? "Consultation and GlobalXtreme internet installation requests for homes and businesses."
      : "Konsultasi dan pengajuan pemasangan internet GlobalXtreme untuk rumah, usaha, dan bisnis.";
  }

  staticTextNodes.forEach(({ node, source, leading, trailing }) => {
    node.nodeValue = `${leading}${tr(source)}${trailing}`;
  });

  staticAttributes.forEach(({ element, attribute, source }) => {
    element.setAttribute(attribute, tr(source));
  });

  $$(".language-button").forEach((button) => {
    const active = button.dataset.language === currentLanguage;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function readSavedLanguage() {
  try {
    return localStorage.getItem("globalxtreme-language");
  } catch {
    return null;
  }
}

function saveLanguage(language) {
  try {
    localStorage.setItem("globalxtreme-language", language);
  } catch {
    // Website tetap berfungsi ketika penyimpanan browser dibatasi.
  }
}

function initLanguageSwitcher() {
  collectStaticTranslations();
  const saved = readSavedLanguage();
  currentLanguage = saved === "en" ? "en" : "id";
  applyStaticLanguage();

  $$(".language-button").forEach((button) => {
    button.addEventListener("click", () => {
      const language = button.dataset.language;
      if (!language || language === currentLanguage) return;
      currentLanguage = language;
      saveLanguage(currentLanguage);
      applyStaticLanguage();
      applySiteConfig();
      updateSignaturePrice();
      updateFormPackagePlaceholder();
      refreshMapStatus();
    });
  });
}

function whatsappUrl(text = message("whatsapp.default")) {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

function initHeroSlider() {
  const slides = $$(".hero-slide");
  if (slides.length < 2) return;

  let activeIndex = 0;
  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
  if (reduceMotion) return;

  window.setInterval(() => {
    slides[activeIndex].classList.remove("is-active");
    activeIndex = (activeIndex + 1) % slides.length;
    slides[activeIndex].classList.add("is-active");
  }, 3000);
}

function applySiteConfig() {
  $$(".js-sales-name").forEach((element) => { element.textContent = SITE_CONFIG.salesName; });
  $$(".js-sales-phone").forEach((element) => { element.textContent = SITE_CONFIG.phoneDisplay; });
  $$(".js-service-area").forEach((element) => {
    element.textContent = currentLanguage === "en" ? SITE_CONFIG.serviceAreaEn : SITE_CONFIG.serviceAreaId;
  });
  $$(".js-whatsapp").forEach((element) => { element.href = whatsappUrl(); });
  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();
}

function initMenu() {
  const button = $(".menu-button");
  const nav = $(".main-nav");
  if (!button || !nav) return;

  button.addEventListener("click", () => {
    const isOpen = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!isOpen));
    nav.classList.toggle("is-open", !isOpen);
  });

  $$("a", nav).forEach((link) => link.addEventListener("click", () => {
    button.setAttribute("aria-expanded", "false");
    nav.classList.remove("is-open");
  }));
}


function initActiveNavigation() {
  const links = $$(".main-nav a[href^='#']");
  const header = $(".site-header");
  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (!links.length || !sections.length) return;

  const setActive = (id = "") => {
    links.forEach((link) => {
      const active = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  };

  links.forEach((link) => {
    link.addEventListener("click", () => {
      setActive(link.getAttribute("href").slice(1));
    });
  });

  let scheduled = false;
  const updateActiveLink = () => {
    scheduled = false;
    const offset = (header?.offsetHeight || 74) + 28;
    const position = window.scrollY + offset;
    let current = "";

    sections.forEach((section) => {
      if (section.offsetTop <= position) current = section.id;
    });

    setActive(current);
  };

  const scheduleUpdate = () => {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(updateActiveLink);
  };

  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate);
  updateActiveLink();
}

function fillSignatureOptions() {
  const select = $("#signature-speed");
  if (!select) return;
  select.innerHTML = "";

  PACKAGE_DATA["SIGNATURE Business"].forEach((item) => {
    const option = document.createElement("option");
    option.value = item.speed;
    option.dataset.price = item.price;
    option.textContent = item.speed;
    select.appendChild(option);
  });
  updateSignaturePrice();
}

function updateSignaturePrice() {
  const select = $("#signature-speed");
  const price = $("#signature-price");
  const selected = select?.selectedOptions[0];
  if (!selected || !price) return;
  price.innerHTML = `${selected.dataset.price}<small>${currentLanguage === "en" ? "/month" : "/bulan"}</small>`;
}

function fillFormPackageOptions() {
  const select = $("#form-package-choice");
  if (!select) return;
  select.innerHTML = "";

  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = message("package.placeholder");
  placeholder.disabled = true;
  placeholder.selected = true;
  select.appendChild(placeholder);

  FORM_PACKAGE_OPTIONS.forEach((item) => {
    const option = document.createElement("option");
    option.value = item.value;
    option.dataset.package = item.packageName;
    option.dataset.speed = item.speed;
    option.textContent = item.value;
    select.appendChild(option);
  });
}

function updateFormPackagePlaceholder() {
  const placeholder = $('#form-package-choice option[value=""]');
  if (placeholder) placeholder.textContent = message("package.placeholder");
}

function selectPackage(packageName, speed = "") {
  const select = $("#form-package-choice");
  if (!select) return;

  const match = FORM_PACKAGE_OPTIONS.find((item) => {
    if (packageName === "SIGNATURE Business") return item.packageName === packageName;
    return item.packageName === packageName && item.speed === speed;
  });

  if (match) {
    select.value = match.value;
    validateField(select);
  }
  $("#daftar")?.scrollIntoView({ behavior: "smooth" });
}

function initPackages() {
  fillSignatureOptions();
  fillFormPackageOptions();

  $("#signature-speed")?.addEventListener("change", updateSignaturePrice);

  $$(".package-option").forEach((button) => {
    button.addEventListener("click", () => {
      // Hanya satu pilihan paket yang boleh aktif di seluruh card.
      $$(".package-option").forEach((item) => item.classList.remove("is-active"));
      button.classList.add("is-active");
    });
  });

  $$('[data-select-card]').forEach((button) => {
    button.addEventListener("click", () => {
      const card = button.closest(".package-card");
      let choice = $(".package-option.is-active", card);

      // Bila card belum memiliki pilihan aktif, gunakan opsi pertama pada card tersebut.
      if (!choice) {
        choice = $(".package-option", card);
        if (choice) {
          $$(".package-option").forEach((item) => item.classList.remove("is-active"));
          choice.classList.add("is-active");
        }
      }

      if (choice) selectPackage(choice.dataset.package, choice.dataset.speed);
    });
  });

  $("#select-signature")?.addEventListener("click", () => selectPackage("SIGNATURE Business"));
}

let locationMap;
let locationMarker;
let googleMapInstance;
let googleMarker;
let googleGeocoder;
let googleAutocomplete;
let currentMapProvider = "";
let selectedCoordinates = null;
const DEFAULT_MAP_CENTER = { lat: -8.652014, lng: 115.197628 };

function googleMapsLink(lat, lng) {
  return `https://www.google.com/maps?q=${lat.toFixed(6)},${lng.toFixed(6)}`;
}

function setMapStatus(key, isError = false) {
  lastMapStatus = { key, isError };
  const status = $("#map-status");
  if (!status) return;
  status.textContent = message(key);
  status.classList.toggle("is-error", isError);
}

function refreshMapStatus() {
  setMapStatus(lastMapStatus.key, lastMapStatus.isError);
}

function updateGoogleMapsButton(url) {
  const button = $("#open-google-maps");
  if (!button) return;
  button.href = url || "https://www.google.com/maps";
  button.classList.toggle("is-disabled", !url);
  button.setAttribute("aria-disabled", String(!url));
}

function parseCoordinatesFromUrl(value) {
  const patterns = [
    /[?&](?:q|query|ll)=(-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?)/i,
    /@(-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?)/,
    /(-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?)/
  ];

  for (const pattern of patterns) {
    const match = value.match(pattern);
    if (!match) continue;
    const lat = Number(match[1]);
    const lng = Number(match[2]);
    if (Number.isFinite(lat) && Number.isFinite(lng) && Math.abs(lat) <= 90 && Math.abs(lng) <= 180) {
      return { lat, lng };
    }
  }
  return null;
}

function showAddressPreview(address = "") {
  const card = $("#map-address-card");
  const text = $("#map-address-text");
  if (!card || !text) return;
  if (!address) {
    text.textContent = tr("Alamat akan muncul di sini.");
    card.hidden = true;
    return;
  }
  text.textContent = address;
  card.hidden = false;
}

function fillInstallationAddress(address = "") {
  const field = $('textarea[name="alamat"]');
  if (!field || !address) return;
  field.value = address;
  field.classList.remove('is-invalid');
  const error = field.closest('label')?.querySelector('.field-error');
  if (error) error.textContent = '';
}

function normalizeAddress(address = "") {
  return address.replace(/\s+,/g, ',').replace(/,\s*,/g, ', ').trim();
}

function resolveGoogleAddress(lat, lng) {
  return new Promise((resolve, reject) => {
    if (!googleGeocoder) {
      reject(new Error('no-geocoder'));
      return;
    }
    googleGeocoder.geocode({ location: { lat, lng } }, (results, status) => {
      if (status === 'OK' && results?.[0]?.formatted_address) {
        resolve(normalizeAddress(results[0].formatted_address));
      } else {
        reject(new Error(status || 'reverse-failed'));
      }
    });
  });
}

function uniqueAddressParts(parts) {
  const seen = new Set();
  return parts
    .map((part) => String(part || '').trim())
    .filter(Boolean)
    .filter((part) => {
      const key = part.toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
}

function formatIndonesianAddress(data = {}) {
  const address = data.address || data.properties || {};
  const road = [address.road || address.street, address.house_number || address.housenumber]
    .filter(Boolean)
    .join(' ');

  const parts = uniqueAddressParts([
    road,
    address.hamlet,
    address.neighbourhood,
    address.quarter,
    address.village || address.suburb,
    address.town || address.city_district || address.municipality,
    address.county,
    address.city,
    address.state,
    address.postcode,
    address.country || 'Indonesia'
  ]).filter((part) => !/lesser sunda islands|kepulauan sunda kecil/i.test(part));

  return normalizeAddress(parts.join(', ') || data.display_name || '');
}

function requestJsonWithJsonpFallback(url) {
  return fetch(url, { headers: { Accept: 'application/json' } })
    .then((response) => {
      if (!response.ok) throw new Error('request-failed');
      return response.json();
    })
    .catch(() => new Promise((resolve, reject) => {
      const callbackName = `gxMapCallback_${Date.now()}_${Math.random().toString(36).slice(2)}`;
      const script = document.createElement('script');
      const separator = url.includes('?') ? '&' : '?';
      const cleanup = () => {
        delete window[callbackName];
        script.remove();
      };

      window[callbackName] = (data) => {
        cleanup();
        resolve(data);
      };
      script.src = `${url}${separator}json_callback=${callbackName}`;
      script.async = true;
      script.onerror = () => {
        cleanup();
        reject(new Error('request-failed'));
      };
      document.head.appendChild(script);
      setTimeout(() => {
        if (window[callbackName]) {
          cleanup();
          reject(new Error('request-timeout'));
        }
      }, 12000);
    }));
}

async function resolveFallbackAddress(lat, lng) {
  const params = new URLSearchParams({
    format: 'jsonv2',
    lat: String(lat),
    lon: String(lng),
    addressdetails: '1',
    'accept-language': currentLanguage === 'en' ? 'en' : 'id'
  });
  const data = await requestJsonWithJsonpFallback(`https://nominatim.openstreetmap.org/reverse?${params}`);
  return formatIndonesianAddress(data);
}

async function reverseGeocodeAndFill(lat, lng, addressOverride = '') {
  try {
    const resolvedAddress = addressOverride || (currentMapProvider === 'google'
      ? await resolveGoogleAddress(lat, lng)
      : await resolveFallbackAddress(lat, lng));

    if (resolvedAddress) {
      fillInstallationAddress(resolvedAddress);
      showAddressPreview(resolvedAddress);
    }
  } catch {
    // Tetap lanjut walaupun reverse geocoding gagal.
  }
}

function updateLocation(lat, lng, { center = true, zoom = 17, addressOverride = '' } = {}) {
  selectedCoordinates = { lat, lng };

  if (currentMapProvider === 'google' && googleMapInstance && googleMarker) {
    const position = { lat, lng };
    googleMarker.setPosition(position);
    if (center) {
      googleMapInstance.panTo(position);
      googleMapInstance.setZoom(zoom);
    }
  } else if (currentMapProvider === 'leaflet' && locationMap && locationMarker) {
    const position = [lat, lng];
    locationMarker.setOpacity(1).setLatLng(position);
    if (center) locationMap.flyTo(position, zoom, { duration: 0.8 });
  }

  const link = googleMapsLink(lat, lng);
  const input = $("#maps-link");
  if (input) {
    input.value = link;
    input.classList.remove('is-invalid');
    const error = input.closest('label')?.querySelector('.field-error');
    if (error) error.textContent = '';
  }

  updateGoogleMapsButton(link);
  setMapStatus('map.selected');
  reverseGeocodeAndFill(lat, lng, addressOverride);
}

function geocodeGoogleQuery(query) {
  return new Promise((resolve, reject) => {
    if (!googleGeocoder) {
      reject(new Error('no-geocoder'));
      return;
    }
    googleGeocoder.geocode({ address: query }, (results, status) => {
      if (status === 'OK' && results?.[0]?.geometry?.location) {
        const location = results[0].geometry.location;
        resolve({
          lat: location.lat(),
          lng: location.lng(),
          address: normalizeAddress(results[0].formatted_address || query)
        });
      } else {
        reject(new Error(status || 'search-failed'));
      }
    });
  });
}

async function geocodeFallbackQuery(query) {
  const localizedQuery = /indonesia/i.test(query) ? query : `${query}, Indonesia`;
  const params = new URLSearchParams({
    format: 'jsonv2',
    limit: '1',
    addressdetails: '1',
    countrycodes: 'id',
    'accept-language': currentLanguage === 'en' ? 'en' : 'id',
    q: localizedQuery
  });
  const results = await requestJsonWithJsonpFallback(`https://nominatim.openstreetmap.org/search?${params}`);
  if (!results?.length) throw new Error('no-results');
  return {
    lat: Number(results[0].lat),
    lng: Number(results[0].lon),
    address: formatIndonesianAddress(results[0]) || normalizeAddress(results[0].display_name || query)
  };
}

async function searchMapLocation(query) {
  if (!query) return;
  const button = $('#map-search-button');
  const originalText = button?.textContent || '';
  if (button) {
    button.disabled = true;
    button.textContent = currentLanguage === 'en' ? 'Searching…' : 'Mencari…';
  }
  try {
    const result = currentMapProvider === 'google'
      ? await geocodeGoogleQuery(query)
      : await geocodeFallbackQuery(query);
    updateLocation(result.lat, result.lng, { addressOverride: result.address });
  } catch {
    setMapStatus('map.searchFailed', true);
  } finally {
    if (button) {
      button.disabled = false;
      button.textContent = originalText;
    }
  }
}

function bindMapSearch() {
  const input = $('#map-search-input');
  const button = $('#map-search-button');
  if (!input || !button) return;

  button.addEventListener('click', () => searchMapLocation(input.value.trim()));
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      searchMapLocation(input.value.trim());
    }
  });
}

function useCurrentLocation({ automatic = false } = {}) {
  if (!navigator.geolocation) {
    setMapStatus('map.unsupported', true);
    return;
  }

  setMapStatus(automatic ? 'map.detecting' : 'map.getting');
  navigator.geolocation.getCurrentPosition(
    (position) => updateLocation(position.coords.latitude, position.coords.longitude),
    (error) => setMapStatus(error.code === error.PERMISSION_DENIED ? 'map.denied' : 'map.failed', true),
    { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 }
  );
}

function createMapPinIcon() {
  return L.divIcon({
    className: 'custom-map-marker',
    html: '<span class="map-pin"><span></span></span>',
    iconSize: [30, 42],
    iconAnchor: [15, 42]
  });
}

function loadGoogleMapsApi() {
  return new Promise((resolve, reject) => {
    const key = SITE_CONFIG.googleMapsApiKey?.trim();
    if (!key || key === 'GANTI_API_KEY_GOOGLE_MAPS_ANDA' || key === 'YOUR_GOOGLE_MAPS_API_KEY') {
      reject(new Error('missing-key'));
      return;
    }

    if (window.google?.maps) {
      resolve(window.google.maps);
      return;
    }

    const existing = document.getElementById('google-maps-script');
    if (existing) {
      existing.addEventListener('load', () => resolve(window.google.maps), { once: true });
      existing.addEventListener('error', () => reject(new Error('failed')), { once: true });
      return;
    }

    window.__globalXtremeGoogleMapsInit = () => resolve(window.google.maps);
    const script = document.createElement('script');
    script.id = 'google-maps-script';
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(key)}&libraries=places&language=${currentLanguage === 'en' ? 'en' : 'id'}&callback=__globalXtremeGoogleMapsInit`;
    script.async = true;
    script.defer = true;
    script.onerror = () => reject(new Error('failed'));
    document.head.appendChild(script);
  });
}

function initGoogleMap() {
  currentMapProvider = 'google';
  const mapElement = $('#location-map');
  if (!mapElement || !window.google?.maps) return;

  const maps = window.google.maps;
  googleGeocoder = new maps.Geocoder();
  googleMapInstance = new maps.Map(mapElement, {
    center: DEFAULT_MAP_CENTER,
    zoom: 12,
    mapTypeId: 'roadmap',
    zoomControl: true,
    fullscreenControl: true,
    streetViewControl: false,
    mapTypeControl: true,
    mapTypeControlOptions: {
      position: maps.ControlPosition.TOP_RIGHT,
      style: maps.MapTypeControlStyle.DROPDOWN_MENU
    },
    zoomControlOptions: {
      position: maps.ControlPosition.RIGHT_BOTTOM
    },
    fullscreenControlOptions: {
      position: maps.ControlPosition.RIGHT_TOP
    },
    gestureHandling: 'greedy'
  });

  googleMarker = new maps.Marker({
    map: googleMapInstance,
    position: DEFAULT_MAP_CENTER,
    draggable: true,
    animation: maps.Animation.DROP
  });

  googleMapInstance.addListener('click', (event) => {
    updateLocation(event.latLng.lat(), event.latLng.lng(), { center: false });
  });

  googleMarker.addListener('dragend', () => {
    const position = googleMarker.getPosition();
    updateLocation(position.lat(), position.lng(), { center: false });
  });

  const searchInput = $('#map-search-input');
  if (searchInput && maps.places?.Autocomplete) {
    googleAutocomplete = new maps.places.Autocomplete(searchInput, {
      fields: ['formatted_address', 'geometry', 'name']
    });
    googleAutocomplete.bindTo('bounds', googleMapInstance);
    googleAutocomplete.addListener('place_changed', () => {
      const place = googleAutocomplete.getPlace();
      if (!place?.geometry?.location) return;
      updateLocation(place.geometry.location.lat(), place.geometry.location.lng(), {
        addressOverride: normalizeAddress(place.formatted_address || place.name || searchInput.value.trim())
      });
    });
  }

  $('#use-current-location')?.addEventListener('click', () => useCurrentLocation());
  $('#open-google-maps')?.addEventListener('click', (event) => {
    if (event.currentTarget.getAttribute('aria-disabled') === 'true') event.preventDefault();
  });

  const mapsInput = $('#maps-link');
  mapsInput?.addEventListener('change', () => {
    const value = mapsInput.value.trim();
    if (!value) {
      updateGoogleMapsButton('');
      return;
    }
    updateGoogleMapsButton(value);
    const coordinates = parseCoordinatesFromUrl(value);
    if (coordinates) updateLocation(coordinates.lat, coordinates.lng);
    else setMapStatus('map.linkSaved');
  });

  bindMapSearch();
  showAddressPreview('');
  setMapStatus('map.choose');
  useCurrentLocation({ automatic: true });
}

function initLeafletFallbackMap() {
  const mapElement = $('#location-map');
  if (!mapElement) return;

  if (typeof L === 'undefined') {
    mapElement.innerHTML = `<div class="map-unavailable">${message('map.unavailable')}</div>`;
    setMapStatus('map.unavailableLink', true);
    return;
  }

  currentMapProvider = 'leaflet';
  locationMap = L.map(mapElement, {
    scrollWheelZoom: false,
    zoomControl: false,
    attributionControl: true
  }).setView([DEFAULT_MAP_CENTER.lat, DEFAULT_MAP_CENTER.lng], 12);

  L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
    subdomains: 'abcd',
    maxZoom: 20,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
  }).addTo(locationMap);

  L.control.zoom({ position: 'bottomright' }).addTo(locationMap);

  locationMarker = L.marker([DEFAULT_MAP_CENTER.lat, DEFAULT_MAP_CENTER.lng], {
    draggable: true,
    opacity: 0,
    icon: createMapPinIcon()
  }).addTo(locationMap);

  locationMap.on('click', (event) => updateLocation(event.latlng.lat, event.latlng.lng, { center: false }));
  locationMarker.on('dragend', () => {
    const point = locationMarker.getLatLng();
    updateLocation(point.lat, point.lng, { center: false });
  });

  $('#use-current-location')?.addEventListener('click', () => useCurrentLocation());
  $('#open-google-maps')?.addEventListener('click', (event) => {
    if (event.currentTarget.getAttribute('aria-disabled') === 'true') event.preventDefault();
  });

  const mapsInput = $('#maps-link');
  mapsInput?.addEventListener('change', () => {
    const value = mapsInput.value.trim();
    if (!value) {
      updateGoogleMapsButton('');
      return;
    }
    updateGoogleMapsButton(value);
    const coordinates = parseCoordinatesFromUrl(value);
    if (coordinates) updateLocation(coordinates.lat, coordinates.lng);
    else setMapStatus('map.linkSaved');
  });

  bindMapSearch();
  setTimeout(() => locationMap.invalidateSize(), 150);
  showAddressPreview('');
  setMapStatus('map.choose');
  useCurrentLocation({ automatic: true });
}

async function initLocationMap() {
  try {
    await loadGoogleMapsApi();
    initGoogleMap();
  } catch {
    initLeafletFallbackMap();
  }
}

function validateField(field) {
  const error = field.closest("label")?.querySelector(".field-error");
  let errorMessage = "";
  const value = field.type === "checkbox" ? field.checked : field.value.trim();

  if (field.required && !value) errorMessage = message("validation.required");
  if (!errorMessage && field.type === "tel" && !/^(\+62|62|0)8[1-9][0-9]{6,11}$/.test(field.value.replace(/[\s-]/g, ""))) {
    errorMessage = message("validation.phone");
  }
  if (!errorMessage && field.type === "url" && field.value && !/^https?:\/\//i.test(field.value)) {
    errorMessage = message("validation.url");
  }

  field.classList.toggle("is-invalid", Boolean(errorMessage));
  if (error) error.textContent = errorMessage;
  return !errorMessage;
}

function formDataObject(form) {
  return Object.fromEntries(new FormData(form).entries());
}

function buildWhatsAppMessage(data) {
  if (currentLanguage === "en") {
    return [
      "Hello, I would like to request a new GlobalXtreme installation.",
      "",
      "*CUSTOMER DETAILS*",
      `Name: ${data.nama}`,
      `WhatsApp number: ${data.telepon}`,
      `Address: ${data.alamat}`,
      `Preferred package: ${data.paket}`,
      "",
      "*INSTALLATION LOCATION*",
      `Google Maps: ${data.maps}`,
      "",
      `Notes: ${data.catatan || "-"}`,
      "",
      "Please assist with the coverage check and the next steps. Thank you."
    ].join("\n");
  }

  return [
    "Halo, saya ingin mengajukan pemasangan baru GlobalXtreme.",
    "",
    "*DATA CALON PELANGGAN*",
    `Nama: ${data.nama}`,
    `Nomor WhatsApp: ${data.telepon}`,
    `Alamat: ${data.alamat}`,
    `Paket yang diinginkan: ${data.paket}`,
    "",
    "*LOKASI PEMASANGAN*",
    `Google Maps: ${data.maps}`,
    "",
    `Catatan: ${data.catatan || "-"}`,
    "",
    "Mohon dibantu pengecekan jaringan dan informasi proses selanjutnya. Terima kasih."
  ].join("\n");
}

function showToast(text) {
  const toast = $("#toast");
  if (!toast) return;
  toast.textContent = text;
  toast.classList.add("is-visible");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

function initForm() {
  const form = $("#subscription-form");
  if (!form) return;

  $$("input, select, textarea", form).forEach((field) => {
    field.addEventListener("blur", () => validateField(field));
    field.addEventListener("input", () => {
      if (field.classList.contains("is-invalid")) validateField(field);
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const requiredFields = $$('[required]', form).filter((field) => field.type !== "checkbox");
    const valid = requiredFields.map(validateField).every(Boolean);
    const consent = $('input[name="persetujuan"]', form);
    const consentError = $(".consent-error", form);
    consentError.textContent = consent.checked ? "" : message("validation.consent");

    if (!valid || !consent.checked) {
      const firstInvalid = $(".is-invalid", form) || consent;
      firstInvalid.focus();
      showToast(message("toast.incomplete"));
      return;
    }

    const text = buildWhatsAppMessage(formDataObject(form));
    window.open(whatsappUrl(text), "_blank", "noopener");
    showToast(message("toast.opened"));
  });
}

initLanguageSwitcher();
initHeroSlider();
applySiteConfig();
initMenu();
initActiveNavigation();
initPackages();
initLocationMap();
initForm();

function initMotionEffects() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const targets = [
    ...$$('.section-head'),
    ...$$('.package-card'),
    ...$$('.comparison-table'),
    ...$$('.promo-grid-top .promo-card'),
    ...$$('.promo-router-horizontal'),
    ...$$('.process-grid > li'),
    ...$$('.faq-item'),
    ...$$('.map-panel'),
    ...$$('.form-panel'),
    ...$$('.photo-card')
  ];

  targets.forEach((element, index) => {
    element.classList.add('motion-reveal');
    element.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 90}ms`);
  });

  const routerMedia = $('.promo-router-horizontal .promo-router-media');
  const routerContent = $('.promo-router-horizontal .promo-router-content');
  routerMedia?.classList.add('reveal-left');
  routerContent?.classList.add('motion-reveal', 'reveal-right');
  routerContent?.style.setProperty('--reveal-delay', '120ms');

  if (reduceMotion || !('IntersectionObserver' in window)) {
    [...targets, routerContent].filter(Boolean).forEach((element) => element.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      currentObserver.unobserve(entry.target);
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -45px 0px'
  });

  [...targets, routerContent].filter(Boolean).forEach((element) => observer.observe(element));
}

initMotionEffects();
