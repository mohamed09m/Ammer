// ================================================================
// منصة عمّر - المنطق التفاعلي
// ================================================================

// بيانات الفئات (6 عناصر وهمية لكل فئة)
const data = {
  companies: [
    { name: "شركة البنيان", role: "مقاولات عامة", info: "خبرة 15 سنة في بناء الأبراج" },
    { name: "مؤسسة الركن", role: "ترميم وصيانة", info: "متخصصون في ترميم المباني الأثرية" },
    { name: "مجموعة الصفوة", role: "إنشاءات", info: "مشاريع كبرى في دمشق وحلب" },
    { name: "شركة النهضة", role: "مقاولات", info: "بناء مصانع وهياكل خرسانية" },
    { name: "مؤسسة العمران", role: "تشطيبات", info: "ديكورات داخلية وتشطيبات فاخرة" },
    { name: "شركة الواحة", role: "بنية تحتية", info: "شبكات مياه وصرف صحي" }
  ],
  engineers: [
    { name: "م. خالد الأحمد", role: "مدني", info: "خبرة 10 سنوات، إشراف على مشاريع كبرى" },
    { name: "م. سهام الخطيب", role: "عمارة", info: "تصميم داخلي وواجهات زجاجية" },
    { name: "م. نادر الشيخ", role: "كهرباء", info: "تمديدات كهربائية للمباني الصناعية" },
    { name: "م. ريم الجندي", role: "ميكانيك", info: "أنظمة تكييف وتهوية" },
    { name: "م. عماد الحلبي", role: "مدني", info: "حسابات إنشائية وجسور" },
    { name: "م. فاطمة علوش", role: "عمارة", info: "إشراف على ترميم أسواق قديمة" }
  ],
  technicians: [
    { name: "أبو رامي", role: "سباك", info: "تمديدات صحية وغاز منزلي" },
    { name: "محمود التركي", role: "كهربائي", info: "لوحات توزيع وعدادات" },
    { name: "سامر النجار", role: "نجار", info: "أبواب وشبابيك خشبية" },
    { name: "حسن الحداد", role: "حداد", info: "بوابات حديد وسلالم" },
    { name: "مصطفى البلاط", role: "مبلط", info: "سيراميك ورخام وبورسلان" },
    { name: "أبو أحمد", role: "عامل بناء", info: "طوبار ولياسة وخبرة 20 سنة" }
  ],
  suppliers: [
    { name: "مستودع السعد", role: "إسمنت وحديد", info: "أسعار جملة لمواد البناء" },
    { name: "شركة الأنوار", role: "دهانات", info: "جميع أنواع الدهانات والديكورات" },
    { name: "مؤسسة الصخرة", role: "بحص ورمل", info: "توريد لمواقع العمل مباشرة" },
    { name: "متجر البدر", role: "أدوات صحية", info: "خلاطات وأطقم حمامات" },
    { name: "مستودع الوفاء", role: "أخشاب", info: "خشب شوح وسويد وتدوير" },
    { name: "شركة الضياء", role: "كهربائيات", info: "أسلاك وقواطع ومفاتيح" }
  ],
  lessors: [
    { name: "مكتب الفارس", role: "حفارات", info: "حفارات 5-20 طن مع سائق" },
    { name: "أبو عدنان", role: "رافعات", info: "رافعات شوكية وكرينات" },
    { name: "شركة الإنجاز", role: "خلاطات", info: "خلاطات خرسانة مركزية" },
    { name: "مكتب السرعة", role: "شاحنات", info: "نقل مواد وردميات" },
    { name: "مؤسسة القوة", role: "مولدات", info: "مولدات كهرباء للإيجار" },
    { name: "أبو كريم", role: "معدات خفيفة", info: "هزازات وروافع صغيرة" }
  ],
  trainers: [
    { name: "م. أيمن شحادة", role: "تدريب مهندسين", info: "دورات إدارة مشاريع (PMP)" },
    { name: "د. سمر الخطيب", role: "سلامة مهنية", info: "شهادات OSHA معتمدة" },
    { name: "أ. محمد نور", role: "حرف يدوية", info: "تدريب على التبليط واللياسة" },
    { name: "م. هالة عزت", role: "برامج BIM", info: "نمذجة معلومات البناء" },
    { name: "أ. ياسر العقاد", role: "تشغيل آليات", info: "قيادة حفارات ورافعات" },
    { name: "د. رانيا السيد", role: "إدارة جودة", info: "نظم إدارة الجودة في البناء" }
  ]
};

