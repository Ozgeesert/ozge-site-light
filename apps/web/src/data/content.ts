import type { Lang, LocalizedContent } from '../types';

/**
 * The full site content, authored in both languages and sourced directly
 * from Özge's English and Turkish CVs. This is the single source of truth
 * for what renders — the TR ⇄ EN toggle just swaps which entry is read,
 * so the page is always complete and works with no backend.
 */
export const content: Record<Lang, LocalizedContent> = {
  en: {
    profile: {
      name: 'Özge Büyüktorun',
      role: 'Senior Software QA & Test Automation Engineer · SDET',
      lead:
        'I design the test automation that lets teams ship fast and sleep at night — scalable frameworks across web UI, APIs, and embedded systems, wired straight into CI/CD and now sharpened with AI.',
      location: 'Ankara, Türkiye',
      mode: 'Remote / Hybrid',
      email: 'ozgebuyuktorun@outlook.com',
      linkedin: 'https://linkedin.com/in/ozgebuyuktorun1',
      english: 'B2–C1',
      degree: 'Biomedical Eng.',
      cv: '/Ozge_Buyuktorun_CV_EN.pdf',
    },
    topbarStatus: 'available for work',
    nav: { about: 'about', results: 'impact', skills: 'skills', work: 'experience', contact: 'contact' },
    hero: {
      eyebrow: 'qa-suite / ozge-buyuktorun — main',
      ctaCv: 'Download CV',
      ctaContact: 'Get in touch',
      ctaLinkedin: 'LinkedIn',
      checklist: [
        '~10 yrs engineering · 6+ yrs in QA',
        'Playwright · TypeScript · Cypress',
        'web UI · API · embedded systems',
        'AI-assisted testing · CI/CD',
      ],
      buildPassed: 'BUILD PASSED — 0 blockers, ready to ship',
      portraitBadge: 'Available for work',
      signature: 'Quality, with a human signature.',
    },
    about: {
      head: { id: 'TST-001', title: 'Profile', note: "describe('background')" },
      paragraphs: [
        "Nearly a decade in engineering, and **six-plus years** turning fragile release processes into reliable, automated ones — across IT platforms, medical devices, and defense avionics.",
        "I build test architecture from scratch and wire it into the pipeline: scalable frameworks for web UI, APIs, and embedded systems. Right now I'm doing exactly that **remotely for Germany-based teams through Toptal.**",
        "My focus today: **AI-powered testing**, MCP-based automation agents, and shift-left strategies that move quality earlier — without losing the human judgment that good testing depends on.",
      ],
      meta: [
        ['role', 'SDET · QA Architect'],
        ['based', 'Ankara, Türkiye'],
        ['mode', 'Remote / Hybrid'],
        ['degree', 'Biomedical Eng.'],
        ['english', 'B2–C1'],
        ['turkish', 'Native'],
      ],
    },
    results: {
      head: { id: 'TST-002', title: 'Assertions that held up', note: 'expect(career).toPass()' },
      stats: [
        { id: 's1', tag: 'PASS · coverage', value: '40% → 85%', desc: 'Test coverage rebuilt from the ground up.', source: 'CyanGate · OneTeg' },
        { id: 's2', tag: 'PASS · defects', value: '−60%', desc: 'Critical defects reduced through earlier, automated detection.', source: 'regression + nightly builds' },
        { id: 's3', tag: 'PASS · load', value: '500,000', desc: 'Concurrent users load-tested with Apache JMeter.', source: 'Lotec' },
        { id: 's4', tag: 'PASS · velocity', value: '~40%', desc: 'Less time on repetitive scripting via AI-assisted generation.', source: 'Copilot + Claude' },
      ],
    },
    skills: {
      head: { id: 'TST-003', title: 'Toolchain', note: 'import { ... }' },
      groups: [
        { id: 'g1', heading: 'Test Automation & QA', skills: [
          { name: 'Playwright', key: true }, { name: 'TypeScript', key: false }, { name: 'Cypress', key: false },
          { name: 'Selenium', key: false }, { name: 'Cucumber / BDD', key: false }, { name: 'PyTest', key: false },
          { name: 'JMeter', key: false }, { name: 'K6', key: false } ] },
        { id: 'g2', heading: 'AI-Powered Testing', skills: [
          { name: 'GitHub Copilot', key: true }, { name: 'Claude AI', key: true }, { name: 'Self-Healing Tests', key: false },
          { name: 'Visual AI (Applitools)', key: false }, { name: 'Prompt Engineering', key: false },
          { name: 'MCP Agents', key: true }, { name: 'Synthetic Data', key: false } ] },
        { id: 'g3', heading: 'Backend & Architecture', skills: [
          { name: 'Node.js', key: false }, { name: 'NestJS', key: false }, { name: 'Express', key: false },
          { name: 'PostgreSQL', key: false }, { name: 'MongoDB', key: false }, { name: 'Redis', key: false },
          { name: 'Kafka', key: false }, { name: 'Microservices', key: true } ] },
        { id: 'g4', heading: 'DevOps & Cloud', skills: [
          { name: 'Jenkins', key: false }, { name: 'GitLab CI', key: false }, { name: 'Azure DevOps', key: false },
          { name: 'Docker', key: true }, { name: 'Kubernetes', key: false }, { name: 'AWS', key: true },
          { name: 'Git / Bitbucket', key: false } ] },
      ],
    },
    experience: {
      head: { id: 'TST-004', title: 'Run history', note: 'git log --oneline' },
      nowLabel: 'live',
      jobs: [
        { id: 'e1', period: 'Aug 2025 — Present', role: 'Senior QA Automation Engineer', org: 'Toptal · remote, Germany-based clients', live: true, highlights: [
          'Architecting end-to-end automation strategy for large-scale international software.',
          'Running automated tests and testing agents in CI via MCP (Model Context Protocol) systems.',
          'Scalable Playwright + TypeScript frameworks for high-performance web apps.' ] },
        { id: 'e2', period: 'Jun 2025 — Aug 2025', role: 'Senior QA Automation Engineer', org: 'BilgeAdam Technology · PTT Information Technologies', live: false, highlights: [
          'Manual + automation testing on PTT Card MYS and TR Card projects.',
          'BDD/Gherkin automation in Selenium & Java; JMeter load tests; Postman API integration.',
          'AI-assisted: ~40% less repetitive scripting with Copilot & Claude.' ] },
        { id: 'e3', period: 'Oct 2023 — Mar 2025', role: 'Senior QA Automation Engineer', org: 'CyanGate · OneTeg (DAM & PIM)', live: false, highlights: [
          'Built the Playwright (Node.js) automation repo from scratch — Smoke, Regression, E2E.',
          'Lifted test coverage 40% → 85% and cut critical defects by 60%.',
          'CI/CD-integrated frameworks (Jenkins, Bitbucket) with Allure reporting and mock APIs.' ] },
        { id: 'e4', period: 'Apr 2023 — Aug 2023', role: 'QA Automation Engineer', org: 'Meva Avionics · Baykar Technology', live: false, highlights: [
          'Founding test team — automation for UAV cockpit embedded software, built from scratch.',
          'Python with QT / Tkinter; USB, Ethernet, RS232/422/485, CAN protocols.',
          'STM32 (ARM Cortex-M) & TI Sitara; UART/SPI/I2C data-integrity analysis.' ] },
        { id: 'e5', period: 'Feb 2022 — Jan 2023', role: 'QA Automation Engineer', org: 'Lotec', live: false, highlights: [
          'E2E, Regression & Smoke automation with Selenium WebDriver (Python).',
          'Load-tested for 500,000 concurrent users with Apache JMeter.',
          'REST, GraphQL & WebSocket API testing on AWS microservice architecture.' ] },
        { id: 'e6', period: 'Feb 2020 — Jan 2022', role: 'Senior Medical QA Specialist · Team Lead', org: 'Proted · Prosthetics & Orthotics', live: false, highlights: [
          'Led all Quality Engineers and Test Technicians.',
          'Compliance with ISO 13485, MDR/745, ISO 9001 & ISO 14001.',
          'Managed MDR technical files, risk analysis and device licensing.' ] },
        { id: 'e7', period: 'Jan 2018 — Feb 2020', role: 'Full-Time Parenting', org: 'A conscious career break', live: false, soft: true, highlights: [
          'Stepped away after the birth of my first son to focus on his early years — then returned to engineering with renewed energy.' ] },
        { id: 'e8', period: '2014 — 2018', role: 'Medical QA & Electrical Safety Specialist', org: 'ELDAS Test Lab · Okuman Medical Systems', live: false, highlights: [
          'Electrical safety tests (LVD) to IEC 60601-1 & EN 61010-1; risk management per ISO 14971.',
          'Test procedures, technical files and reports (TRF) for medical devices.' ] },
      ],
    },
    industries: {
      head: { id: 'TST-005', title: 'Tested across', note: '// cross-industry' },
      items: [
        { id: 'i1', code: '01', title: 'IT Platforms', subtitle: 'DAM/PIM, PTT, large-scale web' },
        { id: 'i2', code: '02', title: 'Medical Devices', subtitle: 'ISO 13485 · MDR · IEC 60601' },
        { id: 'i3', code: '03', title: 'Defense & Avionics', subtitle: 'Baykar · embedded UAV systems' },
        { id: 'i4', code: '04', title: 'Cloud & IoT', subtitle: 'AWS · IoT Core · microservices' },
      ],
    },
    education: {
      head: { id: 'TST-006', title: 'Foundations', note: '' },
      eduLabel: 'Education',
      certLabel: 'Certifications',
      langLabel: 'Languages',
      education: [
        { id: 'ed1', title: 'B.Sc. — Biomedical Engineering', meta: 'Erciyes University · 2009–2013' },
      ],
      certifications: [
        { id: 'c1', title: 'Node.js Backend Bootcamp', meta: 'Patika.dev / NewMind · 2025' },
        { id: 'c2', title: 'Test Automation with Playwright', meta: 'Udemy · 2024' },
        { id: 'c3', title: 'AWS Cloud Practitioner Essentials', meta: '2023' },
        { id: 'c4', title: 'Agile Testing Certification', meta: '2022' },
      ],
      languages: [
        { id: 'l1', title: 'Turkish', meta: 'Native' },
        { id: 'l2', title: 'English', meta: 'Professional working proficiency · B2–C1' },
      ],
    },
    contact: {
      head: { id: 'TST-007', title: 'Contact', note: '// final step' },
      line1: 'Got a flaky pipeline?',
      line2: "Let's make it",
      green: 'green.',
      sub: 'Open to senior SDET and QA-architecture roles — remote or Ankara-based. Happy to talk frameworks, AI-assisted testing, or where your test suite hurts.',
      fName: 'name',
      fEmail: 'email',
      fMessage: 'message',
      pName: 'Your name',
      pEmail: 'you@company.com',
      pMessage: 'What are you building, and where does quality hurt?',
      submit: '▸ run send()',
      sending: 'running…',
    },
    footer: 'built & tested · 0 failures · Ankara, TR',
  },

  tr: {
    profile: {
      name: 'Özge Büyüktorun',
      role: 'Kıdemli Yazılım QA & Test Otomasyon Mühendisi · SDET',
      lead:
        'Ekiplerin hızlı yayına çıkıp gönül rahatlığıyla uyumasını sağlayan test otomasyonunu tasarlıyorum — web arayüzü, API ve gömülü sistemler için ölçeklenebilir framework’ler, doğrudan CI/CD’ye bağlı ve artık AI ile güçlendirilmiş.',
      location: 'Ankara, Türkiye',
      mode: 'Uzaktan / Hibrit',
      email: 'ozgebuyuktorun@outlook.com',
      linkedin: 'https://linkedin.com/in/ozgebuyuktorun1',
      english: 'B2–C1',
      degree: 'Biyomedikal Müh.',
      cv: '/Ozge_Buyuktorun_CV_TR.pdf',
    },
    topbarStatus: 'işe hazır',
    nav: { about: 'hakkımda', results: 'etki', skills: 'yetenekler', work: 'deneyim', contact: 'iletişim' },
    hero: {
      eyebrow: 'qa-suite / ozge-buyuktorun — main',
      ctaCv: 'CV indir',
      ctaContact: 'İletişime geç',
      ctaLinkedin: 'LinkedIn',
      checklist: [
        '~10 yıl mühendislik · 6+ yıl QA',
        'Playwright · TypeScript · Cypress',
        'web arayüzü · API · gömülü sistemler',
        'AI destekli test · CI/CD',
      ],
      buildPassed: 'BUILD GEÇTİ — 0 engel, yayına hazır',
      portraitBadge: 'İşe hazır',
      signature: 'Kalite, insan dokunuşuyla.',
    },
    about: {
      head: { id: 'TST-001', title: 'Profil', note: "describe('geçmiş')" },
      paragraphs: [
        "Yaklaşık on yıllık mühendislik geçmişi ve **altı yılı aşkın** süredir kırılgan yayın süreçlerini güvenilir, otomatik süreçlere dönüştürüyorum — BT platformları, medikal cihazlar ve savunma aviyoniği alanlarında.",
        "Test mimarisini sıfırdan kurup pipeline’a bağlıyorum: web arayüzü, API ve gömülü sistemler için ölçeklenebilir framework’ler. Şu anda bunu **Toptal üzerinden Almanya merkezli ekiplerle uzaktan** yapıyorum.",
        "Bugünkü odağım: **AI destekli test**, MCP tabanlı otomasyon ajanları ve kaliteyi pipeline’da öne çeken shift-left stratejileri — iyi testin dayandığı insan sezgisini kaybetmeden.",
      ],
      meta: [
        ['rol', 'SDET · QA Mimarı'],
        ['konum', 'Ankara, Türkiye'],
        ['çalışma', 'Uzaktan / Hibrit'],
        ['eğitim', 'Biyomedikal Müh.'],
        ['ingilizce', 'B2–C1'],
        ['türkçe', 'Ana dil'],
      ],
    },
    results: {
      head: { id: 'TST-002', title: 'Tutan iddialar', note: 'expect(kariyer).toPass()' },
      stats: [
        { id: 's1', tag: 'PASS · kapsam', value: '%40 → %85', desc: 'Test kapsamı sıfırdan yeniden inşa edildi.', source: 'CyanGate · OneTeg' },
        { id: 's2', tag: 'PASS · hatalar', value: '−%60', desc: 'Daha erken, otomatik tespitle kritik hatalar azaldı.', source: 'regresyon + nightly build' },
        { id: 's3', tag: 'PASS · yük', value: '500.000', desc: 'Apache JMeter ile anlık kullanıcı için yük testi.', source: 'Lotec' },
        { id: 's4', tag: 'PASS · hız', value: '~%40', desc: 'AI destekli üretimle tekrarlayan scriptlerde daha az zaman.', source: 'Copilot + Claude' },
      ],
    },
    skills: {
      head: { id: 'TST-003', title: 'Araç seti', note: 'import { ... }' },
      groups: [
        { id: 'g1', heading: 'Test Otomasyonu & QA', skills: [
          { name: 'Playwright', key: true }, { name: 'TypeScript', key: false }, { name: 'Cypress', key: false },
          { name: 'Selenium', key: false }, { name: 'Cucumber / BDD', key: false }, { name: 'PyTest', key: false },
          { name: 'JMeter', key: false }, { name: 'K6', key: false } ] },
        { id: 'g2', heading: 'AI Destekli Test', skills: [
          { name: 'GitHub Copilot', key: true }, { name: 'Claude AI', key: true }, { name: 'Self-Healing Tests', key: false },
          { name: 'Visual AI (Applitools)', key: false }, { name: 'Prompt Mühendisliği', key: false },
          { name: 'MCP Ajanları', key: true }, { name: 'Sentetik Veri', key: false } ] },
        { id: 'g3', heading: 'Backend & Mimari', skills: [
          { name: 'Node.js', key: false }, { name: 'NestJS', key: false }, { name: 'Express', key: false },
          { name: 'PostgreSQL', key: false }, { name: 'MongoDB', key: false }, { name: 'Redis', key: false },
          { name: 'Kafka', key: false }, { name: 'Mikroservis', key: true } ] },
        { id: 'g4', heading: 'DevOps & Bulut', skills: [
          { name: 'Jenkins', key: false }, { name: 'GitLab CI', key: false }, { name: 'Azure DevOps', key: false },
          { name: 'Docker', key: true }, { name: 'Kubernetes', key: false }, { name: 'AWS', key: true },
          { name: 'Git / Bitbucket', key: false } ] },
      ],
    },
    experience: {
      head: { id: 'TST-004', title: 'Çalışma geçmişi', note: 'git log --oneline' },
      nowLabel: 'aktif',
      jobs: [
        { id: 'e1', period: 'Ağu 2025 — Devam', role: 'Kıdemli QA Otomasyon Mühendisi', org: 'Toptal · uzaktan, Almanya merkezli müşteriler', live: true, highlights: [
          'Büyük ölçekli uluslararası yazılımlar için uçtan uca otomasyon stratejisi mimarlığı.',
          'MCP (Model Context Protocol) sistemleriyle CI’da otomatik testler ve test ajanları.',
          'Yüksek performanslı web uygulamaları için ölçeklenebilir Playwright + TypeScript framework’leri.' ] },
        { id: 'e2', period: 'Haz 2025 — Ağu 2025', role: 'Kıdemli QA Otomasyon Mühendisi', org: 'BilgeAdam Teknoloji · PTT Bilgi Teknolojileri', live: false, highlights: [
          'PTT Kart MYS ve TR Kart projelerinde manuel + otomasyon testleri.',
          'Selenium & Java’da BDD/Gherkin otomasyonu; JMeter yük testleri; Postman API entegrasyonu.',
          'AI destekli: Copilot & Claude ile tekrarlayan scriptlerde ~%40 zaman tasarrufu.' ] },
        { id: 'e3', period: 'Eki 2023 — Mar 2025', role: 'Kıdemli QA Otomasyon Mühendisi', org: 'CyanGate · OneTeg (DAM & PIM)', live: false, highlights: [
          'Playwright (Node.js) otomasyon projesini sıfırdan kurdum — Smoke, Regresyon, E2E.',
          'Test kapsamını %40 → %85’e çıkardım, kritik hataları %60 azalttım.',
          'CI/CD entegre framework’ler (Jenkins, Bitbucket), Allure raporlama ve mock API ortamları.' ] },
        { id: 'e4', period: 'Nis 2023 — Ağu 2023', role: 'QA Otomasyon Mühendisi', org: 'Meva Avionics · Baykar Teknoloji', live: false, highlights: [
          'İlk kurulan ekipte — İHA kokpit gömülü yazılımı için otomasyonu sıfırdan kurdum.',
          'Python ile QT / Tkinter; USB, Ethernet, RS232/422/485, CAN protokolleri.',
          'STM32 (ARM Cortex-M) & TI Sitara; UART/SPI/I2C veri bütünlüğü analizi.' ] },
        { id: 'e5', period: 'Şub 2022 — Oca 2023', role: 'QA Otomasyon Mühendisi', org: 'Lotec', live: false, highlights: [
          'Selenium WebDriver (Python) ile E2E, Regresyon & Smoke otomasyonu.',
          'Apache JMeter ile 500.000 anlık kullanıcı için yük testi.',
          'AWS mikroservis mimarisinde REST, GraphQL & WebSocket API testleri.' ] },
        { id: 'e6', period: 'Şub 2020 — Oca 2022', role: 'Kıdemli Medikal QA Uzmanı · Ekip Lideri', org: 'Proted · Protez & Ortez', live: false, highlights: [
          'Tüm Kalite Mühendisleri ve Test Teknisyenlerinin ekip lideri.',
          'ISO 13485, MDR/745, ISO 9001 & ISO 14001 uyumluluğu.',
          'MDR teknik dosyaları, risk analizi ve cihaz ruhsatlandırma yönetimi.' ] },
        { id: 'e7', period: 'Oca 2018 — Şub 2020', role: 'Tam Zamanlı Ebeveynlik', org: 'Bilinçli bir kariyer molası', live: false, soft: true, highlights: [
          'İlk oğlumun doğumunun ardından onun ilk yıllarına odaklanmak için ara verdim — sonra mühendisliğe yeni bir enerjiyle döndüm.' ] },
        { id: 'e8', period: '2014 — 2018', role: 'Medikal QA & Elektriksel Güvenlik Uzmanı', org: 'ELDAS Test Lab · Okuman Medikal Sistemler', live: false, highlights: [
          'IEC 60601-1 & EN 61010-1’e uygun elektriksel güvenlik testleri (LVD); ISO 14971 risk yönetimi.',
          'Medikal cihazlar için test prosedürleri, teknik dosyalar ve raporlar (TRF).' ] },
      ],
    },
    industries: {
      head: { id: 'TST-005', title: 'Test edilen sektörler', note: '// sektörler arası' },
      items: [
        { id: 'i1', code: '01', title: 'BT Platformları', subtitle: 'DAM/PIM, PTT, büyük ölçekli web' },
        { id: 'i2', code: '02', title: 'Medikal Cihazlar', subtitle: 'ISO 13485 · MDR · IEC 60601' },
        { id: 'i3', code: '03', title: 'Savunma & Aviyonik', subtitle: 'Baykar · gömülü İHA sistemleri' },
        { id: 'i4', code: '04', title: 'Bulut & IoT', subtitle: 'AWS · IoT Core · mikroservis' },
      ],
    },
    education: {
      head: { id: 'TST-006', title: 'Temeller', note: '' },
      eduLabel: 'Eğitim',
      certLabel: 'Sertifikalar',
      langLabel: 'Diller',
      education: [
        { id: 'ed1', title: 'Lisans — Biyomedikal Mühendisliği', meta: 'Erciyes Üniversitesi · 2009–2013' },
      ],
      certifications: [
        { id: 'c1', title: 'Node.js Backend Bootcamp', meta: 'Patika.dev / NewMind · 2025' },
        { id: 'c2', title: 'Playwright ile Test Otomasyonu', meta: 'Udemy · 2024' },
        { id: 'c3', title: 'AWS Cloud Practitioner Essentials', meta: '2023' },
        { id: 'c4', title: 'Agile Testing Sertifikası', meta: '2022' },
      ],
      languages: [
        { id: 'l1', title: 'Türkçe', meta: 'Ana dil' },
        { id: 'l2', title: 'İngilizce', meta: 'Profesyonel iş yetkinliği · B2–C1' },
      ],
    },
    contact: {
      head: { id: 'TST-007', title: 'İletişim', note: '// son adım' },
      line1: 'Kırılgan bir pipeline’ın mı var?',
      line2: 'Hadi onu',
      green: 'yeşile çevirelim.',
      sub: 'Kıdemli SDET ve QA mimarlığı rollerine açığım — uzaktan ya da Ankara. Framework’ler, AI destekli test ya da test takımının nerede zorlandığı üzerine konuşmaya hazırım.',
      fName: 'ad',
      fEmail: 'e-posta',
      fMessage: 'mesaj',
      pName: 'Adınız',
      pEmail: 'siz@sirket.com',
      pMessage: 'Ne geliştiriyorsunuz ve kalite nerede zorlanıyor?',
      submit: '▸ gönder()',
      sending: 'gönderiliyor…',
    },
    footer: 'üretildi & test edildi · 0 hata · Ankara, TR',
  },
};
