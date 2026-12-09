lucide.createIcons();

const digitalCatalog = {
  Pulsa: [
    { id: 'p5', label: 'Pulsa 5.000', desc: 'Masa aktif +7 hari', base: 5000, admin: 1500, price: 6500 },
    { id: 'p10', label: 'Pulsa 10.000', desc: 'Masa aktif +15 hari', base: 10000, admin: 1500, price: 11500 },
    { id: 'p15', label: 'Pulsa 15.000', desc: 'Masa aktif +20 hari', base: 15000, admin: 1500, price: 16500 },
    { id: 'p25', label: 'Pulsa 25.000', desc: 'Masa aktif +30 hari', base: 25000, admin: 1500, price: 26500 },
    { id: 'p50', label: 'Pulsa 50.000', desc: 'Masa aktif +45 hari', base: 50000, admin: 1000, price: 51000 },
    { id: 'p100', label: 'Pulsa 100.000', desc: 'Masa aktif +60 hari', base: 100000, admin: 500, price: 100500 }
  ],
  'Paket data': [
    { id: 'd5', label: '5GB · 5 Hari', desc: 'Kuota utama semua jaringan', base: 18500, admin: 1500, price: 20000 },
    { id: 'd10', label: '10GB · 7 Hari', desc: 'Kuota utama + 2GB malam', base: 30500, admin: 1500, price: 32000 },
    { id: 'd15', label: '15GB · 14 Hari', desc: 'Bebas akses aplikasi chat', base: 43500, admin: 1500, price: 45000 },
    { id: 'd25', label: '25GB · 30 Hari', desc: 'Kuota bulanan full 24 jam', base: 66500, admin: 1500, price: 68000 },
    { id: 'd50', label: '50GB · 30 Hari', desc: 'Super streaming & gaming', base: 113500, admin: 1500, price: 115000 },
    { id: 'd80', label: '80GB · 30 Hari', desc: 'Kuota jumbo tanpa batas', base: 153500, admin: 1500, price: 155000 }
  ]
};

const appState = {
  userName: 'Rayisha',
  fullName: 'Rayisha Azzahra',
  phone: '081234567890',
  userPin: '123456',
  kycVerified: false,
  kycDocs: { ktp: true, selfie: true },
  previousScreen: 'screen-dashboard',
  balance: 275000,
  totalExpense: 1245000,
  totalIncome: 1800000,
  otpDigits: ['1', '2'],
  pinDigits: [],
  pinFlow: {
    mode: 'login',
    tempPin: '',
    backScreen: 'screen-login',
    onSuccess: null
  },
  selectedTopupMethod: 'Transfer bank BCA',
  recordType: 'expense',
  activeActivityTab: 'Transaksi',
  transferMode: 'coin',
  transferRecipient: { name: 'Tafta Aurinnisa', phone: '+62 812 — 345' },
  pendingTransfer: { nominal: 50000, admin: 0, note: '-' },
  pendingAnomalyAction: null,
  withdrawChannel: 'Indomaret',
  selectedBill: { title: 'Listrik PLN', customerId: '54210089412', baseAmount: 128500, icon: 'zap' },
  digitalType: 'Pulsa',
  selectedDigitalItem: digitalCatalog.Pulsa[1],
  selectedActivity: null,
  activities: [
    { id: 'COIN001284', dateGroup: '20 Maret 2026', title: 'Transfer ke Tafta', subtitle: '08:35 · Sesama COIN', amount: -150000, admin: 0, icon: 'send', tab: 'Transaksi' },
    { id: 'COIN001283', dateGroup: '20 Maret 2026', title: 'Kopi Kenangan', subtitle: '09:41 · Bayar QRIS', amount: -28000, admin: 0, icon: 'coffee', tab: 'Transaksi' },
    { id: 'COIN001282', dateGroup: '20 Maret 2026', title: 'Top Up Saldo', subtitle: '09:10 · Transfer bank', amount: 100000, admin: 0, icon: 'plus-circle', tab: 'Transaksi' },
    { id: 'COIN001281', dateGroup: '19 Maret 2026', title: 'Internet Rumah', subtitle: '19:40 · Bayar tagihan', amount: -250000, admin: 1500, icon: 'wifi', tab: 'Transaksi' },
    { id: 'COIN001280', dateGroup: '19 Maret 2026', title: 'Kedai Rasa', subtitle: '12:08 · Bayar QRIS', amount: 0, admin: 0, icon: 'utensils', tab: 'Transaksi' },
    { id: 'COIN001279', dateGroup: '20 Maret 2026', title: 'Patungan Makan Siang', subtitle: 'Menunggu pembayaran dari Naya Putri', amount: 35000, admin: 0, icon: 'message-square-more', tab: 'Permintaan' },
    { id: 'COIN001278', dateGroup: '19 Maret 2026', title: '10GB · 7 Hari', subtitle: 'Telkomsel · Selesai', amount: -32000, admin: 1500, icon: 'smartphone', tab: 'Pesanan' }
  ],
  complaints: [
    {
      ticketId: 'COIN001',
      txId: 'COIN001284',
      issue: 'Saldo terpotong, transaksi belum diterima',
      step: 2
    }
  ]
};

function navigateTo(screenId) {
  const currentActive = document.querySelector('.screen.active');
  if (currentActive && currentActive.id !== screenId) {
    appState.previousScreen = currentActive.id;
  }

  document.querySelectorAll('.screen').forEach(sec => sec.classList.remove('active'));
  const target = document.getElementById(screenId);
  if (target) {
    target.classList.add('active');
    window.scrollTo(0, 0);
  }
  if (screenId === 'screen-aktivitas') filterActivities();
  if (screenId === 'screen-pulsa') renderDigitalCatalog();
  if (screenId === 'screen-bantuan') renderComplaints();
}

