import React, { useEffect, useState } from 'react';
import './BookingPage.css';

const AGENCY_NAME = 'Star Media Influencer';
const WHATSAPP_NUMBER = '916376584267';

// CRM & Google Sheet integration endpoints (configured via env vars when ready)
const CRM_WEBHOOK_URL = import.meta.env.VITE_CRM_WEBHOOK_URL || '';
const CRM_API_KEY = import.meta.env.VITE_CRM_API_KEY || '';
const GSHEET_WEBHOOK_URL = import.meta.env.VITE_GSHEET_WEBHOOK_URL || '';

const PACKAGES = {
  starter: {
    name: 'Social Media Starter Pack',
    firstMonth: 8500,
    recurring: 8500,
  },
  growth: {
    name: 'Growth + AI Studio Pack',
    firstMonth: 12000,
    recurring: 15000,
  },
};

const TRANSLATIONS = {
  en: {
    heroTitle: 'Choose Your Monthly Plan',
    heroSub: 'Select your package, add optional automation, and book your slot in 30 seconds.',
    lblStep1: 'Step 1: Select Package',
    pkg1Title: 'Social Media Starter Pack',
    pkg1Sub: 'Clean organic presence & consistent branding',
    pkg1Period: '/ month',
    pkg1Features: [
      'Instagram & Facebook Management (Bio, Highlights, Captions & Hashtags)',
      '<strong>12 Videos / Month</strong> (AI Face & Faceless Videos + Raw Video Edits)',
      '<strong>4 Carousels & Posters / Month</strong> (Both Mix + Custom Templates)',
      'Monthly Content Calendar',
      'Monthly Growth Report',
    ],
    popularBadge: 'Most Popular',
    pkg2Title: 'Growth + AI Studio Pack',
    pkg2Sub: 'Full content engine, AI videos & lead ads',
    pkg2Period: '/ 1st month',
    pkg2Badge: 'Save ₹3,000',
    pkg2Features: [
      'Full Instagram & Facebook Management',
      '<strong>30 Videos / Month</strong> (AI Face & Faceless Videos as per your choice + Raw Video Editing)',
      '<strong>20 Posters & Carousels / Month</strong> (Static Posts, Carousels & Custom Templates)',
      'Monthly Content Calendar & Hook Research',
      'Lead Ads Setup & Campaign Management',
    ],
    adNoteBox:
      '<strong>Note on Pricing & Ad Spend:</strong> First month is ₹12,000; regular price of ₹15,000/month applies from Month 2 onwards. If you run paid lead ads, the actual ad budget (e.g., ₹5,000) is paid directly by you to Meta/Instagram.',
    lblStep2: 'Step 2: Optional Power-Up Add-On',
    addonTitle: 'Instagram & Facebook AI Automation',
    addonPrice: '+₹2,000 / month',
    addonDesc:
      '<strong>How it works:</strong> Whenever someone comments on your Reel, replies to your Story, or sends a DM, an automatic smart reply goes out within 2–3 seconds.',
    addonBenefits: [
      'Zero missed leads (24/7 instant replies, even at night)',
      'Automatically shares pricing, brochure, or booking links',
      'Faster responses help convert more inquiries into customers',
    ],
    lblStep3: 'Step 3: Summary & Book',
    summaryTotalLabel: 'Total Due (Month 1)',
    summaryAddonLabel: 'AI Automation (IG & FB)',
    recurringPrefix: 'From Month 2 onwards: ',
    recurringSuffix: ' / month',
    firstMoTag: ' (1st Month Offer)',
    lblName: 'Your Name *',
    lblBusiness: 'Business / Page Name *',
    lblPhone: 'WhatsApp Number *',
    lblIg: 'Instagram Handle (Optional)',
    btnSubmit: 'Confirm & Send Booking on WhatsApp →',
    btnCopy: 'Copy Summary',
    btnPrint: 'Download Image',
    toastMsg: 'Booking summary copied!',
    demoLabel: 'Live Auto-Reply Example',
    demoBtn: 'Test Demo ▶',
    demoUser: '<strong>Customer:</strong> Commented "PRICE" on your Reel',
    demoBot:
      '<strong>AI Auto-Reply (2 sec):</strong> Hi! Here are our package details &amp; booking link. Let us know if you want a quick call!',
    lblSamples: 'Our Sample Work (Tap to Play)',
    tagFace: 'AI Face Video',
    tagFaceless: 'AI Faceless Video',
    cap1: 'Business & Finance Reel',
    cap2: 'Creator & Brand Reel',
    cap3: 'Explainer Motion Reel',
    cap4: '3-Step Roadmap Reel',
  },
  hg: {
    heroTitle: 'Apna Monthly Plan Choose Karein',
    heroSub: 'Apna package select karein, automation add karein aur 30 second mein slot book karein.',
    lblStep1: 'Step 1: Package Select Karein',
    pkg1Title: 'Social Media Starter Pack',
    pkg1Sub: 'Clean organic branding aur regular page presence',
    pkg1Period: '/ month',
    pkg1Features: [
      'Instagram & Facebook Management (Bio, Highlights, Captions aur Hashtags)',
      '<strong>12 Videos / Month</strong> (AI Face & Faceless Videos + Raw Video Edits)',
      '<strong>4 Carousels & Posters / Month</strong> (Dono Mix + Custom Templates)',
      'Monthly Content Calendar',
      'Monthly Growth Report',
    ],
    popularBadge: 'Most Popular',
    pkg2Title: 'Growth + AI Studio Pack',
    pkg2Sub: 'Full content engine, AI videos aur lead ads',
    pkg2Period: '/ 1st month',
    pkg2Badge: '₹3,000 Bachat',
    pkg2Features: [
      'Full Instagram & Facebook Management',
      '<strong>30 Videos / Month</strong> (Aapki choice ke hisaab se AI Face & Faceless + Raw Video Editing)',
      '<strong>20 Posters & Carousels / Month</strong> (Static Posts, Carousels aur Custom Templates)',
      'Monthly Content Calendar & Hook Research',
      'Lead Ads Setup & Campaign Management',
    ],
    adNoteBox:
      '<strong>Pricing & Ad Spend Note:</strong> Pehle mahine ₹12,000 lagega; doosre mahine se regular ₹15,000/month rahega. Agar aap paid lead ads chalwate hain, toh ad ka budget (jaise ₹5,000) aapko khud Meta/Instagram ko pay karna hoga.',
    lblStep2: 'Step 2: Optional AI Automation Add-On',
    addonTitle: 'Instagram & Facebook AI Automation',
    addonPrice: '+₹2,000 / month',
    addonDesc:
      '<strong>Kaise kaam karta hai:</strong> Jab bhi koi aapki Reel par comment karega, Story par reply karega ya DM bhejega, 2–3 second mein automatic smart reply chala jayega.',
    addonBenefits: [
      'Ek bhi lead miss nahi hogi (24/7 instant reply, raat ko bhi)',
      'Pricing, brochure ya booking link apne aap send ho jayega',
      'Fast reply se zyada inquiries customers mein convert hoti hain',
    ],
    lblStep3: 'Step 3: Total & Booking',
    summaryTotalLabel: 'Month 1 Total',
    summaryAddonLabel: 'AI Automation (IG & FB)',
    recurringPrefix: '2nd Month se: ',
    recurringSuffix: ' / month',
    firstMoTag: ' (1st Month Offer)',
    lblName: 'Aapka Naam *',
    lblBusiness: 'Business / Page Ka Naam *',
    lblPhone: 'WhatsApp Number *',
    lblIg: 'Instagram Handle (Optional)',
    btnSubmit: 'Confirm Karein aur WhatsApp Par Bhejein →',
    btnCopy: 'Summary Copy Karein',
    btnPrint: 'Image Download Karein',
    toastMsg: 'Booking summary copy ho gayi!',
    demoLabel: 'Live Auto-Reply Example',
    demoBtn: 'Demo Dekhein ▶',
    demoUser: '<strong>Customer:</strong> Reel par "PRICE" comment kiya',
    demoBot:
      '<strong>AI Auto-Reply (2 sec):</strong> Hi! Yeh rahi hamari package details aur booking link. Call schedule karni ho toh batayein!',
    lblSamples: 'Hamara Sample Work (Play Karke Dekhein)',
    tagFace: 'AI Face Video',
    tagFaceless: 'AI Faceless Video',
    cap1: 'Business & Finance Reel',
    cap2: 'Creator & Brand Reel',
    cap3: 'Explainer Motion Reel',
    cap4: '3-Step Roadmap Reel',
  },
  hi: {
    heroTitle: 'अपना मंथली प्लान चुनें',
    heroSub: 'पैकेज चुनें, चाहें तो AI ऑटोमेशन जोड़ें और 30 सेकंड में बुक करें।',
    lblStep1: 'स्टेप 1: पैकेज चुनें',
    pkg1Title: 'सोशल मीडिया स्टार्टर पैक',
    pkg1Sub: 'क्लीन ऑर्गेनिक ब्रांडिंग और रेगुलर पेज हैंडलिंग',
    pkg1Period: '/ माह',
    pkg1Features: [
      'Instagram और Facebook मैनेजमेंट (बायो, हाइलाइट्स, कैप्शन और हैशटैग)',
      '<strong>12 वीडियो / माह</strong> (AI फेस और फेसलेस वीडियो + रॉ वीडियो एडिटिंग)',
      '<strong>4 कैरोसेल और पोस्टर / माह</strong> (दोनों मिक्स + कस्टम टेम्पलेट्स)',
      'मंथली कंटेंट कैलेंडर',
      'मंथली ग्रोथ रिपोर्ट',
    ],
    popularBadge: 'सबसे लोकप्रिय',
    pkg2Title: 'ग्रोथ + AI स्टूडियो पैक',
    pkg2Sub: 'फुल कंटेंट, AI वीडियो और लीड ऐड्स',
    pkg2Period: '/ पहला माह',
    pkg2Badge: '₹3,000 की बचत',
    pkg2Features: [
      'फुल Instagram और Facebook मैनेजमेंट',
      '<strong>30 वीडियो / माह</strong> (आपकी पसंद के अनुसार AI फेस और फेसलेस + रॉ वीडियो एडिटिंग)',
      '<strong>20 पोस्टर और कैरोसेल / माह</strong> (स्टैटिक पोस्ट, कैरोसेल और कस्टम टेम्पलेट्स)',
      'मंथली कंटेंट कैलेंडर और हुक रिसर्च',
      'लीड ऐड्स सेटअप और कैंपेन मैनेजमेंट',
    ],
    adNoteBox:
      '<strong>प्राइसिंग और ऐड बजट नोट:</strong> पहले महीने ₹12,000 लगेगा; दूसरे महीने से ₹15,000/माह रहेगा। अगर आप पेड लीड ऐड्स चलवाते हैं, तो ऐड का बजट (जैसे ₹5,000) आपको खुद Meta/Instagram को पे करना होगा।',
    lblStep2: 'स्टेप 2: अतिरिक्त AI ऑटोमेशन (वैकल्पिक)',
    addonTitle: 'Instagram और Facebook AI ऑटोमेशन',
    addonPrice: '+₹2,000 / माह',
    addonDesc:
      '<strong>यह कैसे काम करता है:</strong> जब भी कोई आपकी रील पर कमेंट करेगा, स्टोरी पर रिप्लाई देगा या DM भेजेगा, तो 2–3 सेकंड में अपने आप स्मार्ट रिप्लाई चला जाएगा।',
    addonBenefits: [
      'एक भी लीड मिस नहीं होगी (24/7 तुरंत रिप्लाई, रात में भी)',
      'प्राइसिंग, ब्रोशर या बुकिंग लिंक अपने आप शेयर हो जाएगा',
      'तेज़ रिप्लाई से ज़्यादा ग्राहक कन्वर्ट होते हैं',
    ],
    lblStep3: 'स्टेप 3: समरी और बुकिंग',
    summaryTotalLabel: 'पहले महीने का कुल',
    summaryAddonLabel: 'AI ऑटोमेशन (IG और FB)',
    recurringPrefix: 'दूसरे महीने से: ',
    recurringSuffix: ' / माह',
    firstMoTag: ' (पहले महीने का ऑफर)',
    lblName: 'आपका नाम *',
    lblBusiness: 'बिज़नेस / पेज का नाम *',
    lblPhone: 'WhatsApp नंबर *',
    lblIg: 'Instagram हैंडल (वैकल्पिक)',
    btnSubmit: 'कन्फर्म करें और WhatsApp पर भेजें →',
    btnCopy: 'समरी कॉपी करें',
    btnPrint: 'इमेज डाउनलोड करें',
    toastMsg: 'बुकिंग समरी कॉपी हो गई!',
    demoLabel: 'लाइव ऑटो-रिप्लाई उदाहरण',
    demoBtn: 'डेमो देखें ▶',
    demoUser: '<strong>ग्राहक:</strong> रील पर "PRICE" कमेंट किया',
    demoBot:
      '<strong>AI ऑटो-रिप्लाई (2 सेकंड):</strong> नमस्ते! यह रही हमारी पैकेज डिटेल्स और बुकिंग लिंक। कॉल बुक करनी हो तो बताएं!',
    lblSamples: 'हमारा सैंपल वर्क (चलाकर देखें)',
    tagFace: 'AI फेस वीडियो',
    tagFaceless: 'AI फेसलेस वीडियो',
    cap1: 'बिज़नेस और फाइनेंस रील',
    cap2: 'क्रिएटर और ब्रांड रील',
    cap3: 'एक्सप्लेनर मोशन रील',
    cap4: '3-स्टेप रोडमैप रील',
  },
};