// ========== دوال العرض ==========

/** عرض الصفحة الرئيسية */
function showHome() {
  setActiveLink(null);
  document.getElementById('mainContent').innerHTML = `
    <section class="hero-section">
      <h1>مرحباً بك في منصة عَمِّر</h1>
      <p class="hero-desc">أول محرك تشبيك ذكي لقطاع الإعمار في سوريا. نربط بين العملاء، المقاولين، المهندسين، الفنيين، الموردين، مؤجري الآليات، والمدربين في منظومة واحدة متكاملة.</p>
      <div class="hero-stats">
        <div class="stat-item"><div class="stat-number">7</div><div class="stat-label">فئات مترابطة</div></div>
        <div class="stat-item"><div class="stat-number">100%</div><div class="stat-label">ملاءمة ذكية</div></div>
        <div class="stat-item"><div class="stat-number">24/7</div><div class="stat-label">دعم متواصل</div></div>
      </div>
    </section>
    <section class="announcement-card">
      <div class="announcement-icon"><i class="fas fa-hand-holding-heart"></i></div>
      <div class="announcement-text">
        <h3>📢 انضم إلى شبكة عَمِّر اليوم</h3>
        <p>هل أنت شركة مقاولات، مهندس، مورد مواد بناء، أو مؤجر آليات؟ سجّل الآن لتصلك فرص المشاريع والعملاء المحتملين مباشرةً. املأ النموذج أدناه لتبدأ رحلتك معنا.</p>
        <button class="btn-announce" onclick="scrollToForm()"><i class="fas fa-user-plus"></i> انضم إلينا</button>
      </div>
    </section>
    <section class="features-grid">
      <div class="feature-card"><i class="fas fa-brain"></i><h4>محرك تشبيك ذكي</h4><p>خوارزميات تطابق احتياجاتك مع الكفاءات الأنسب.</p></div>
      <div class="feature-card"><i class="fas fa-store-alt"></i><h4>متجر B2B</h4><p>شراء مواد البناء بأسعار مناسبة.</p></div>
      <div class="feature-card"><i class="fas fa-shield-alt"></i><h4>نظام ضمان</h4><p>مدفوعات آمنة.</p></div>
      <div class="feature-card"><i class="fas fa-graduation-cap"></i><h4>أكاديمية عمّر (قريباً)</h4><p>برامج تدريبية معتمدة.</p></div>
    </section>
    <section class="how-it-works">
      <h3>كيف تعمل المنصة؟</h3>
      <div class="steps">
        <div class="step"><div class="step-number">1</div><h4>أنشئ حسابك</h4><p>سجل واختر دورك</p></div>
        <div class="step"><div class="step-number">2</div><h4>انشر فرصتك</h4><p>أضف تفاصيل المشروع</p></div>
        <div class="step"><div class="step-number">3</div><h4>استلم المرشحين</h4><p>قائمة ذكية بأفضل 5</p></div>
        <div class="step"><div class="step-number">4</div><h4>نفذ وتابع</h4><p>لوحة تحكم شفافة</p></div>
      </div>
    </section>
    <!-- فورم التسجيل -->
    <section class="registration-form" id="registrationForm">
      <h3 class="form-title">📝 سجّل بياناتك</h3>
      <p class="form-subtitle">املأ الحقول أدناه لتنضم إلى منصة عَمِّر وتصلك الفرص المناسبة</p>
      <div class="form-grid">
        <div class="form-group">
          <label for="fullName">الاسم الكامل</label>
          <input type="text" id="fullName" placeholder="أدخل اسمك أو اسم شركتك" required>
        </div>
        <div class="form-group">
          <label for="userCategory">الفئة</label>
          <select id="userCategory" required>
            <option value="">اختر الفئة...</option>
            <option value="company">شركة مقاولات</option>
            <option value="engineer">مهندس</option>
            <option value="supplier">مورد مواد بناء</option>
            <option value="lessor">مؤجر آليات</option>
          </select>
        </div>
        <div class="form-group">
          <label for="location">الموقع</label>
          <input type="text" id="location" placeholder="المدينة أو المنطقة" required>
        </div>
        <div class="form-group">
          <label for="phone">رقم الهاتف</label>
          <input type="tel" id="phone" placeholder="09xxxxxxxx" required>
        </div>
      </div>
      <button class="btn-submit" onclick="submitForm()">
        <i class="fas fa-paper-plane"></i> إرسال التسجيل
      </button>
      <div class="success-message" id="successMessage">
        ✅ تم التسجيل بنجاح! سنتواصل معك قريباً.
      </div>
    </section>
    <footer>منصة عمّر · البوصلة الرقمية لإعادة إعمار سوريا</footer>
  `;
}