function historyBackLegal() {
  navigateTo(appState.previousScreen || 'screen-profil');
}

function formatRupiahUpper(amount) {
  return 'RP' + Number(amount).toLocaleString('id-ID');
}

function formatRupiahStandard(amount) {
  return 'Rp' + Math.abs(Number(amount)).toLocaleString('id-ID');
}

function getFormattedNow(withDot = false) {
  const now = new Date();
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const sep = withDot ? ' · ' : ' ';
  return `${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}${sep}${hh}:${mm}`;
}

function syncDashboardUI() {
  document.getElementById('dash-greeting').textContent = `Halo, ${appState.userName}!`;
  document.getElementById('dash-balance').textContent = formatRupiahUpper(appState.balance);
  document.getElementById('dash-insight-sub').textContent =
    `${formatRupiahStandard(appState.totalExpense)} terpakai (1 - 20 Nov)`;

  const profName = document.getElementById('profile-full-name');
  const profPhone = document.getElementById('profile-phone-display');
  if (profName) profName.textContent = appState.fullName;
  if (profPhone) profPhone.textContent = appState.phone;

  // Sync KYC Banner di Beranda & Profil
  const dashBanner = document.getElementById('dash-kyc-banner');
  const profBanner = document.getElementById('prof-kyc-banner');
  if (appState.kycVerified) {
    dashBanner?.classList.add('verified');
    document.getElementById('dash-kyc-title').textContent = 'Identitas Terverifikasi (KYC)';
    document.getElementById('dash-kyc-sub').textContent = 'Akun terverifikasi · Limit saldo Rp20.000.000';
    document.getElementById('dash-kyc-badge').textContent = 'Terverifikasi';
    document.getElementById('dash-kyc-icon').innerHTML = '<i data-lucide="shield-check"></i>';

    profBanner?.classList.add('verified');
    document.getElementById('prof-kyc-title').textContent = 'Akun sudah terverifikasi';
    document.getElementById('prof-kyc-sub').textContent = 'Identitas KTP & selfie telah diverifikasi';
    document.getElementById('prof-kyc-badge').textContent = 'Terverifikasi';
    document.getElementById('prof-kyc-icon').innerHTML = '<i data-lucide="shield-check"></i>';
  } else {
    dashBanner?.classList.remove('verified');
    document.getElementById('dash-kyc-title').textContent = 'Verifikasi Identitas (KYC)';
    document.getElementById('dash-kyc-sub').textContent = 'Belum terverifikasi · Lengkapi KTP & selfie';
    document.getElementById('dash-kyc-badge').textContent = 'Verifikasi';
    document.getElementById('dash-kyc-icon').innerHTML = '<i data-lucide="shield-alert"></i>';

    profBanner?.classList.remove('verified');
    document.getElementById('prof-kyc-title').textContent = 'Verifikasi akun kamu';
    document.getElementById('prof-kyc-sub').textContent = 'Lengkapi data KTP & selfie untuk keamanan akun';
    document.getElementById('prof-kyc-badge').textContent = 'Belum Verifikasi';
    document.getElementById('prof-kyc-icon').innerHTML = '<i data-lucide="shield-alert"></i>';
  }

  const expEl = document.getElementById('insight-total-expense');
  const incEl = document.getElementById('insight-total-income');
  const netEl = document.getElementById('insight-net-cashflow');
  const katExpEl = document.getElementById('kategori-total-expense');

  if (expEl) expEl.textContent = formatRupiahStandard(appState.totalExpense);
  if (incEl) incEl.textContent = formatRupiahStandard(appState.totalIncome);
  if (katExpEl) katExpEl.textContent = formatRupiahStandard(appState.totalExpense);
  if (netEl) {
    const net = appState.totalIncome - appState.totalExpense;
    netEl.textContent = (net >= 0 ? '+' : '-') + formatRupiahStandard(net);
  }
  lucide.createIcons();
}

function renderRecentActivities() {
  const container = document.getElementById('recent-list');
  if (!container) return;
  const recent = appState.activities.filter(a => a.tab === 'Transaksi').slice(0, 2);
  container.innerHTML = recent.map(act => `
    <div class="activity-card" style="margin-bottom: 8px;" onclick="openActivityDetail('${act.id}')">
      <div class="act-left">
        <div class="act-icon"><i data-lucide="${act.icon}"></i></div>
        <div>
          <h5>${act.title}</h5>
          <span>${act.subtitle}</span>
        </div>
      </div>
      <span class="act-amount">${act.amount === 0 ? 'Rp0' : (act.amount < 0 ? '-' : '+') + formatRupiahStandard(act.amount)}</span>
    </div>
  `).join('');
  lucide.createIcons();
}

function showTransactionSuccess({ txId, title, subtitle, merchant, amount, admin = 0 }) {
  document.getElementById('qris-status-txid').textContent = txId || 'COIN001290';
  document.getElementById('qris-status-title').textContent = title;
  document.getElementById('qris-status-subtitle').textContent = subtitle;
  document.getElementById('qris-status-merchant').textContent = merchant;
  document.getElementById('qris-status-amount').textContent = formatRupiahStandard(amount);
  document.getElementById('qris-status-admin').textContent = formatRupiahStandard(admin);
  document.getElementById('qris-status-total').textContent = formatRupiahStandard(amount + admin);
  document.getElementById('qris-status-date').textContent = getFormattedNow();
  navigateTo('screen-qris-status');
}

