// Opens the customer's UPI app for a payment a shop asked for in Sale Buddy.
//
// The link looks like /pay/#pa=<UPI ID>&pn=<shop>&tn=<note>&l=<language>&am=<amount>.
// Everything after the # stays in the customer's browser: browsers never send
// it to the website. This page keeps nothing and loads nothing from elsewhere.
(function () {
  'use strict';

  var STRINGS = {
    en: {
      title: 'Pay by UPI',
      paymentTo: 'Payment to',
      for: 'For',
      upiId: 'UPI ID',
      pay: 'Pay with a UPI app',
      iphone: 'On iPhone, choose your UPI app:',
      computer: 'Open this link on the phone that has your UPI app, or pay to the UPI ID above.',
      other: 'Pay a different amount',
      copy: 'Copy UPI ID',
      copied: 'Copied',
      refused: 'If your UPI app does not open or refuses, copy the UPI ID and pay from inside the app.',
      safety: "Sale Buddy, the shop's billing app, only shows this page. It does not receive or check the payment: your UPI app pays the UPI ID above directly. Pay only if you know this shop and the name in your UPI app matches it.",
      noApp: 'No UPI app opened on this phone. Copy the UPI ID and pay from inside your UPI app.',
      brokenTitle: 'This payment link is not complete',
      broken: 'Ask the shop to send it again.',
      footer: 'Billing by Sale Buddy'
    },
    hi: {
      title: 'UPI से भुगतान',
      paymentTo: 'भुगतान पाने वाला',
      for: 'किसलिए',
      upiId: 'UPI आईडी',
      pay: 'UPI ऐप से भुगतान करें',
      iphone: 'iPhone पर, अपना UPI ऐप चुनें:',
      computer: 'यह लिंक उस फ़ोन पर खोलें जिसमें आपका UPI ऐप है, या ऊपर दी गई UPI आईडी पर भुगतान करें।',
      other: 'दूसरी राशि का भुगतान करें',
      copy: 'UPI आईडी कॉपी करें',
      copied: 'कॉपी हो गई',
      refused: 'अगर आपका UPI ऐप नहीं खुलता या भुगतान नहीं लेता, तो UPI आईडी कॉपी करें और ऐप के अंदर से भुगतान करें।',
      safety: 'Sale Buddy, दुकान का बिलिंग ऐप, सिर्फ़ यह पेज दिखाता है। वह भुगतान न लेता है, न जाँचता है: आपका UPI ऐप ऊपर दी गई UPI आईडी पर सीधे भुगतान करता है। भुगतान तभी करें जब आप इस दुकान को जानते हों और आपके UPI ऐप में दिखा नाम उससे मिलता हो।',
      noApp: 'इस फ़ोन पर कोई UPI ऐप नहीं खुला। UPI आईडी कॉपी करें और अपने UPI ऐप के अंदर से भुगतान करें।',
      brokenTitle: 'यह भुगतान लिंक पूरा नहीं है',
      broken: 'दुकान से इसे फिर से भेजने को कहें।',
      footer: 'Sale Buddy से बिलिंग'
    },
    gu: {
      title: 'UPI થી ચુકવણી',
      paymentTo: 'ચુકવણી મેળવનાર',
      for: 'શેના માટે',
      upiId: 'UPI ID',
      pay: 'UPI ઍપથી ચુકવણી કરો',
      iphone: 'iPhone પર, તમારી UPI ઍપ પસંદ કરો:',
      computer: 'આ લિંક એ ફોન પર ખોલો જેમાં તમારી UPI ઍપ છે, અથવા ઉપરના UPI ID પર ચુકવણી કરો.',
      other: 'બીજી રકમ ચૂકવો',
      copy: 'UPI ID કૉપિ કરો',
      copied: 'કૉપિ થઈ ગયું',
      refused: 'જો તમારી UPI ઍપ ન ખૂલે કે ચુકવણી ન સ્વીકારે, તો UPI ID કૉપિ કરીને ઍપની અંદરથી ચુકવણી કરો.',
      safety: 'Sale Buddy, દુકાનની બિલિંગ ઍપ, ફક્ત આ પેજ બતાવે છે. તે ચુકવણી મેળવતી કે તપાસતી નથી: તમારી UPI ઍપ ઉપરના UPI ID પર સીધી ચુકવણી કરે છે. તમે આ દુકાનને ઓળખતા હો અને તમારી UPI ઍપમાં દેખાતું નામ તેની સાથે મળતું હોય તો જ ચુકવણી કરો.',
      noApp: 'આ ફોન પર કોઈ UPI ઍપ ખૂલી નહીં. UPI ID કૉપિ કરો અને તમારી UPI ઍપની અંદરથી ચુકવણી કરો.',
      brokenTitle: 'આ ચુકવણી લિંક અધૂરી છે',
      broken: 'દુકાનને તે ફરીથી મોકલવા કહો.',
      footer: 'Sale Buddy દ્વારા બિલિંગ'
    },
    kn: {
      title: 'UPI ಮೂಲಕ ಪಾವತಿ',
      paymentTo: 'ಪಾವತಿ ಪಡೆಯುವವರು',
      for: 'ಯಾವುದಕ್ಕಾಗಿ',
      upiId: 'UPI ಐಡಿ',
      pay: 'UPI ಆ್ಯಪ್‌ನಿಂದ ಪಾವತಿಸಿ',
      iphone: 'iPhone ನಲ್ಲಿ, ನಿಮ್ಮ UPI ಆ್ಯಪ್ ಆಯ್ಕೆಮಾಡಿ:',
      computer: 'ನಿಮ್ಮ UPI ಆ್ಯಪ್ ಇರುವ ಫೋನ್‌ನಲ್ಲಿ ಈ ಲಿಂಕ್ ತೆರೆಯಿರಿ, ಅಥವಾ ಮೇಲಿನ UPI ಐಡಿಗೆ ಪಾವತಿಸಿ.',
      other: 'ಬೇರೆ ಮೊತ್ತ ಪಾವತಿಸಿ',
      copy: 'UPI ಐಡಿ ಕಾಪಿ ಮಾಡಿ',
      copied: 'ಕಾಪಿ ಆಯಿತು',
      refused: 'ನಿಮ್ಮ UPI ಆ್ಯಪ್ ತೆರೆಯದಿದ್ದರೆ ಅಥವಾ ಪಾವತಿ ನಿರಾಕರಿಸಿದರೆ, UPI ಐಡಿ ಕಾಪಿ ಮಾಡಿ ಆ್ಯಪ್‌ನೊಳಗಿಂದ ಪಾವತಿಸಿ.',
      safety: 'ಅಂಗಡಿಯ ಬಿಲ್ಲಿಂಗ್ ಆ್ಯಪ್ Sale Buddy ಈ ಪುಟವನ್ನು ಮಾತ್ರ ತೋರಿಸುತ್ತದೆ. ಅದು ಪಾವತಿಯನ್ನು ಪಡೆಯುವುದಿಲ್ಲ ಅಥವಾ ಪರಿಶೀಲಿಸುವುದಿಲ್ಲ: ನಿಮ್ಮ UPI ಆ್ಯಪ್ ಮೇಲಿನ UPI ಐಡಿಗೆ ನೇರವಾಗಿ ಪಾವತಿಸುತ್ತದೆ. ನಿಮಗೆ ಈ ಅಂಗಡಿ ಗೊತ್ತಿದ್ದರೆ ಮತ್ತು ನಿಮ್ಮ UPI ಆ್ಯಪ್‌ನಲ್ಲಿ ಕಾಣುವ ಹೆಸರು ಅದಕ್ಕೆ ಹೊಂದಿದರೆ ಮಾತ್ರ ಪಾವತಿಸಿ.',
      noApp: 'ಈ ಫೋನ್‌ನಲ್ಲಿ ಯಾವುದೇ UPI ಆ್ಯಪ್ ತೆರೆಯಲಿಲ್ಲ. UPI ಐಡಿ ಕಾಪಿ ಮಾಡಿ ನಿಮ್ಮ UPI ಆ್ಯಪ್‌ನೊಳಗಿಂದ ಪಾವತಿಸಿ.',
      brokenTitle: 'ಈ ಪಾವತಿ ಲಿಂಕ್ ಪೂರ್ಣವಾಗಿಲ್ಲ',
      broken: 'ಅದನ್ನು ಮತ್ತೆ ಕಳುಹಿಸಲು ಅಂಗಡಿಗೆ ಕೇಳಿ.',
      footer: 'Sale Buddy ಮೂಲಕ ಬಿಲ್ಲಿಂಗ್'
    },
    ta: {
      title: 'UPI மூலம் செலுத்துதல்',
      paymentTo: 'பணம் பெறுபவர்',
      for: 'எதற்காக',
      upiId: 'UPI ஐடி',
      pay: 'UPI ஆப் மூலம் செலுத்துங்கள்',
      iphone: 'iPhone-இல், உங்கள் UPI ஆப்பைத் தேர்ந்தெடுங்கள்:',
      computer: 'உங்கள் UPI ஆப் உள்ள போனில் இந்த இணைப்பைத் திறங்கள், அல்லது மேலே உள்ள UPI ஐடிக்குச் செலுத்துங்கள்.',
      other: 'வேறு தொகையைச் செலுத்துங்கள்',
      copy: 'UPI ஐடியை நகலெடுக்கவும்',
      copied: 'நகலெடுக்கப்பட்டது',
      refused: 'உங்கள் UPI ஆப் திறக்கவில்லை அல்லது மறுத்தால், UPI ஐடியை நகலெடுத்து ஆப்பின் உள்ளிருந்து செலுத்துங்கள்.',
      safety: 'கடையின் பில்லிங் ஆப்பான Sale Buddy இந்தப் பக்கத்தை மட்டுமே காட்டுகிறது. அது பணத்தைப் பெறுவதோ சரிபார்ப்பதோ இல்லை: உங்கள் UPI ஆப் மேலே உள்ள UPI ஐடிக்கு நேரடியாகச் செலுத்துகிறது. இந்தக் கடை உங்களுக்குத் தெரிந்து, உங்கள் UPI ஆப்பில் தெரியும் பெயர் அதனுடன் பொருந்தினால் மட்டுமே செலுத்துங்கள்.',
      noApp: 'இந்த போனில் எந்த UPI ஆப்பும் திறக்கவில்லை. UPI ஐடியை நகலெடுத்து உங்கள் UPI ஆப்பின் உள்ளிருந்து செலுத்துங்கள்.',
      brokenTitle: 'இந்தப் பணம் செலுத்தும் இணைப்பு முழுமையாக இல்லை',
      broken: 'இதை மீண்டும் அனுப்பும்படி கடையிடம் கேளுங்கள்.',
      footer: 'Sale Buddy மூலம் பில்லிங்'
    },
    te: {
      title: 'UPI ద్వారా చెల్లింపు',
      paymentTo: 'చెల్లింపు అందుకునేవారు',
      for: 'దేనికోసం',
      upiId: 'UPI ఐడి',
      pay: 'UPI యాప్‌తో చెల్లించండి',
      iphone: 'iPhone లో, మీ UPI యాప్‌ను ఎంచుకోండి:',
      computer: 'మీ UPI యాప్ ఉన్న ఫోన్‌లో ఈ లింక్‌ను తెరవండి, లేదా పైన ఉన్న UPI ఐడికి చెల్లించండి.',
      other: 'వేరే మొత్తం చెల్లించండి',
      copy: 'UPI ఐడి కాపీ చేయండి',
      copied: 'కాపీ అయింది',
      refused: 'మీ UPI యాప్ తెరుచుకోకపోతే లేదా తిరస్కరిస్తే, UPI ఐడిని కాపీ చేసి యాప్ లోపలి నుండి చెల్లించండి.',
      safety: 'దుకాణం బిల్లింగ్ యాప్ అయిన Sale Buddy ఈ పేజీని మాత్రమే చూపిస్తుంది. అది చెల్లింపును అందుకోదు, తనిఖీ చేయదు: మీ UPI యాప్ పైన ఉన్న UPI ఐడికి నేరుగా చెల్లిస్తుంది. ఈ దుకాణం మీకు తెలిసి, మీ UPI యాప్‌లో కనిపించే పేరు దానితో సరిపోలితేనే చెల్లించండి.',
      noApp: 'ఈ ఫోన్‌లో ఏ UPI యాప్ తెరుచుకోలేదు. UPI ఐడిని కాపీ చేసి మీ UPI యాప్ లోపలి నుండి చెల్లించండి.',
      brokenTitle: 'ఈ చెల్లింపు లింక్ పూర్తిగా లేదు',
      broken: 'దీన్ని మళ్లీ పంపమని దుకాణాన్ని అడగండి.',
      footer: 'Sale Buddy ద్వారా బిల్లింగ్'
    },
    ur: {
      title: 'UPI سے ادائیگی',
      paymentTo: 'ادائیگی وصول کرنے والا',
      for: 'کس لیے',
      upiId: 'UPI آئی ڈی',
      pay: 'UPI ایپ سے ادائیگی کریں',
      iphone: 'iPhone پر، اپنی UPI ایپ چنیں:',
      computer: 'یہ لنک اس فون پر کھولیں جس میں آپ کی UPI ایپ ہے، یا اوپر دی گئی UPI آئی ڈی پر ادائیگی کریں۔',
      other: 'کوئی اور رقم ادا کریں',
      copy: 'UPI آئی ڈی کاپی کریں',
      copied: 'کاپی ہو گئی',
      refused: 'اگر آپ کی UPI ایپ نہ کھلے یا ادائیگی سے انکار کرے تو UPI آئی ڈی کاپی کریں اور ایپ کے اندر سے ادائیگی کریں۔',
      safety: 'دکان کی بلنگ ایپ Sale Buddy صرف یہ صفحہ دکھاتی ہے۔ وہ ادائیگی نہ وصول کرتی ہے نہ جانچتی ہے: آپ کی UPI ایپ اوپر دی گئی UPI آئی ڈی پر براہ راست ادائیگی کرتی ہے۔ ادائیگی صرف تب کریں جب آپ اس دکان کو جانتے ہوں اور آپ کی UPI ایپ میں دکھایا گیا نام اس سے ملتا ہو۔',
      noApp: 'اس فون پر کوئی UPI ایپ نہیں کھلی۔ UPI آئی ڈی کاپی کریں اور اپنی UPI ایپ کے اندر سے ادائیگی کریں۔',
      brokenTitle: 'یہ ادائیگی کا لنک مکمل نہیں ہے',
      broken: 'دکان سے اسے دوبارہ بھیجنے کو کہیں۔',
      footer: 'Sale Buddy سے بلنگ'
    }
  };
  var RTL = { ur: true };

  // The same UPI ID rule as the app (lib/services/upi_payment.dart).
  var UPI_ID = /^[a-zA-Z0-9._-]{2,256}@[a-zA-Z0-9]{2,64}$/;
  var AMOUNT = /^\d{1,8}(\.\d{1,2})?$/;
  // Control characters and the marks that reorder text, so a name cannot
  // pretend to be another.
  var HIDDEN = /[\u0000-\u001f\u007f-\u009f؜​-‏‪-‮⁦-⁩﻿]/g;

  function byId(id) {
    return document.getElementById(id);
  }

  function text(value, max) {
    return (value || '').replace(HIDDEN, '').replace(/\s+/g, ' ').trim().slice(0, max);
  }

  var params;
  try {
    params = new URLSearchParams(window.location.hash.replace(/^#/, ''));
  } catch (error) {
    params = new URLSearchParams('');
  }

  var language = (params.get('l') || '').toLowerCase();
  if (!STRINGS[language]) language = 'en';
  var words = STRINGS[language];
  document.documentElement.lang = language;
  document.documentElement.dir = RTL[language] ? 'rtl' : 'ltr';
  document.title = words.title;
  var labelled = document.querySelectorAll('[data-text]');
  for (var i = 0; i < labelled.length; i++) {
    var key = labelled[i].getAttribute('data-text');
    if (words[key]) labelled[i].textContent = words[key];
  }

  var upiId = (params.get('pa') || '').trim();
  var amountText = (params.get('am') || '').trim();
  var amount = AMOUNT.test(amountText) ? Number(amountText) : 0;
  if (!UPI_ID.test(upiId) || !(amount > 0)) {
    byId('broken').hidden = false;
    return;
  }
  var shop = text(params.get('pn'), 100);
  var note = text(params.get('tn'), 80);

  function query(withAmount) {
    var parts = [
      'pa=' + encodeURIComponent(upiId),
      'pn=' + encodeURIComponent(shop || upiId)
    ];
    if (withAmount) parts.push('am=' + amount.toFixed(2));
    parts.push('cu=INR');
    if (note) parts.push('tn=' + encodeURIComponent(note));
    return parts.join('&');
  }

  var shown;
  try {
    shown = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);
  } catch (error) {
    shown = '₹' + amount.toFixed(2);
  }

  byId('shop').textContent = shop || upiId;
  byId('amount').textContent = shown;
  byId('upi').textContent = upiId;
  if (note) {
    byId('note').textContent = note;
    byId('note-row').hidden = false;
  }

  var agent = navigator.userAgent || '';
  var iphone = /iPhone|iPad|iPod/.test(agent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var android = /Android/i.test(agent);

  byId('pay').href = 'upi://pay?' + query(true);
  byId('other').href = 'upi://pay?' + query(false);
  if (iphone) {
    // iPhone has no chooser for upi:// links, so each app gets its own.
    byId('pay').hidden = true;
    byId('other').hidden = true;
    byId('iphone').hidden = false;
    byId('app-gpay').href = 'tez://upi/pay?' + query(true);
    byId('app-phonepe').href = 'phonepe://pay?' + query(true);
    byId('app-paytm').href = 'paytmmp://pay?' + query(true);
  } else if (!android) {
    byId('pay').hidden = true;
    byId('other').hidden = true;
    byId('computer').hidden = false;
  }

  // A phone with no UPI app ignores the link, so say so when the page is
  // still in front a moment after a tap.
  var waiting = 0;
  function left() {
    window.clearTimeout(waiting);
  }
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) left();
  });
  window.addEventListener('blur', left);
  window.addEventListener('pagehide', left);
  var openers = ['pay', 'other', 'app-gpay', 'app-phonepe', 'app-paytm'];
  for (var j = 0; j < openers.length; j++) {
    byId(openers[j]).addEventListener('click', function () {
      window.clearTimeout(waiting);
      byId('no-app').hidden = true;
      waiting = window.setTimeout(function () {
        if (!document.hidden) byId('no-app').hidden = false;
      }, 2500);
    });
  }

  var copy = byId('copy');
  copy.addEventListener('click', function () {
    function done() {
      copy.textContent = words.copied;
      window.setTimeout(function () {
        copy.textContent = words.copy;
      }, 2000);
    }
    function fallback() {
      var field = document.createElement('textarea');
      field.value = upiId;
      field.setAttribute('readonly', '');
      field.className = 'offscreen';
      document.body.appendChild(field);
      field.select();
      try {
        if (document.execCommand('copy')) done();
      } catch (error) {
        // The UPI ID is on the page to copy by hand.
      }
      document.body.removeChild(field);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(upiId).then(done, fallback);
    } else {
      fallback();
    }
  });

  byId('payment').hidden = false;
})();