function formatINR(num) {
  return '₹' + num.toLocaleString('en-IN');
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export default function BookingPage() {
  const [selectedPkg, setSelectedPkg] = useState('growth');
  const [addonEnabled, setAddonEnabled] = useState(false);
  const [currentLang, setCurrentLang] = useState('en');
  const [clientName, setClientName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [igHandle, setIgHandle] = useState('');
  const [demoTyping, setDemoTyping] = useState(false);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    document.title = 'Digital Marketing & AI Content Packages | Star Media Influencer';
  }, []);

  const t = TRANSLATIONS[currentLang];
  const pkg = PACKAGES[selectedPkg];
  const addonCost = addonEnabled ? 2000 : 0;
  const month1Total = pkg.firstMonth + addonCost;
  const month2Total = pkg.recurring + addonCost;
  const pkgDisplayName = selectedPkg === 'starter' ? t.pkg1Title : t.pkg2Title;

  const buildBookingText = () => {
    const name = clientName.trim() || '[Name]';
    const business = businessName.trim() || '[Business]';
    const phone = clientPhone.trim() || '[Phone]';
    const ig = igHandle.trim() || 'Not provided';

    return (
      `Hi ${AGENCY_NAME} Team, I want to book a Digital Marketing Package:\n\n` +
      `• Package: ${pkg.name}\n` +
      `• AI Automation (IG & FB): ${addonEnabled ? 'Yes (+₹2,000/mo)' : 'No'}\n` +
      `• Month 1 Total: ${formatINR(month1Total)}\n` +
      `• Month 2 Onwards: ${formatINR(month2Total)}/month\n\n` +
      `Client Details:\n` +
      `• Name: ${name}\n` +
      `• Business: ${business}\n` +
      `• WhatsApp: ${phone}\n` +
      `• Instagram: ${ig}`
    );
  };

  const sendLeadToIntegrations = async (status = 'Confirmed') => {
    const payload = {
      status,
      name: clientName.trim(),
      businessName: businessName.trim(),
      phone: clientPhone.trim(),
      igHandle: igHandle.trim() || 'Not provided',
      packageName: pkg.name,
      addonEnabled,
      month1Total,
      month2Total,
      message: buildBookingText(),
      source: 'starmediainfluencer.com/booking',
      createdAt: new Date().toISOString(),
    };

    const requests = [];
    if (CRM_WEBHOOK_URL) {
      const headers = { 'Content-Type': 'application/json' };
      if (CRM_API_KEY) headers['x-api-key'] = CRM_API_KEY;
      requests.push(
        fetch(CRM_WEBHOOK_URL, {
          method: 'POST',
          headers,
          body: JSON.stringify(payload),
        }).catch(() => {})
      );
    }

    if (GSHEET_WEBHOOK_URL) {
      requests.push(
        fetch(GSHEET_WEBHOOK_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        }).catch(() => {})
      );
    }

    if (requests.length > 0) {
      await Promise.allSettled(requests);
    }
  };

  const handleSubmitBooking = async () => {
    if (!clientName.trim() || !businessName.trim() || !clientPhone.trim()) {
      alert('Please fill in your Name, Business Name, and WhatsApp Number.');
      return;
    }

    await sendLeadToIntegrations('Confirmed');
    const text = encodeURIComponent(buildBookingText());
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank');
  };

  const handleCopySummary = () => {
    navigator.clipboard.writeText(buildBookingText()).then(() => {
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2500);
    });
  };

  const handleRunAutoDemo = () => {
    setDemoTyping(true);
    setTimeout(() => setDemoTyping(false), 900);
  };

  const handleDownloadReceipt = () => {
    const name = clientName.trim() || 'Not provided';
    const business = businessName.trim() || 'Not provided';
    const phone = clientPhone.trim() || 'Not provided';
    const ig = igHandle.trim() || 'Not provided';

    const canvas = document.createElement('canvas');
    canvas.width = 900;
    canvas.height = 1040;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#f8f6f2';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#141416';
    roundRect(ctx, 45, 45, 810, 170, 24);
    ctx.fill();

    ctx.fillStyle = '#f59e0b';
    ctx.font = '700 18px sans-serif';
    ctx.fillText(`${AGENCY_NAME.toUpperCase()}  •  BOOKING SUMMARY`, 85, 102);

    ctx.fillStyle = '#ffffff';
    ctx.font = '800 34px sans-serif';
    ctx.fillText('Your Selected Package', 85, 152);

    ctx.fillStyle = '#d4d4d8';
    ctx.font = '500 18px sans-serif';
    ctx.fillText('Date: ' + new Date().toLocaleDateString('en-IN'), 85, 188);

    ctx.fillStyle = '#ffffff';
    roundRect(ctx, 45, 240, 810, 755, 24);
    ctx.fill();
    ctx.strokeStyle = '#e4e4e7';
    ctx.lineWidth = 2;
    ctx.stroke();

    let y = 300;
    ctx.fillStyle = '#b45309';
    ctx.font = '700 16px sans-serif';
    ctx.fillText('SELECTED PLAN', 85, y);
    y += 38;

    ctx.fillStyle = '#18181b';
    ctx.font = '800 28px sans-serif';
    ctx.fillText(pkg.name, 85, y);
    y += 34;

    ctx.fillStyle = '#52525b';
    ctx.font = '500 18px sans-serif';
    const features =
      selectedPkg === 'starter'
        ? [
            '• IG & FB Management (Bio, Highlights, Captions & Hashtags)',
            '• 12 Videos / Month (AI Face & Faceless + Raw Video Edits)',
            '• 4 Carousels & Posters / Month (Both Mix + Custom Templates)',
            '• Monthly Content Calendar & Growth Report',
          ]
        : [
            '• Full IG & FB Management + Hook Research',
            '• 30 Videos / Month (AI Face & Faceless + Raw Video Editing)',
            '• 20 Posters & Carousels / Month (Static + Carousels + Templates)',
            '• Lead Ads Setup & Management (Ad spend paid by client)',
          ];
    features.forEach((line) => {
      ctx.fillText(line, 85, y);
      y += 28;
    });

    y += 16;
    ctx.strokeStyle = '#e4e4e7';
    ctx.beginPath();
    ctx.moveTo(85, y);
    ctx.lineTo(815, y);
    ctx.stroke();
    y += 40;

    ctx.fillStyle = '#b45309';
    ctx.font = '700 16px sans-serif';
    ctx.fillText('CLIENT DETAILS', 85, y);
    y += 34;

    const details = [
      ['Name:', name],
      ['Business:', business],
      ['WhatsApp:', phone],
      ['Instagram:', ig],
    ];
    details.forEach(([k, v]) => {
      ctx.fillStyle = '#52525b';
      ctx.font = '600 19px sans-serif';
      ctx.fillText(k, 85, y);
      ctx.fillStyle = '#18181b';
      ctx.font = '700 19px sans-serif';
      ctx.fillText(v, 220, y);
      y += 32;
    });

    y += 18;
    ctx.strokeStyle = '#e4e4e7';
    ctx.beginPath();
    ctx.moveTo(85, y);
    ctx.lineTo(815, y);
    ctx.stroke();
    y += 42;

    ctx.fillStyle = '#52525b';
    ctx.font = '600 20px sans-serif';
    ctx.fillText(
      selectedPkg === 'growth' ? `${pkg.name} (Month 1 Offer)` : pkg.name,
      85,
      y
    );
    ctx.fillStyle = '#18181b';
    ctx.font = '700 20px sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(formatINR(pkg.firstMonth), 815, y);
    ctx.textAlign = 'left';
    y += 36;

    ctx.fillStyle = '#52525b';
    ctx.font = '600 20px sans-serif';
    ctx.fillText('AI Automation (IG & FB)', 85, y);
    ctx.fillStyle = addonEnabled ? '#15803d' : '#a1a1aa';
    ctx.font = '700 20px sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(addonEnabled ? '+₹2,000' : 'Not Added', 815, y);
    ctx.textAlign = 'left';
    y += 30;

    ctx.fillStyle = '#141416';
    roundRect(ctx, 85, y, 730, 110, 16);
    ctx.fill();

    ctx.fillStyle = '#fef3c7';
    ctx.font = '700 18px sans-serif';
    ctx.fillText('TOTAL BOOKING PRICE (MONTH 1)', 115, y + 42);

    ctx.fillStyle = '#ffffff';
    ctx.font = '800 34px sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(formatINR(month1Total), 785, y + 48);
    ctx.textAlign = 'left';

    ctx.fillStyle = '#d4d4d8';
    ctx.font = '500 17px sans-serif';
    ctx.fillText(`From Month 2 onwards: ${formatINR(month2Total)} / month`, 115, y + 82);

    const link = document.createElement('a');
    link.download = 'Star-Media-Booking-Summary.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="booking-page-root">
      <div className="container">
        <header className="header">
          <div className="brand-pill">{AGENCY_NAME} • Digital Packages</div>
          <h1>{t.heroTitle}</h1>
          <p>{t.heroSub}</p>
          <div className="lang-bar">
            <button
              type="button"
              className={`lang-btn ${currentLang === 'en' ? 'active' : ''}`}
              onClick={() => setCurrentLang('en')}
            >
              English
            </button>
            <button
              type="button"
              className={`lang-btn ${currentLang === 'hg' ? 'active' : ''}`}
              onClick={() => setCurrentLang('hg')}
            >
              Hinglish
            </button>
            <button
              type="button"
              className={`lang-btn ${currentLang === 'hi' ? 'active' : ''}`}
              onClick={() => setCurrentLang('hi')}
            >
              हिंदी
            </button>
          </div>
        </header>

        <div className="step-label">{t.lblStep1}</div>

        {/* Package 1 */}
        <div
          className={`package-card ${selectedPkg === 'starter' ? 'selected' : ''}`}
          onClick={() => setSelectedPkg('starter')}
        >
          <div className="pkg-top">
            <div>
              <div className="pkg-title">{t.pkg1Title}</div>
              <div className="pkg-subtitle">{t.pkg1Sub}</div>
            </div>
            <div className="radio-circle" />
          </div>
          <div className="price-row">
            <span className="price-now">₹8,500</span>
            <span className="price-period">{t.pkg1Period}</span>
          </div>
          <ul className="feature-list">
            {t.pkg1Features.map((item, idx) => (
              <li key={idx}>
                <span className="check-icon">✓</span>
                <span dangerouslySetInnerHTML={{ __html: item }} />
              </li>
            ))}
          </ul>
        </div>

        {/* Package 2 */}
        <div
          className={`package-card ${selectedPkg === 'growth' ? 'selected' : ''}`}
          onClick={() => setSelectedPkg('growth')}
        >
          <div className="popular-tag">{t.popularBadge}</div>
          <div className="pkg-top">
            <div>
              <div className="pkg-title">{t.pkg2Title}</div>
              <div className="pkg-subtitle">{t.pkg2Sub}</div>
            </div>
            <div className="radio-circle" />
          </div>
          <div className="price-row">
            <span className="price-old">₹15,000</span>
            <span className="price-now">₹12,000</span>
            <span className="price-period">{t.pkg2Period}</span>
            <span className="offer-badge">{t.pkg2Badge}</span>
          </div>
          <ul className="feature-list">
            {t.pkg2Features.map((item, idx) => (
              <li key={idx}>
                <span className="check-icon">✓</span>
                <span dangerouslySetInnerHTML={{ __html: item }} />
              </li>
            ))}
          </ul>
          <div className="ad-note" dangerouslySetInnerHTML={{ __html: t.adNoteBox }} />
        </div>

        <div className="step-label">{t.lblStep2}</div>

        {/* AI Automation Add-On */}
        <div
          className={`addon-card ${addonEnabled ? 'active' : ''}`}
          onClick={() => setAddonEnabled((prev) => !prev)}
        >
          <div className="addon-top">
            <div>
              <div className="addon-title">{t.addonTitle}</div>
              <div className="addon-price">{t.addonPrice}</div>
            </div>
            <div className="checkbox-box">{addonEnabled ? '✓' : ''}</div>
          </div>
          <p className="addon-desc" dangerouslySetInnerHTML={{ __html: t.addonDesc }} />
          <ul className="addon-benefits">
            {t.addonBenefits.map((b, idx) => (
              <li key={idx}>{b}</li>
            ))}
          </ul>
          <div className="auto-demo" onClick={(e) => e.stopPropagation()}>
            <div className="auto-demo-head">
              <span className="auto-demo-label">{t.demoLabel}</span>
              <button type="button" className="demo-btn" onClick={handleRunAutoDemo}>
                {t.demoBtn}
              </button>
            </div>
            <div className="chat-bubble chat-user" dangerouslySetInnerHTML={{ __html: t.demoUser }} />
            <div
              className="chat-bubble chat-bot"
              dangerouslySetInnerHTML={{
                __html: demoTyping ? '<strong>AI:</strong> Typing...' : t.demoBot,
              }}
            />
          </div>
        </div>

        <div className="step-label">{t.lblSamples}</div>
        <div className="sample-grid">
          <div className="sample-card">
            <span className="sample-tag">{t.tagFace}</span>
            <video controls playsInline preload="metadata" src="/booking-videos/sample1.mp4#t=0.5" />
            <div className="sample-caption">{t.cap1}</div>
          </div>
          <div className="sample-card">
            <span className="sample-tag">{t.tagFace}</span>
            <video controls playsInline preload="metadata" src="/booking-videos/sample2.mp4#t=0.5" />
            <div className="sample-caption">{t.cap2}</div>
          </div>
          <div className="sample-card">
            <span className="sample-tag">{t.tagFaceless}</span>
            <video controls playsInline preload="metadata" src="/booking-videos/sample3.mp4#t=0.5" />
            <div className="sample-caption">{t.cap3}</div>
          </div>
          <div className="sample-card">
            <span className="sample-tag">{t.tagFaceless}</span>
            <video controls playsInline preload="metadata" src="/booking-videos/sample4.mp4#t=0.5" />
            <div className="sample-caption">{t.cap4}</div>
          </div>
        </div>

        <div className="step-label">{t.lblStep3}</div>

        <div className="summary-card">
          <div className="summary-row">
            <span>{selectedPkg === 'growth' ? pkgDisplayName + t.firstMoTag : pkgDisplayName}</span>
            <span>{formatINR(pkg.firstMonth)}</span>
          </div>
          {addonEnabled && (
            <div className="summary-row">
              <span>{t.summaryAddonLabel}</span>
              <span>+₹2,000</span>
            </div>
          )}
          <div className="summary-row total">
            <span>{t.summaryTotalLabel}</span>
            <span>{formatINR(month1Total)}</span>
          </div>
          <div className="summary-subnote">
            {t.recurringPrefix}
            {formatINR(month2Total)}
            {t.recurringSuffix}
          </div>

          <div className="form-group">
            <label htmlFor="clientName">{t.lblName}</label>
            <input
              type="text"
              id="clientName"
              placeholder="e.g. Rahul Sharma"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="businessName">{t.lblBusiness}</label>
            <input
              type="text"
              id="businessName"
              placeholder="e.g. Glow Studio Salon"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="clientPhone">{t.lblPhone}</label>
            <input
              type="tel"
              id="clientPhone"
              placeholder="e.g. 9876543210"
              value={clientPhone}
              onChange={(e) => setClientPhone(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="igHandle">{t.lblIg}</label>
            <input
              type="text"
              id="igHandle"
              placeholder="e.g. @glowstudiosalon"
              value={igHandle}
              onChange={(e) => setIgHandle(e.target.value)}
            />
          </div>

          <button type="button" className="btn-primary" onClick={handleSubmitBooking}>
            {t.btnSubmit}
          </button>

          <div className="secondary-actions">
            <button type="button" className="btn-secondary" onClick={handleCopySummary}>
              {t.btnCopy}
            </button>
            <button type="button" className="btn-secondary" onClick={handleDownloadReceipt}>
              {t.btnPrint}
            </button>
          </div>
          {showToast && <div className="toast">{t.toastMsg}</div>}
        </div>
      </div>
    </div>
  );
}