// =========================================
// KYC (VERIFIKASI IDENTITAS)
// =========================================
function openKycFlow() {
  document.getElementById('kyc-fullname').value = appState.fullName.toUpperCase();
  document.getElementById('kyc-form-status-text').textContent =
    appState.kycVerified ? 'Terverifikasi' : 'Belum Terverifikasi';
  document.getElementById('kyc-form-status-text').style.color =
    appState.kycVerified ? '#059669' : '#C41645';
  document.getElementById('btn-submit-kyc').textContent =
    appState.kycVerified ? 'Perbarui Data KYC' : 'Kirim Verifikasi KYC';
  navigateTo('screen-kyc');
}

function toggleKycDoc(docType) {
  appState.kycDocs[docType] = !appState.kycDocs[docType];
  const box = document.getElementById(`kyc-box-${docType}`);
  const status = document.getElementById(`kyc-${docType}-status`);
  if (appState.kycDocs[docType]) {
    box.classList.add('uploaded');
    status.textContent = docType === 'ktp' ? '✓ e-KTP_Rayisha.jpg' : '✓ Selfie_KYC.jpg';
  } else {
    box.classList.remove('uploaded');
    status.textContent = 'Ketuk untuk unggah simulasi';
  }
}

function submitKycVerification(event) {
  event.preventDefault();
  if (!appState.kycDocs.ktp || !appState.kycDocs.selfie) {
    alert('Silakan lengkapi unggahan simulasi foto e-KTP dan selfie terlebih dahulu.');
    return;
  }
  appState.kycVerified = true;
  syncDashboardUI();
  alert('Verifikasi identitas (KYC) berhasil! Status akun COIN kamu sekarang Terverifikasi.');
  navigateTo('screen-dashboard');
}

// =========================================
// PERINGATAN TRANSAKSI MENCURIGAKAN (ANOMALY ALERT)
// =========================================
function triggerAnomalyModal(descText, onApprove) {
  document.getElementById('anomaly-desc').textContent = descText;
  appState.pendingAnomalyAction = onApprove;
  document.getElementById('anomaly-modal').classList.add('open');
  lucide.createIcons();
}

function approveAnomalyTransaction() {
  document.getElementById('anomaly-modal').classList.remove('open');
  if (typeof appState.pendingAnomalyAction === 'function') {
    const fn = appState.pendingAnomalyAction;
    appState.pendingAnomalyAction = null;
    fn();
  }
}

function cancelAnomalyTransaction() {
  document.getElementById('anomaly-modal').classList.remove('open');
  appState.pendingAnomalyAction = null;
  alert('Transaksi dibatalkan demi keamanan akunmu.');
  navigateTo('screen-dashboard');
}

// =========================================
// MESIN KEAMANAN PIN (LANGSUNG EKSEKUSI PADA DIGIT KE-6)
// =========================================
function startPinFlow({ mode, title, subtitle, hint, backScreen, onSuccess }) {
  appState.pinDigits = [];
  appState.pinFlow = {
    mode,
    tempPin: mode === 'confirm' ? appState.pinFlow.tempPin : '',
    backScreen,
    onSuccess
  };

  document.getElementById('pin-title').textContent = title;
  document.getElementById('pin-subtitle').textContent = subtitle;
  document.getElementById('pin-hint-text').innerHTML = hint || `PIN aktif saat ini: <strong>${appState.userPin}</strong>`;

  renderPinDots();
  navigateTo('screen-pin');
}

function renderPinDots() {
  const dots = document.querySelectorAll('#pin-dots .pin-dot');
  dots.forEach((dot, idx) => {
    dot.classList.toggle('filled', idx < appState.pinDigits.length);
  });
}

function pressPin(digit) {
  if (appState.pinDigits.length < 6) {
    appState.pinDigits.push(digit);
    renderPinDots();
    if (appState.pinDigits.length === 6) {
      setTimeout(submitPin, 140);
    }
  }
}

function deletePin() {
  if (appState.pinDigits.length > 0) {
    appState.pinDigits.pop();
    renderPinDots();
  }
}

function cancelPinFlow() {
  navigateTo(appState.pinFlow.backScreen || 'screen-dashboard');
}

function submitPin() {
  const entered = appState.pinDigits.join('');
  if (entered.length < 6) return;

  const { mode, tempPin, onSuccess } = appState.pinFlow;

  if (mode === 'create') {
    appState.pinFlow.tempPin = entered;
    startPinFlow({
      mode: 'confirm',
      title: 'Konfirmasi PIN COIN',
      subtitle: 'Masukkan kembali 6 digit PIN baru kamu.',
      hint: 'Pastikan PIN sama dengan yang baru saja dibuat.',
      backScreen: 'screen-otp',
      onSuccess
    });
    return;
  }

  if (mode === 'confirm') {
    if (entered !== tempPin) {
      alert('Konfirmasi PIN tidak cocok! Silakan ulangi.');
      appState.pinDigits = [];
      renderPinDots();
      return;
    }
    appState.userPin = entered;
    if (typeof onSuccess === 'function') onSuccess();
    return;
  }

  if (entered !== appState.userPin) {
    alert(`PIN salah! (Gunakan PIN aktif: ${appState.userPin})`);
    appState.pinDigits = [];
    renderPinDots();
    return;
  }

  if (typeof onSuccess === 'function') onSuccess();
}