/** التمرير إلى فورم التسجيل */
function scrollToForm() {
  setTimeout(() => {
    const form = document.getElementById('registrationForm');
    if (form) {
      form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, 100);
}

/** معالجة إرسال الفورم */
function submitForm() {
  const name = document.getElementById('fullName').value.trim();
  const category = document.getElementById('userCategory').value;
  const location = document.getElementById('location').value.trim();
  const phone = document.getElementById('phone').value.trim();

  if (!name || !category || !location || !phone) {
    alert('الرجاء ملء جميع الحقول المطلوبة.');
    return;
  }

  // هنا يمكن إرسال البيانات إلى الخادم مستقبلاً
  console.log('بيانات التسجيل:', { name, category, location, phone });

  // إظهار رسالة النجاح
  const msg = document.getElementById('successMessage');
  msg.style.display = 'block';

  // إفراغ الحقول
  document.getElementById('fullName').value = '';
  document.getElementById('userCategory').value = '';
  document.getElementById('location').value = '';
  document.getElementById('phone').value = '';

  // إخفاء الرسالة بعد 4 ثوانٍ
  setTimeout(() => {
    msg.style.display = 'none';
  }, 4000);
}

/** عرض صفحة فئة معينة */
function showCategory(categoryKey) {
  setActiveLink(categoryKey);
  const items = data[categoryKey] || [];
  const titles = {
    companies: 'شركات المقاولات',
    engineers: 'المهندسين',
    technicians: 'الفنيين والحرفيين',
    suppliers: 'موردي المواد',
    lessors: 'مؤجري الآليات',
    trainers: 'المشرفين والمدربين'
  };
  const title = titles[categoryKey] || categoryKey;

  let cardsHTML = items.map(item => `
    <div class="worker-card">
      <div class="worker-name">${item.name}</div>
      <div class="worker-role">${item.role}</div>
      <div class="worker-info">${item.info}</div>
      <div class="card-actions">
        <button class="request-btn" onclick="requestItem('${item.name}', '${item.role}')">
          <i class="fas fa-handshake"></i> طلب
        </button>
        <button class="profile-btn" onclick="showProfile('${item.name}', '${item.role}', '${item.info}')">
          <i class="fas fa-id-card"></i> الملف الشخصي
        </button>
      </div>
    </div>
  `).join('');

  document.getElementById('mainContent').innerHTML = `
    <div class="category-page">
      <div class="category-header">
        <button class="back-btn" onclick="showHome()"><i class="fas fa-arrow-right"></i> العودة للرئيسية</button>
        <h2 style="color:var(--gold); font-weight:700;">${title}</h2>
      </div>
      <div class="workers-grid">${cardsHTML}</div>
    </div>
  `;
}

/** تعيين الرابط النشط في الشريط الجانبي */
function setActiveLink(categoryKey) {
  document.querySelectorAll('.nav-category').forEach(link => link.classList.remove('active'));
  if (categoryKey) {
    const links = document.querySelectorAll('.nav-category');
    const indexMap = { companies: 1, engineers: 2, technicians: 3, suppliers: 4, lessors: 5, trainers: 6 };
    const idx = indexMap[categoryKey];
    if (idx !== undefined && links[idx]) links[idx].classList.add('active');
  } else {
    document.querySelector('.nav-category:first-child').classList.add('active');
  }
  if (window.innerWidth <= 768) {
    document.querySelector('.sidebar').classList.remove('open');
  }
}

/** طلب عنصر */
function requestItem(name, role) {
  alert(`تم إرسال طلب إلى ${name} (${role}) بنجاح! سيتواصل معك قريباً.`);
}

/** عرض الملف الشخصي */
function showProfile(name, role, info) {
  alert(`الملف الشخصي لـ ${name}\nالدور: ${role}\nنبذة: ${info}\n\n(سيتم تطوير صفحة بروفايل متكاملة قريباً)`);
}

// ========== أحداث إضافية ==========
document.addEventListener('click', function(e) {
  const sidebar = document.querySelector('.sidebar');
  const menuBtn = document.querySelector('.mobile-menu-btn');
  if (window.innerWidth <= 768) {
    if (!sidebar.contains(e.target) && !menuBtn.contains(e.target)) {
      sidebar.classList.remove('open');
    }
  }
});

// عرض الصفحة الرئيسية عند التحميل
showHome();