// =========================================
// LOGIN & REGISTER + OTP
// =========================================
function handleLogin(event) {
  event.preventDefault();
  const phoneInput = document.getElementById('login-phone').value.trim();
  if (phoneInput) appState.phone = phoneInput;

  startPinFlow({
    mode: 'login',
    title: 'Masukkan PIN COIN',
    subtitle: 'Masukkan 6 digit PIN untuk masuk ke akunmu.',
    hint: `PIN aktif saat ini: <strong>${appState.userPin}</strong>`,
    backScreen: 'screen-login',
    onSuccess: () => {
      syncDashboardUI();
      renderRecentActivities();
      navigateTo('screen-dashboard');
    }
  });
}

function handleRegister(event) {
  event.preventDefault();
  const nameInput = document.getElementById('reg-name').value.trim();
  const phoneInput = document.getElementById('reg-phone').value.trim();

  if (nameInput) {
    appState.userName = nameInput.split(' ')[0];
    appState.fullName = nameInput;
  }
  if (phoneInput) {
    appState.phone = phoneInput;
    document.getElementById('otp-subtitle').textContent =
      `Masukkan 6 digit kode untuk nomor ${phoneInput}`;
  }

  appState.otpDigits = [];
  renderOtpBoxes();
  navigateTo('screen-otp');
}

function renderOtpBoxes() {
  const boxes = document.querySelectorAll('#otp-boxes .otp-box');
  boxes.forEach((box, idx) => {
    box.textContent = appState.otpDigits[idx] || '';
    box.classList.toggle('current', idx === appState.otpDigits.length);
  });
}

function pressNum(digit) {
  if (appState.otpDigits.length < 6) {
    appState.otpDigits.push(digit);
    renderOtpBoxes();
  }
}

function deleteNum() {
  if (appState.otpDigits.length > 0) {
    appState.otpDigits.pop();
    renderOtpBoxes();
  }
}

function resendOtp() {
  appState.otpDigits = [];
  renderOtpBoxes();
  alert('Kode OTP baru telah dikirim!');
}

function verifyOtp() {
  if (appState.otpDigits.length < 6) {
    alert('Masukkan 6 digit kode OTP terlebih dahulu.');
    return;
  }
  startPinFlow({
    mode: 'create',
    title: 'Buat PIN COIN',
    subtitle: 'Buat 6 digit PIN untuk mengamankan transaksi.',
    hint: 'Masukkan 6 angka pilihanmu.',
    backScreen: 'screen-otp',
    onSuccess: () => {
      syncDashboardUI();
      renderRecentActivities();
      navigateTo('screen-dashboard');
    }
  });
}

// =========================================
// QRIS (SIMULASI KOPI KENANGAN -> RINCIAN -> PIN -> BERHASIL)
// =========================================
function toggleTorch() {
  document.getElementById('btn-torch').classList.toggle('active');
}

function openQrisConfirm() {
  navigateTo('screen-qris-confirm');
}

function processDemoQris() {
  const demoAmount = 28000;
  if (appState.balance < demoAmount) {
    alert('Saldo COIN tidak cukup! Silakan Top Up terlebih dahulu.');
    return;
  }

  startPinFlow({
    mode: 'pay',
    title: 'Konfirmasi Pembayaran QRIS',
    subtitle: 'Masukkan PIN untuk bayar Rp28.000 ke Kopi Kenangan.',
    backScreen: 'screen-qris-confirm',
    onSuccess: () => {
      const txId = 'COIN' + Math.floor(100000 + Math.random() * 900000);
      appState.balance -= demoAmount;
      appState.totalExpense += demoAmount;
      appState.activities.unshift({
        id: txId,
        dateGroup: '20 Maret 2026',
        title: 'Kopi Kenangan',
        subtitle: 'Baru saja · Bayar QRIS',
        amount: -demoAmount,
        admin: 0,
        icon: 'coffee',
        tab: 'Transaksi'
      });

      syncDashboardUI();
      renderRecentActivities();
      showTransactionSuccess({
        txId,
        title: 'Pembayaran Berhasil',
        subtitle: 'Pembayaran QRIS ke Kopi Kenangan selesai',
        merchant: 'Kopi Kenangan',
        amount: demoAmount,
        admin: 0
      });
    }
  });
}

// =========================================
// TOP UP (TANPA PIN)
// =========================================
function selectTopupMethod(el, title, subtitle) {
  document.querySelectorAll('#screen-topup-method .method-card').forEach(card => card.classList.remove('selected'));
  el.classList.add('selected');
  el.querySelector('input[type="radio"]').checked = true;
  appState.selectedTopupMethod = subtitle ? `${title} BCA` : title;
  document.getElementById('va-method-title').textContent = title;
  document.getElementById('va-method-sub').textContent = subtitle || title;
}

function copyVaNumber() {
  const vaText = document.getElementById('va-number').textContent;
  navigator.clipboard?.writeText(vaText.replace(/\s+/g, ''));
  alert(`Nomor VA ${vaText} berhasil disalin!`);
}

function confirmTopUp() {
  const topupAmount = 100000;
  const txId = 'COIN' + Math.floor(100000 + Math.random() * 900000);
  appState.balance += topupAmount;
  appState.activities.unshift({
    id: txId,
    dateGroup: '20 Maret 2026',
    title: 'Top Up Saldo',
    subtitle: 'Baru saja · Transfer bank',
    amount: topupAmount,
    admin: 0,
    icon: 'plus-circle',
    tab: 'Transaksi'
  });

  document.getElementById('topup-res-method').textContent = appState.selectedTopupMethod;
  document.getElementById('topup-res-balance').textContent = formatRupiahStandard(appState.balance);
  document.getElementById('topup-res-date').textContent = getFormattedNow();

  syncDashboardUI();
  renderRecentActivities();
  navigateTo('screen-topup-success');
}

// =========================================
// TAGIHAN (RINCIAN + RISIKO -> PIN -> BERHASIL)
// =========================================
function openBillDetail(title, customerId, baseAmount, iconName) {
  appState.selectedBill = { title, customerId, baseAmount, icon: iconName };
  const adminFee = 1500;
  const total = baseAmount + adminFee;

  document.getElementById('bill-det-title').textContent = title;
  document.getElementById('bill-det-sub').textContent = `Tagihan ${title}`;
  document.getElementById('bill-customer-id').value = customerId;
  document.getElementById('bill-det-holder').textContent = appState.fullName.toUpperCase();
  document.getElementById('bill-det-base').textContent = formatRupiahStandard(baseAmount);
  document.getElementById('bill-det-total').textContent = formatRupiahStandard(total);

  const iconBox = document.getElementById('bill-det-icon-box');
  iconBox.innerHTML = `<i data-lucide="${iconName}"></i>`;
  lucide.createIcons();

  navigateTo('screen-tagihan-detail');
}

function proceedPayBill() {
  const { title, baseAmount, icon } = appState.selectedBill;
  const adminFee = 1500;
  const total = baseAmount + adminFee;

  if (appState.balance < total) {
    alert('Saldo COIN tidak cukup untuk membayar tagihan ini!');
    return;
  }

  startPinFlow({
    mode: 'pay',
    title: 'Konfirmasi Bayar Tagihan',
    subtitle: `Masukkan PIN untuk bayar ${title} (${formatRupiahStandard(total)}).`,
    backScreen: 'screen-tagihan-detail',
    onSuccess: () => {
      const txId = 'COIN' + Math.floor(100000 + Math.random() * 900000);
      appState.balance -= total;
      appState.totalExpense += total;
      appState.activities.unshift({
        id: txId,
        dateGroup: '20 Maret 2026',
        title: title,
        subtitle: 'Baru saja · Bayar tagihan',
        amount: -total,
        admin: adminFee,
        icon: icon,
        tab: 'Transaksi'
      });

      syncDashboardUI();
      renderRecentActivities();
      showTransactionSuccess({
        txId,
        title: 'Tagihan Berhasil Dibayar',
        subtitle: `Pembayaran tagihan ${title} selesai`,
        merchant: title,
        amount: baseAmount,
        admin: adminFee
      });
    }
  });
}

// =========================================
// PULSA & PAKET DATA (PILIH KATALOG -> RINCIAN + RISIKO -> PIN -> BERHASIL)
// =========================================
function selectDigitalType(type) {
  appState.digitalType = type;
  document.getElementById('card-type-pulsa').classList.toggle('selected', type === 'Pulsa');
  document.getElementById('card-type-data').classList.toggle('selected', type === 'Paket data');
  document.getElementById('radio-pulsa').checked = type === 'Pulsa';
  document.getElementById('radio-data').checked = type === 'Paket data';

  appState.selectedDigitalItem = digitalCatalog[type][0];
  renderDigitalCatalog();
}

function renderDigitalCatalog() {
  const titleEl = document.getElementById('digital-catalog-title');
  const gridEl = document.getElementById('digital-product-grid');
  if (!gridEl) return;

  const list = digitalCatalog[appState.digitalType] || [];
  titleEl.textContent = appState.digitalType === 'Pulsa'
    ? 'Pilih Nominal Pulsa'
    : 'Pilih Paket Kuota Data';

  gridEl.innerHTML = list.map(item => `
    <div class="digital-item-card ${appState.selectedDigitalItem.id === item.id ? 'selected' : ''}"
         onclick="pickDigitalItem('${item.id}')">
      <h5>${item.label}</h5>
      <p>${item.desc}</p>
      <strong>${formatRupiahStandard(item.price)}</strong>
    </div>
  `).join('');
}

function pickDigitalItem(itemId) {
  const list = digitalCatalog[appState.digitalType];
  const found = list.find(i => i.id === itemId);
  if (found) {
    appState.selectedDigitalItem = found;
    renderDigitalCatalog();
  }
}

function goToDigitalCheckout() {
  const item = appState.selectedDigitalItem;
  document.getElementById('pulsa-phone').value = appState.phone || '+62 812 3456 7899';
  document.getElementById('dig-conf-type').textContent = appState.digitalType;
  document.getElementById('dig-conf-product').textContent = item.label;
  document.getElementById('dig-conf-base').textContent = formatRupiahStandard(item.base);
  document.getElementById('dig-conf-admin').textContent = formatRupiahStandard(item.admin);
  document.getElementById('dig-conf-total').textContent = formatRupiahStandard(item.price);
  navigateTo('screen-pulsa-confirm');
}

function payDigitalProduct() {
  const item = appState.selectedDigitalItem;
  const targetPhone = document.getElementById('pulsa-phone').value.trim() || appState.phone;

  if (appState.balance < item.price) {
    alert('Saldo COIN tidak cukup!');
    return;
  }

  startPinFlow({
    mode: 'pay',
    title: `Konfirmasi ${appState.digitalType}`,
    subtitle: `Masukkan PIN untuk beli ${item.label} (${formatRupiahStandard(item.price)}).`,
    backScreen: 'screen-pulsa-confirm',
    onSuccess: () => {
      const txId = 'COIN' + Math.floor(100000 + Math.random() * 900000);
      appState.balance -= item.price;
      appState.totalExpense += item.price;
      appState.activities.unshift({
        id: txId,
        dateGroup: '20 Maret 2026',
        title: item.label,
        subtitle: `Baru saja · ${targetPhone}`,
        amount: -item.price,
        admin: item.admin,
        icon: appState.digitalType === 'Pulsa' ? 'smartphone' : 'wifi',
        tab: 'Transaksi'
      });

      syncDashboardUI();
      renderRecentActivities();
      showTransactionSuccess({
        txId,
        title: 'Pembelian Berhasil',
        subtitle: `${item.label} untuk nomor ${targetPhone} berhasil`,
        merchant: `${item.label} (${targetPhone})`,
        amount: item.base,
        admin: item.admin
      });
    }
  });
}

// =========================================
// DETAIL TRANSAKSI, LAPORKAN KENDALA, & BANTUAN
// =========================================
function openActivityDetail(txId) {
  const act = appState.activities.find(a => a.id === txId);
  if (!act) return;
  appState.selectedActivity = act;

  document.getElementById('txd-amount').textContent = formatRupiahStandard(act.amount);
  document.getElementById('txd-status').textContent = 'Transaksi berhasil';
  document.getElementById('txd-id').textContent = act.id;
  document.getElementById('txd-title').textContent = act.title;
  document.getElementById('txd-sub').textContent = act.subtitle;
  document.getElementById('txd-admin').textContent = formatRupiahStandard(act.admin || 0);
  navigateTo('screen-tx-detail');
}

function openReportIssueForm() {
  const act = appState.selectedActivity;
  if (!act) return;
  document.getElementById('rep-txid').textContent = act.id;
  document.getElementById('rep-txtitle').textContent = `${act.title} (${formatRupiahStandard(act.amount)})`;
  navigateTo('screen-report-issue');
}

function submitIssueReport(event) {
  event.preventDefault();
  const act = appState.selectedActivity;
  const issue = document.getElementById('rep-category').value;
  const ticketNum = 'COIN00' + (appState.complaints.length + 1);

  appState.complaints.unshift({
    ticketId: ticketNum,
    txId: act ? act.id : 'COIN001284',
    issue,
    step: 1
  });

  alert(`Pengaduan #${ticketNum} berhasil dikirim! Kamu dapat memantau progresnya di halaman Bantuan & Pengaduan.`);
  navigateTo('screen-bantuan');
}

function openHelpCenter() {
  navigateTo('screen-bantuan');
}

function renderComplaints() {
  const container = document.getElementById('complaint-list-container');
  if (!container) return;

  container.innerHTML = appState.complaints.map(c => `
    <div class="complaint-card">
      <div class="complaint-head">
        <strong>Pengaduan #${c.ticketId}</strong>
        <span class="complaint-badge">${c.step === 3 ? 'Selesai' : (c.step === 2 ? 'Sedang ditinjau' : 'Laporan diterima')}</span>
      </div>
      <p style="font-size:12px; color:var(--text-muted); margin-bottom:12px;">ID Transaksi: ${c.txId}</p>
      <div class="stepper-list">
        <div class="stepper-row ${c.step >= 1 ? 'done' : ''}">
          <span class="step-dot">1</span>
          <span>${c.issue} — <strong>Laporan diterima</strong></span>
        </div>
        <div class="stepper-row ${c.step > 2 ? 'done' : (c.step === 2 ? 'active' : '')}">
          <span class="step-dot">2</span>
          <span>Sedang ditinjau oleh tim investigasi COIN</span>
        </div>
        <div class="stepper-row ${c.step === 3 ? 'done' : ''}">
          <span class="step-dot">3</span>
          <span>Pengaduan diselesaikan</span>
        </div>
      </div>
    </div>
  `).join('');
}

// =========================================
// INSIGHT, BUDGET, CATATAN, AKTIVITAS
// =========================================
function setRecordType(type) {
  appState.recordType = type;
  document.getElementById('pill-pengeluaran').classList.toggle('active', type === 'expense');
  document.getElementById('pill-pemasukan').classList.toggle('active', type === 'income');
}

function saveExternalTransaction(event) {
  event.preventDefault();
  const nominal = Number(document.getElementById('cat-nominal').value);
  const kategori = document.getElementById('cat-kategori').value;
  const remarks = document.getElementById('cat-remarks').value.trim() || kategori;
  const sumber = document.getElementById('cat-sumber').value.trim();

  if (appState.recordType === 'expense') {
    appState.totalExpense += nominal;
  } else {
    appState.totalIncome += nominal;
  }

  appState.activities.unshift({
    id: 'COIN' + Math.floor(100000 + Math.random() * 900000),
    dateGroup: '20 Maret 2026',
    title: remarks,
    subtitle: `Catatan · ${sumber}`,
    amount: appState.recordType === 'expense' ? -nominal : nominal,
    admin: 0,
    icon: appState.recordType === 'expense' ? 'utensils' : 'plus-circle',
    tab: 'Transaksi'
  });

  syncDashboardUI();
  renderRecentActivities();
  alert('Catatan transaksi berhasil disimpan ke Finance Insight!');
  navigateTo('screen-insight');
}

function addNewBudgetPrompt() {
  const catName = prompt('Masukkan nama kategori budget baru (misal: Hiburan):');
  if (!catName) return;
  const limitStr = prompt(`Masukkan batas budget bulanan untuk ${catName} (contoh: 200000):`, '200000');
  const limitNum = Number(limitStr) || 200000;

  const container = document.getElementById('budget-list-container');
  const newItem = document.createElement('div');
  newItem.className = 'budget-item';
  newItem.innerHTML = `
    <div class="budget-row-top">
      <strong>${catName}</strong>
      <strong>0%</strong>
    </div>
    <div class="progress-track">
      <div class="progress-fill" style="width: 4%;"></div>
    </div>
    <span class="budget-detail">Rp0 dari ${formatRupiahStandard(limitNum)}</span>
  `;
  container.appendChild(newItem);
}

function switchActivityTab(btn, tabName) {
  document.querySelectorAll('#screen-aktivitas .act-tab-pill').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  appState.activeActivityTab = tabName;
  filterActivities();
}

function filterActivities() {
  const container = document.getElementById('full-activity-container');
  if (!container) return;

  const keyword = (document.getElementById('search-activity-input')?.value || '').toLowerCase();
  const filtered = appState.activities.filter(item =>
    item.tab === appState.activeActivityTab &&
    (item.title.toLowerCase().includes(keyword) || item.subtitle.toLowerCase().includes(keyword))
  );

  if (filtered.length === 0) {
    container.innerHTML = `<p style="text-align:center; color:#8E787A; font-size:13px; margin-top:24px;">Belum ada data pada tab ${appState.activeActivityTab}.</p>`;
    return;
  }

  const groups = {};
  filtered.forEach(item => {
    if (!groups[item.dateGroup]) groups[item.dateGroup] = [];
    groups[item.dateGroup].push(item);
  });

  container.innerHTML = Object.keys(groups).map(dateTitle => `
    <h4 class="date-group-title">${dateTitle}</h4>
    <div class="grouped-act-box">
      ${groups[dateTitle].map(act => `
        <div class="grouped-act-item" onclick="openActivityDetail('${act.id}')">
          <div class="act-left">
            <div class="act-icon"><i data-lucide="${act.icon}"></i></div>
            <div>
              <h5>${act.title}</h5>
              <span>${act.subtitle}</span>
            </div>
          </div>
          <span class="act-amount">${act.amount === 0 ? 'Rp0' : (act.amount < 0 ? '-' : '+') + formatRupiahStandard(act.amount)}</span>
        </div>
      `).join('')}
    </div>
  `).join('');

  lucide.createIcons();
}

// =========================================
// TRANSFER (NOMINAL -> RINCIAN + RISIKO -> DETEKSI ANOMALI -> PIN -> BERHASIL)
// =========================================
function setTransferMode(mode) {
  appState.transferMode = mode;
  document.getElementById('tf-mode-coin').classList.toggle('active', mode === 'coin');
  document.getElementById('tf-mode-bank').classList.toggle('active', mode === 'bank');
}

function selectRecipient(el, name, phone) {
  document.querySelectorAll('#contact-list .method-card').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  el.querySelector('input[type="radio"]').checked = true;
  appState.transferRecipient = { name, phone };
}

function filterContacts() {
  const kw = document.getElementById('tf-search-contact').value.toLowerCase();
  document.querySelectorAll('#contact-list .method-card').forEach(card => {
    card.style.display = card.textContent.toLowerCase().includes(kw) ? 'flex' : 'none';
  });
}

function goToTransferNominal() {
  document.getElementById('tf2-name').textContent = appState.transferRecipient.name;
  document.getElementById('tf2-phone').textContent = appState.transferRecipient.phone;
  navigateTo('screen-transfer-amount');
}

function goToTransferReview(event) {
  event.preventDefault();
  const nominal = Number(document.getElementById('tf2-nominal').value);
  const note = document.getElementById('tf2-note').value.trim() || '-';
  const adminFee = appState.transferMode === 'bank' ? 2500 : 0;
  const total = nominal + adminFee;

  if (appState.balance < total) {
    alert('Saldo COIN tidak mencukupi untuk nominal + biaya admin ini!');
    return;
  }

  appState.pendingTransfer = { nominal, admin: adminFee, note };

  document.getElementById('tfrev-name').textContent = appState.transferRecipient.name;
  document.getElementById('tfrev-phone').textContent = appState.transferRecipient.phone;
  document.getElementById('tfrev-method').textContent =
    appState.transferMode === 'bank' ? 'Transfer ke Rekening Bank' : 'Sesama Pengguna COIN';
  document.getElementById('tfrev-nominal').textContent = formatRupiahStandard(nominal);
  document.getElementById('tfrev-admin').textContent = formatRupiahStandard(adminFee);
  document.getElementById('tfrev-note').textContent = note;
  document.getElementById('tfrev-total').textContent = formatRupiahStandard(total);

  navigateTo('screen-transfer-review');
}

function confirmTransferBeforePin() {
  const { nominal, admin } = appState.pendingTransfer;
  const total = nominal + admin;

  const proceedToPin = () => {
    const formattedNom = formatRupiahStandard(nominal);
    const formattedTotal = formatRupiahStandard(total);

    startPinFlow({
      mode: 'pay',
      title: 'Konfirmasi Transfer',
      subtitle: `Masukkan PIN untuk transfer ${formattedTotal} ke ${appState.transferRecipient.name}.`,
      backScreen: 'screen-transfer-review',
      onSuccess: () => {
        const txId = 'COIN' + Math.floor(100000 + Math.random() * 900000);
        appState.balance -= total;
        appState.totalExpense += total;

        appState.activities.unshift({
          id: txId,
          dateGroup: '20 Maret 2026',
          title: `Transfer ke ${appState.transferRecipient.name.split(' ')[0]}`,
          subtitle: appState.transferMode === 'bank' ? 'Baru saja · Transfer Bank' : 'Baru saja · Sesama COIN',
          amount: -total,
          admin,
          icon: 'send',
          tab: 'Transaksi'
        });

        document.getElementById('tf-res-amount').textContent = formattedNom;
        document.getElementById('tf-res-date').textContent = getFormattedNow(true);
        document.getElementById('tf-res-name').textContent = appState.transferRecipient.name;
        document.getElementById('tf-res-phone').textContent = appState.transferRecipient.phone;
        document.getElementById('tf-res-nom-sub').textContent = formattedNom;
        document.getElementById('tf-res-admin').textContent = formatRupiahStandard(admin);
        document.getElementById('tf-res-total').textContent = formattedTotal;
        document.getElementById('tf-res-ref').textContent = txId;

        syncDashboardUI();
        renderRecentActivities();
        navigateTo('screen-transfer-success');
      }
    });
  };

  // Deteksi anomali jika transfer >= Rp200.000
  if (nominal >= 200000) {
    triggerAnomalyModal(
      `Kamu akan mengirim ${formatRupiahStandard(total)} ke ${appState.transferRecipient.name}. Pastikan transaksi ini benar-benar kamu lakukan sebelum melanjutkan.`,
      proceedToPin
    );
  } else {
    proceedToPin();
  }
}

function submitRequestMoney(event) {
  event.preventDefault();
  const fromStr = document.getElementById('req-from').value.split('·')[0].trim();
  const nominal = Number(document.getElementById('req-nominal').value);
  const note = document.getElementById('req-note').value.trim();

  appState.activities.unshift({
    id: 'COIN' + Math.floor(100000 + Math.random() * 900000),
    dateGroup: '20 Maret 2026',
    title: note,
    subtitle: `Menunggu pembayaran dari ${fromStr}`,
    amount: nominal,
    admin: 0,
    icon: 'message-square-more',
    tab: 'Permintaan'
  });

  alert(`Permintaan uang ${formatRupiahStandard(nominal)} berhasil dikirim ke ${fromStr}!`);
  navigateTo('screen-aktivitas');
}

function selectWithdrawChannel(el, channelName) {
  document.querySelectorAll('.compact-radio-row').forEach(r => r.classList.remove('selected'));
  el.classList.add('selected');
  el.querySelector('input[type="radio"]').checked = true;
  appState.withdrawChannel = channelName;
  document.getElementById('wd-channel-badge').textContent = channelName;
  document.getElementById('wd-channel-title').textContent = channelName;
}

function setWithdrawPreset(btn, amount) {
  document.querySelectorAll('#screen-tarik-tunai-nominal .act-tab-pill').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('wd-nominal-input').value = amount;
  updateWithdrawSummary();
}

function updateWithdrawSummary() {
  const nom = Number(document.getElementById('wd-nominal-input').value) || 0;
  document.getElementById('wd-base-amount').textContent = formatRupiahStandard(nom);
  document.getElementById('wd-total-deduct').textContent = formatRupiahStandard(nom + 2000);
}

function confirmWithdraw() {
  const nom = Number(document.getElementById('wd-nominal-input').value) || 50000;
  const totalDeduct = nom + 2000;

  if (appState.balance < totalDeduct) {
    alert('Saldo COIN tidak mencukupi untuk penarikan ini!');
    return;
  }

  startPinFlow({
    mode: 'pay',
    title: 'Konfirmasi Tarik Tunai',
    subtitle: `Masukkan PIN untuk tarik tunai ${formatRupiahStandard(nom)} di ${appState.withdrawChannel}.`,
    backScreen: 'screen-tarik-tunai-nominal',
    onSuccess: () => {
      const txId = 'COIN' + Math.floor(100000 + Math.random() * 900000);
      appState.balance -= totalDeduct;
      appState.activities.unshift({
        id: txId,
        dateGroup: '20 Maret 2026',
        title: `Tarik Tunai ${appState.withdrawChannel}`,
        subtitle: 'Baru saja · Kode Token #884120',
        amount: -totalDeduct,
        admin: 2000,
        icon: 'wallet-cards',
        tab: 'Transaksi'
      });

      syncDashboardUI();
      renderRecentActivities();
      showTransactionSuccess({
        txId,
        title: 'Tarik Tunai Berhasil',
        subtitle: `Kode Token #884120 untuk ${appState.withdrawChannel} aktif`,
        merchant: `Tarik Tunai ${appState.withdrawChannel}`,
        amount: nom,
        admin: 2000
      });
    }
  });
}

function openFeature(featureName) {
  const routes = {
    'Beranda': 'screen-dashboard',
    'QRIS': 'screen-qris',
    'Isi Saldo': 'screen-topup-method',
    'Finance Insight': 'screen-insight',
    'Aktivitas': 'screen-aktivitas',
    'Transfer': 'screen-transfer',
    'Minta Uang': 'screen-minta-uang',
    'Tagihan': 'screen-tagihan',
    'Pulsa & Data': 'screen-pulsa',
    'Tarik Tunai': 'screen-tarik-tunai',
    'Semua Fitur': 'screen-semua-fitur',
    'Profil': 'screen-profil',
    'Promo': 'screen-promo'
  };

  if (routes[featureName]) {
    navigateTo(routes[featureName]);
  }
}

syncDashboardUI();
renderRecentActivities();
renderDigitalCatalog();
renderComplaints();
