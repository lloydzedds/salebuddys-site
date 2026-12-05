// A shop's product catalogue: the customer picks what they need and sends the
// order to the shop on WhatsApp.
//
// The link looks like /shop/#<code>. This page asks the catalogue server for
// that code's products and shows them. The basket lives only in this page (no
// cookies, no storage) and leaves it only in the WhatsApp message the customer
// chooses to send.
(function () {
  'use strict';

  var STRINGS = {
    en: {
      title: 'Shop catalogue',
      loading: 'Loading the catalogue…',
      missingTitle: 'This catalogue is not available',
      missing: 'Ask the shop for a new link.',
      failedTitle: 'Could not load the catalogue',
      failed: 'Check your internet and try again.',
      retry: 'Try Again',
      intro: 'Choose what you need and send the order on WhatsApp.',
      noPhone: 'This shop has not given a WhatsApp number, so orders cannot be sent from this page. You can still see its products.',
      updated: 'Updated {date}',
      search: 'Search products',
      categories: 'Categories',
      all: 'All',
      productsOne: '{n} product',
      productsMany: '{n} products',
      noMatch: 'No products match your search.',
      more: 'Show more products',
      empty: 'This shop has not added any products yet.',
      outOfStock: 'Out of stock',
      priceLater: 'The shop will tell the price',
      add: 'Add',
      removeOne: 'Remove one',
      addOne: 'Add one',
      itemsOne: '{n} item',
      itemsMany: '{n} items',
      unpriced: 'prices to confirm',
      review: 'Review Order',
      reviewTitle: 'Your order',
      total: 'Total',
      yourName: 'Your name (optional)',
      note: 'Note for the shop (optional)',
      notePlaceholder: 'For example, delivery time or address',
      send: 'Send Order on WhatsApp',
      back: 'Back',
      disclaimer: 'Prices and stock come from the shop and may have changed. The shop confirms your order on WhatsApp.',
      footer: 'Billing by Sale Buddy',
      msgOrder: 'Order for {shop}',
      msgToConfirm: '(price to confirm)',
      msgName: 'Name',
      msgNote: 'Note',
      msgFrom: "Sent from the shop's catalogue:"
    },
    hi: {
      title: 'दुकान का कैटलॉग',
      loading: 'कैटलॉग खुल रहा है…',
      missingTitle: 'यह कैटलॉग उपलब्ध नहीं है',
      missing: 'दुकान से नया लिंक माँगें।',
      failedTitle: 'कैटलॉग नहीं खुल सका',
      failed: 'अपना इंटरनेट जाँचें और फिर से कोशिश करें।',
      retry: 'फिर से कोशिश करें',
      intro: 'जो चाहिए वह चुनें और ऑर्डर WhatsApp पर भेजें।',
      noPhone: 'इस दुकान ने WhatsApp नंबर नहीं दिया है, इसलिए इस पेज से ऑर्डर नहीं भेजा जा सकता। आप इसके उत्पाद देख सकते हैं।',
      updated: '{date} को अपडेट हुआ',
      search: 'उत्पाद खोजें',
      categories: 'श्रेणियाँ',
      all: 'सभी',
      productsOne: '{n} उत्पाद',
      productsMany: '{n} उत्पाद',
      noMatch: 'आपकी खोज से कोई उत्पाद नहीं मिला।',
      more: 'और उत्पाद दिखाएँ',
      empty: 'इस दुकान ने अभी कोई उत्पाद नहीं जोड़ा है।',
      outOfStock: 'स्टॉक खत्म',
      priceLater: 'कीमत दुकान बताएगी',
      add: 'जोड़ें',
      removeOne: 'एक कम करें',
      addOne: 'एक और जोड़ें',
      itemsOne: '{n} चीज़',
      itemsMany: '{n} चीज़ें',
      unpriced: 'कीमतें दुकान बताएगी',
      review: 'ऑर्डर देखें',
      reviewTitle: 'आपका ऑर्डर',
      total: 'कुल',
      yourName: 'आपका नाम (ज़रूरी नहीं)',
      note: 'दुकान के लिए नोट (ज़रूरी नहीं)',
      notePlaceholder: 'जैसे, डिलीवरी का समय या पता',
      send: 'WhatsApp पर ऑर्डर भेजें',
      back: 'वापस',
      disclaimer: 'कीमतें और स्टॉक दुकान से आते हैं और बदल चुके हो सकते हैं। दुकान WhatsApp पर आपका ऑर्डर पक्का करेगी।',
      footer: 'Sale Buddy से बिलिंग',
      msgOrder: '{shop} के लिए ऑर्डर',
      msgToConfirm: '(कीमत बताएँ)',
      msgName: 'नाम',
      msgNote: 'नोट',
      msgFrom: 'दुकान के कैटलॉग से भेजा गया:'
    },
    gu: {
      title: 'દુકાનનું કૅટલૉગ',
      loading: 'કૅટલૉગ ખૂલી રહ્યું છે…',
      missingTitle: 'આ કૅટલૉગ ઉપલબ્ધ નથી',
      missing: 'દુકાન પાસેથી નવી લિંક માગો.',
      failedTitle: 'કૅટલૉગ ખૂલી શક્યું નહીં',
      failed: 'તમારું ઇન્ટરનેટ તપાસો અને ફરી પ્રયાસ કરો.',
      retry: 'ફરી પ્રયાસ કરો',
      intro: 'તમને જે જોઈએ તે પસંદ કરો અને ઑર્ડર WhatsApp પર મોકલો.',
      noPhone: 'આ દુકાને WhatsApp નંબર આપ્યો નથી, તેથી આ પેજ પરથી ઑર્ડર મોકલી શકાતો નથી. તમે તેનાં ઉત્પાદનો જોઈ શકો છો.',
      updated: '{date} એ અપડેટ થયું',
      search: 'ઉત્પાદન શોધો',
      categories: 'શ્રેણીઓ',
      all: 'બધાં',
      productsOne: '{n} ઉત્પાદન',
      productsMany: '{n} ઉત્પાદનો',
      noMatch: 'તમારી શોધ સાથે કોઈ ઉત્પાદન મળ્યું નથી.',
      more: 'વધુ ઉત્પાદનો બતાવો',
      empty: 'આ દુકાને હજી કોઈ ઉત્પાદન ઉમેર્યું નથી.',
      outOfStock: 'સ્ટોક નથી',
      priceLater: 'કિંમત દુકાન જણાવશે',
      add: 'ઉમેરો',
      removeOne: 'એક ઓછું કરો',
      addOne: 'એક વધુ ઉમેરો',
      itemsOne: '{n} વસ્તુ',
      itemsMany: '{n} વસ્તુઓ',
      unpriced: 'કિંમતો દુકાન જણાવશે',
      review: 'ઑર્ડર જુઓ',
      reviewTitle: 'તમારો ઑર્ડર',
      total: 'કુલ',
      yourName: 'તમારું નામ (જરૂરી નથી)',
      note: 'દુકાન માટે નોંધ (જરૂરી નથી)',
      notePlaceholder: 'જેમ કે, ડિલિવરીનો સમય કે સરનામું',
      send: 'WhatsApp પર ઑર્ડર મોકલો',
      back: 'પાછા',
      disclaimer: 'કિંમતો અને સ્ટોક દુકાન તરફથી આવે છે અને બદલાયેલા હોઈ શકે છે. દુકાન WhatsApp પર તમારો ઑર્ડર પાકો કરશે.',
      footer: 'Sale Buddy દ્વારા બિલિંગ',
      msgOrder: '{shop} માટે ઑર્ડર',
      msgToConfirm: '(કિંમત જણાવો)',
      msgName: 'નામ',
      msgNote: 'નોંધ',
      msgFrom: 'દુકાનના કૅટલૉગમાંથી મોકલ્યું:'
    },
    kn: {
      title: 'ಅಂಗಡಿಯ ಕ್ಯಾಟಲಾಗ್',
      loading: 'ಕ್ಯಾಟಲಾಗ್ ತೆರೆಯುತ್ತಿದೆ…',
      missingTitle: 'ಈ ಕ್ಯಾಟಲಾಗ್ ಲಭ್ಯವಿಲ್ಲ',
      missing: 'ಅಂಗಡಿಯಿಂದ ಹೊಸ ಲಿಂಕ್ ಕೇಳಿ.',
      failedTitle: 'ಕ್ಯಾಟಲಾಗ್ ತೆರೆಯಲು ಆಗಲಿಲ್ಲ',
      failed: 'ನಿಮ್ಮ ಇಂಟರ್ನೆಟ್ ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
      retry: 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ',
      intro: 'ನಿಮಗೆ ಬೇಕಾದುದನ್ನು ಆಯ್ಕೆಮಾಡಿ, ಆರ್ಡರ್ ಅನ್ನು WhatsApp ನಲ್ಲಿ ಕಳುಹಿಸಿ.',
      noPhone: 'ಈ ಅಂಗಡಿ WhatsApp ಸಂಖ್ಯೆ ನೀಡಿಲ್ಲ, ಹಾಗಾಗಿ ಈ ಪುಟದಿಂದ ಆರ್ಡರ್ ಕಳುಹಿಸಲು ಆಗುವುದಿಲ್ಲ. ನೀವು ಅದರ ಉತ್ಪನ್ನಗಳನ್ನು ನೋಡಬಹುದು.',
      updated: '{date} ರಂದು ನವೀಕರಿಸಲಾಗಿದೆ',
      search: 'ಉತ್ಪನ್ನ ಹುಡುಕಿ',
      categories: 'ವರ್ಗಗಳು',
      all: 'ಎಲ್ಲವೂ',
      productsOne: '{n} ಉತ್ಪನ್ನ',
      productsMany: '{n} ಉತ್ಪನ್ನಗಳು',
      noMatch: 'ನಿಮ್ಮ ಹುಡುಕಾಟಕ್ಕೆ ಯಾವ ಉತ್ಪನ್ನವೂ ಸಿಗಲಿಲ್ಲ.',
      more: 'ಇನ್ನಷ್ಟು ಉತ್ಪನ್ನಗಳನ್ನು ತೋರಿಸಿ',
      empty: 'ಈ ಅಂಗಡಿ ಇನ್ನೂ ಯಾವುದೇ ಉತ್ಪನ್ನ ಸೇರಿಸಿಲ್ಲ.',
      outOfStock: 'ದಾಸ್ತಾನು ಇಲ್ಲ',
      priceLater: 'ಬೆಲೆಯನ್ನು ಅಂಗಡಿ ತಿಳಿಸುತ್ತದೆ',
      add: 'ಸೇರಿಸಿ',
      removeOne: 'ಒಂದು ಕಡಿಮೆ ಮಾಡಿ',
      addOne: 'ಇನ್ನೊಂದು ಸೇರಿಸಿ',
      itemsOne: '{n} ವಸ್ತು',
      itemsMany: '{n} ವಸ್ತುಗಳು',
      unpriced: 'ಬೆಲೆಗಳನ್ನು ಅಂಗಡಿ ತಿಳಿಸುತ್ತದೆ',
      review: 'ಆರ್ಡರ್ ನೋಡಿ',
      reviewTitle: 'ನಿಮ್ಮ ಆರ್ಡರ್',
      total: 'ಒಟ್ಟು',
      yourName: 'ನಿಮ್ಮ ಹೆಸರು (ಬೇಕಿದ್ದರೆ)',
      note: 'ಅಂಗಡಿಗೆ ಟಿಪ್ಪಣಿ (ಬೇಕಿದ್ದರೆ)',
      notePlaceholder: 'ಉದಾಹರಣೆಗೆ, ಡೆಲಿವರಿ ಸಮಯ ಅಥವಾ ವಿಳಾಸ',
      send: 'WhatsApp ನಲ್ಲಿ ಆರ್ಡರ್ ಕಳುಹಿಸಿ',
      back: 'ಹಿಂದೆ',
      disclaimer: 'ಬೆಲೆ ಮತ್ತು ದಾಸ್ತಾನು ಅಂಗಡಿಯಿಂದ ಬರುತ್ತವೆ, ಅವು ಬದಲಾಗಿರಬಹುದು. ಅಂಗಡಿ WhatsApp ನಲ್ಲಿ ನಿಮ್ಮ ಆರ್ಡರ್ ಖಚಿತಪಡಿಸುತ್ತದೆ.',
      footer: 'Sale Buddy ಮೂಲಕ ಬಿಲ್ಲಿಂಗ್',
      msgOrder: 'ಆರ್ಡರ್: {shop}',
      msgToConfirm: '(ಬೆಲೆ ತಿಳಿಸಿ)',
      msgName: 'ಹೆಸರು',
      msgNote: 'ಟಿಪ್ಪಣಿ',
      msgFrom: 'ಅಂಗಡಿಯ ಕ್ಯಾಟಲಾಗ್‌ನಿಂದ ಕಳುಹಿಸಲಾಗಿದೆ:'
    },
    ta: {
      title: 'கடையின் பொருள் பட்டியல்',
      loading: 'பட்டியல் திறக்கிறது…',
      missingTitle: 'இந்தப் பட்டியல் கிடைக்கவில்லை',
      missing: 'கடையிடம் புதிய இணைப்பைக் கேளுங்கள்.',
      failedTitle: 'பட்டியலைத் திறக்க முடியவில்லை',
      failed: 'உங்கள் இணையத்தைச் சரிபார்த்து மீண்டும் முயலுங்கள்.',
      retry: 'மீண்டும் முயலுங்கள்',
      intro: 'உங்களுக்குத் தேவையானதைத் தேர்ந்தெடுத்து, ஆர்டரை WhatsApp-இல் அனுப்புங்கள்.',
      noPhone: 'இந்தக் கடை WhatsApp எண்ணைத் தரவில்லை, அதனால் இந்தப் பக்கத்திலிருந்து ஆர்டர் அனுப்ப முடியாது. அதன் பொருட்களைப் பார்க்கலாம்.',
      updated: '{date} அன்று புதுப்பிக்கப்பட்டது',
      search: 'பொருட்களைத் தேடுங்கள்',
      categories: 'வகைகள்',
      all: 'அனைத்தும்',
      productsOne: '{n} பொருள்',
      productsMany: '{n} பொருட்கள்',
      noMatch: 'நீங்கள் தேடியதற்குப் பொருட்கள் இல்லை.',
      more: 'மேலும் பொருட்களைக் காட்டு',
      empty: 'இந்தக் கடை இன்னும் எந்தப் பொருளையும் சேர்க்கவில்லை.',
      outOfStock: 'சரக்கு இல்லை',
      priceLater: 'விலையைக் கடை சொல்லும்',
      add: 'சேர்',
      removeOne: 'ஒன்றைக் குறை',
      addOne: 'ஒன்றைக் கூட்டு',
      itemsOne: '{n} பொருள்',
      itemsMany: '{n} பொருட்கள்',
      unpriced: 'விலைகளைக் கடை சொல்லும்',
      review: 'ஆர்டரைப் பாருங்கள்',
      reviewTitle: 'உங்கள் ஆர்டர்',
      total: 'மொத்தம்',
      yourName: 'உங்கள் பெயர் (தேவையெனில்)',
      note: 'கடைக்கான குறிப்பு (தேவையெனில்)',
      notePlaceholder: 'உதாரணமாக, டெலிவரி நேரம் அல்லது முகவரி',
      send: 'WhatsApp-இல் ஆர்டரை அனுப்புங்கள்',
      back: 'பின்செல்',
      disclaimer: 'விலைகளும் சரக்கும் கடையிலிருந்து வருகின்றன, அவை மாறியிருக்கலாம். கடை உங்கள் ஆர்டரை WhatsApp-இல் உறுதிசெய்யும்.',
      footer: 'Sale Buddy மூலம் பில்லிங்',
      msgOrder: 'ஆர்டர்: {shop}',
      msgToConfirm: '(விலையைச் சொல்லுங்கள்)',
      msgName: 'பெயர்',
      msgNote: 'குறிப்பு',
      msgFrom: 'கடையின் பட்டியலிலிருந்து அனுப்பப்பட்டது:'
    },
    te: {
      title: 'దుకాణం కేటలాగ్',
      loading: 'కేటలాగ్ తెరుచుకుంటోంది…',
      missingTitle: 'ఈ కేటలాగ్ అందుబాటులో లేదు',
      missing: 'కొత్త లింక్ కోసం దుకాణాన్ని అడగండి.',
      failedTitle: 'కేటలాగ్ తెరుచుకోలేదు',
      failed: 'మీ ఇంటర్నెట్‌ను తనిఖీ చేసి మళ్లీ ప్రయత్నించండి.',
      retry: 'మళ్లీ ప్రయత్నించండి',
      intro: 'మీకు కావలసినవి ఎంచుకుని, ఆర్డర్‌ను WhatsApp లో పంపండి.',
      noPhone: 'ఈ దుకాణం WhatsApp నంబర్ ఇవ్వలేదు, కాబట్టి ఈ పేజీ నుండి ఆర్డర్ పంపలేరు. దాని ఉత్పత్తులను మీరు చూడవచ్చు.',
      updated: '{date} న నవీకరించబడింది',
      search: 'ఉత్పత్తులను వెతకండి',
      categories: 'వర్గాలు',
      all: 'అన్నీ',
      productsOne: '{n} ఉత్పత్తి',
      productsMany: '{n} ఉత్పత్తులు',
      noMatch: 'మీరు వెతికిన దానికి ఏ ఉత్పత్తీ దొరకలేదు.',
      more: 'మరిన్ని ఉత్పత్తులు చూపించు',
      empty: 'ఈ దుకాణం ఇంకా ఏ ఉత్పత్తినీ జోడించలేదు.',
      outOfStock: 'నిల్వ లేదు',
      priceLater: 'ధరను దుకాణం చెబుతుంది',
      add: 'జోడించు',
      removeOne: 'ఒకటి తగ్గించు',
      addOne: 'ఇంకొకటి జోడించు',
      itemsOne: '{n} వస్తువు',
      itemsMany: '{n} వస్తువులు',
      unpriced: 'ధరలను దుకాణం చెబుతుంది',
      review: 'ఆర్డర్ చూడండి',
      reviewTitle: 'మీ ఆర్డర్',
      total: 'మొత్తం',
      yourName: 'మీ పేరు (అవసరమైతే)',
      note: 'దుకాణానికి గమనిక (అవసరమైతే)',
      notePlaceholder: 'ఉదాహరణకు, డెలివరీ సమయం లేదా చిరునామా',
      send: 'WhatsApp లో ఆర్డర్ పంపండి',
      back: 'వెనుకకు',
      disclaimer: 'ధరలు, నిల్వ దుకాణం నుండి వస్తాయి, అవి మారి ఉండవచ్చు. దుకాణం మీ ఆర్డర్‌ను WhatsApp లో నిర్ధారిస్తుంది.',
      footer: 'Sale Buddy ద్వారా బిల్లింగ్',
      msgOrder: '{shop} కోసం ఆర్డర్',
      msgToConfirm: '(ధర చెప్పండి)',
      msgName: 'పేరు',
      msgNote: 'గమనిక',
      msgFrom: 'దుకాణం కేటలాగ్ నుండి పంపబడింది:'
    },
    ur: {
      title: 'دکان کا کیٹلاگ',
      loading: 'کیٹلاگ کھل رہا ہے…',
      missingTitle: 'یہ کیٹلاگ دستیاب نہیں ہے',
      missing: 'دکان سے نیا لنک مانگیں۔',
      failedTitle: 'کیٹلاگ نہیں کھل سکا',
      failed: 'اپنا انٹرنیٹ چیک کریں اور دوبارہ کوشش کریں۔',
      retry: 'دوبارہ کوشش کریں',
      intro: 'جو چاہیے وہ چنیں اور آرڈر WhatsApp پر بھیجیں۔',
      noPhone: 'اس دکان نے WhatsApp نمبر نہیں دیا، اس لیے اس صفحے سے آرڈر نہیں بھیجا جا سکتا۔ آپ اس کی پروڈکٹس دیکھ سکتے ہیں۔',
      updated: '{date} کو اپ ڈیٹ ہوا',
      search: 'پروڈکٹس تلاش کریں',
      categories: 'زمرے',
      all: 'سب',
      productsOne: '{n} پروڈکٹ',
      productsMany: '{n} پروڈکٹس',
      noMatch: 'آپ کی تلاش سے کوئی پروڈکٹ نہیں ملی۔',
      more: 'مزید پروڈکٹس دکھائیں',
      empty: 'اس دکان نے ابھی کوئی پروڈکٹ شامل نہیں کی۔',
      outOfStock: 'اسٹاک ختم',
      priceLater: 'قیمت دکان بتائے گی',
      add: 'شامل کریں',
      removeOne: 'ایک کم کریں',
      addOne: 'ایک اور شامل کریں',
      itemsOne: '{n} چیز',
      itemsMany: '{n} چیزیں',
      unpriced: 'قیمتیں دکان بتائے گی',
      review: 'آرڈر دیکھیں',
      reviewTitle: 'آپ کا آرڈر',
      total: 'کل',
      yourName: 'آپ کا نام (اختیاری)',
      note: 'دکان کے لیے نوٹ (اختیاری)',
      notePlaceholder: 'مثلاً ڈیلیوری کا وقت یا پتا',
      send: 'WhatsApp پر آرڈر بھیجیں',
      back: 'واپس',
      disclaimer: 'قیمتیں اور اسٹاک دکان سے آتے ہیں اور بدل چکے ہو سکتے ہیں۔ دکان WhatsApp پر آپ کا آرڈر پکا کرے گی۔',
      footer: 'Sale Buddy سے بلنگ',
      msgOrder: '{shop} کے لیے آرڈر',
      msgToConfirm: '(قیمت بتائیں)',
      msgName: 'نام',
      msgNote: 'نوٹ',
      msgFrom: 'دکان کے کیٹلاگ سے بھیجا گیا:'
    }
  };
  var RTL = { ur: true };
  // Dates in each language, with the digits used everywhere else on the page.
  var DATE_LOCALES = {
    en: 'en-GB', hi: 'hi-IN', gu: 'gu-IN', kn: 'kn-IN', ta: 'ta-IN', te: 'te-IN', ur: 'ur-IN'
  };

  var API = 'https://asia-south1-project-107c0896-c98f-4e77-a41.cloudfunctions.net/catalogue';
  var PAGE = 'https://salebuddys.com/shop/#';
  var CODE = /^[a-z0-9]{6,20}$/;
  var PHOTO = /^[A-Za-z0-9_-]{1,128}$/;
  var PHONE = /^\d{8,15}$/;
  // Control characters and the marks that reorder text, so a name cannot
  // pretend to be another. The joiners U+200C and U+200D stay: Indian
  // languages and Urdu use them inside words.
  var HIDDEN = /[\u0000-\u001f\u007f-\u009f؜​‎‏‪-‮⁦-⁩﻿]/g;
  var MAX_QUANTITY = 999;
  var MAX_PRODUCTS = 5000;

  function has(object, key) {
    return Object.prototype.hasOwnProperty.call(object, key);
  }

  // Text from the shop or typed by the customer: one line, no hidden marks.
  function clean(value, max) {
    if (typeof value !== 'string' && typeof value !== 'number') return '';
    var result = String(value).replace(/\s+/g, ' ').replace(HIDDEN, '')
      .replace(/ {2,}/g, ' ').trim();
    if (result.length > max) {
      result = result.slice(0, max);
      // Do not keep half of a character written with two code units.
      if (/[\ud800-\udbff]$/.test(result)) result = result.slice(0, -1);
      result = result.trim();
    }
    return result;
  }

  function pickLanguage(value) {
    var code = String(value || '').toLowerCase();
    return has(STRINGS, code) ? code : 'en';
  }

  function fill(template, values) {
    return template.replace(/\{(\w+)\}/g, function (match, key) {
      return has(values, key) ? String(values[key]) : match;
    });
  }

  // 1,00,000 the Indian way, 100,000 the international way.
  function groupDigits(digits, indian) {
    if (!indian) return digits.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    if (digits.length <= 3) return digits;
    return digits.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + digits.slice(-3);
  }

  var formats = {};
  function formatter(indian, decimals) {
    var key = (indian ? 'in' : 'intl') + decimals;
    if (!has(formats, key)) {
      formats[key] = null;
      try {
        var format = new Intl.NumberFormat(indian ? 'en-IN' : 'en-US', {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals
        });
        // An old browser without the Indian locale groups the other way.
        if (format.format(1234567) === groupDigits('1234567', indian) + (decimals ? '.00' : '')) {
          formats[key] = format;
        }
      } catch (error) {
        formats[key] = null;
      }
    }
    return formats[key];
  }

  // Up to two decimals, none for whole amounts: 1,450 and 12.50.
  function formatNumber(value, indian) {
    var cents = Math.round(Math.abs(value) * 100);
    var whole = Math.floor(cents / 100);
    var part = cents % 100;
    var decimals = part ? 2 : 0;
    var format = formatter(indian, decimals);
    var shown = format ? format.format(cents / 100) :
      groupDigits(String(whole), indian) + (part ? '.' + (part < 10 ? '0' : '') + part : '');
    return (value < 0 && cents ? '-' : '') + shown;
  }

  function money(value, currency, indian) {
    var number = formatNumber(value, indian);
    return currency ? currency + ' ' + number : number;
  }

  // "2 kg", but just "3" for pieces.
  function quantityText(quantity, unit) {
    var lower = (unit || '').toLowerCase();
    return lower === '' || lower === 'pc' || lower === 'pcs' ? String(quantity) : quantity + ' ' + unit;
  }

  // The server's answer, checked and cleaned. Null when it is not a catalogue.
  function parseCatalogue(data) {
    if (!data || typeof data !== 'object' || !data.shop || typeof data.shop !== 'object' ||
        Object.prototype.toString.call(data.products) !== '[object Array]') {
      return null;
    }
    var phone = clean(data.shop.phone, 30).replace(/\D/g, '');
    var catalogue = {
      name: clean(data.shop.name, 100),
      phone: PHONE.test(phone) ? phone : '',
      address: clean(data.shop.address, 200),
      about: clean(data.shop.about, 300),
      lang: pickLanguage(data.lang),
      currency: clean(data.currency, 6),
      indian: data.indian === true,
      updated: typeof data.updated === 'number' && isFinite(data.updated) && data.updated > 0 ? data.updated : 0,
      products: [],
      categories: []
    };
    var seen = {};
    var categories = {};
    for (var i = 0; i < data.products.length && catalogue.products.length < MAX_PRODUCTS; i++) {
      var item = data.products[i];
      if (!item || typeof item !== 'object') continue;
      var id = item.id;
      if (typeof id !== 'number' || !isFinite(id) || Math.floor(id) !== id || has(seen, '#' + id)) continue;
      var name = clean(item.n, 200);
      if (!name) continue;
      var category = clean(item.c, 60);
      seen['#' + id] = true;
      if (category && !has(categories, '#' + category)) {
        categories['#' + category] = true;
        catalogue.categories.push(category);
      }
      catalogue.products.push({
        id: id,
        name: name,
        category: category,
        price: typeof item.p === 'number' && isFinite(item.p) && item.p > 0 ? item.p : 0,
        priceText: clean(item.pt, 60),
        unit: clean(item.u, 20),
        mrpText: clean(item.mt, 60),
        inStock: item.s !== 0 && item.s !== false,
        photo: typeof item.ph === 'string' && PHOTO.test(item.ph) ? item.ph : '',
        search: (name + ' ' + category).toLowerCase()
      });
    }
    return catalogue;
  }

  // Every word typed must appear in the name or the category.
  function searchTerms(typed) {
    var text = clean(typed, 60).toLowerCase();
    return text ? text.split(' ') : [];
  }

  function matches(product, terms, category) {
    if (category !== null && product.category !== category) return false;
    for (var i = 0; i < terms.length; i++) {
      if (product.search.indexOf(terms[i]) < 0) return false;
    }
    return true;
  }

  // Lines are {name, qty, unit, price}. Amounts add up in paise (or cents)
  // so 0.1 + 0.2 stays 0.3.
  function totals(lines) {
    var result = { count: lines.length, cents: 0, priced: 0, unpriced: 0 };
    for (var i = 0; i < lines.length; i++) {
      if (lines[i].price > 0) {
        result.cents += Math.round(lines[i].price * 100) * lines[i].qty;
        result.priced++;
      } else {
        result.unpriced++;
      }
    }
    return result;
  }

  function lineCents(line) {
    return Math.round(Math.round(line.price * 100) * line.qty);
  }

  // Loose goods sold by the kilo or the litre go up and down by half.
  var HALVES = ['kg', 'kgs', 'kilo', 'l', 'lt', 'ltr', 'litre', 'liter'];

  function stepFor(product) {
    return HALVES.indexOf(String(product.unit || '').toLowerCase()) >= 0 ? 0.5 : 1;
  }

  // order: {shop, code, currency, indian, lines, name, note}
  function buildMessage(order, words) {
    function amount(value) {
      return money(value, order.currency, order.indian);
    }
    var rows = [];
    for (var i = 0; i < order.lines.length; i++) {
      var line = order.lines[i];
      var row = (i + 1) + '. ' + line.name + ' – ' + quantityText(line.qty, line.unit);
      if (line.price > 0) {
        row += ' × ' + amount(line.price) + ' = ' + amount(lineCents(line) / 100);
      } else {
        row += ' ' + words.msgToConfirm;
      }
      rows.push(row);
    }
    var sum = totals(order.lines);
    var details = [];
    if (sum.priced) details.push(words.total + ': ' + amount(sum.cents / 100));
    if (order.name) details.push(words.msgName + ': ' + order.name);
    if (order.note) details.push(words.msgNote + ': ' + order.note);
    var blocks = [fill(words.msgOrder, { shop: order.shop }), rows.join('\n')];
    if (details.length) blocks.push(details.join('\n'));
    blocks.push(words.msgFrom + ' ' + PAGE + order.code);
    return blocks.join('\n\n');
  }

  function whatsAppLink(phone, message) {
    return 'https://wa.me/' + phone + '?text=' + encodeURIComponent(message);
  }

  function withQuery(base, query) {
    return base + (base.indexOf('?') < 0 ? '?' : '&') + query;
  }

  if (typeof document === 'undefined') {
    // Loaded by a check in Node rather than by a browser.
    if (typeof module === 'object' && module.exports) {
      module.exports = {
        STRINGS: STRINGS,
        clean: clean,
        pickLanguage: pickLanguage,
        fill: fill,
        groupDigits: groupDigits,
        formatNumber: formatNumber,
        money: money,
        quantityText: quantityText,
        parseCatalogue: parseCatalogue,
        searchTerms: searchTerms,
        matches: matches,
        totals: totals,
        buildMessage: buildMessage,
        whatsAppLink: whatsAppLink
      };
    }
    return;
  }

  // ---- The page ----

  function byId(id) {
    return document.getElementById(id);
  }

  function make(tag, className, text) {
    var element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function empty(element) {
    while (element.firstChild) element.removeChild(element.firstChild);
  }

  // Puts a sentence like "{n} items" into an element, with each value in its
  // own <bdi> so numbers and amounts keep their order in Urdu.
  function fillInto(element, template, values) {
    empty(element);
    var parts = template.split(/\{(\w+)\}/);
    for (var i = 0; i < parts.length; i++) {
      if (i % 2 === 0) {
        if (parts[i]) element.appendChild(document.createTextNode(parts[i]));
      } else {
        element.appendChild(make('bdi', '', has(values, parts[i]) ? String(values[parts[i]]) : ''));
      }
    }
  }

  var language = 'en';
  var words = STRINGS.en;

  function applyLanguage(code) {
    language = pickLanguage(code);
    words = STRINGS[language];
    document.documentElement.lang = language;
    document.documentElement.dir = RTL[language] ? 'rtl' : 'ltr';
    document.title = words.title;
    var i;
    var list = document.querySelectorAll('[data-text]');
    for (i = 0; i < list.length; i++) {
      var key = list[i].getAttribute('data-text');
      if (has(words, key)) list[i].textContent = words[key];
    }
    list = document.querySelectorAll('[data-placeholder]');
    for (i = 0; i < list.length; i++) {
      list[i].setAttribute('placeholder', words[list[i].getAttribute('data-placeholder')] || '');
    }
    list = document.querySelectorAll('[data-label]');
    for (i = 0; i < list.length; i++) {
      list[i].setAttribute('aria-label', words[list[i].getAttribute('data-label')] || '');
    }
  }

  // Until the shop's language arrives, use the phone's if the page has it.
  (function () {
    var wanted = navigator.languages || [navigator.language || navigator.userLanguage || ''];
    for (var i = 0; i < wanted.length; i++) {
      var code = String(wanted[i] || '').toLowerCase().split('-')[0];
      if (has(STRINGS, code)) {
        applyLanguage(code);
        return;
      }
    }
    applyLanguage('en');
  })();

  function readCode() {
    var value = window.location.hash.replace(/^#/, '');
    try {
      value = decodeURIComponent(value);
    } catch (error) {
      return '';
    }
    value = value.trim().toLowerCase();
    return CODE.test(value) ? value : '';
  }

  var base = API;
  var host = window.location.hostname;
  if (host === 'localhost' || host === '127.0.0.1') {
    // Local checks only: ?api=<url> serves a test catalogue.
    var custom = /[?&]api=([^&#]*)/.exec(window.location.search);
    if (custom) {
      try {
        var url = decodeURIComponent(custom[1]);
        if (/^https?:\/\/\S+$/.test(url)) base = url;
      } catch (error) {
        base = API;
      }
    }
  }

  var code = readCode();
  var shop = null;
  var products = [];
  var byKey = {};
  var basket = [];
  var quantities = {};
  var category = null;
  var terms = [];
  var reviewOpen = false;
  var pushed = false;
  var grid = byId('grid');
  // Cards for the first BATCH matches; BATCH more as the customer nears the end.
  var BATCH = 60;
  var limit = BATCH;
  var lazyPhotos = false;
  var photoWatcher = null;

  function amount(value) {
    return money(value, shop.currency, shop.indian);
  }

  function show(state) {
    byId('loading').hidden = state !== 'loading';
    byId('missing').hidden = state !== 'missing';
    byId('failed').hidden = state !== 'failed';
    byId('catalogue').hidden = state !== 'catalogue';
  }

  function load() {
    show('loading');
    var request = new XMLHttpRequest();
    var finished = false;
    function failed() {
      if (finished) return;
      finished = true;
      show('failed');
    }
    request.onload = function () {
      if (finished) return;
      if (request.status === 200) {
        var catalogue = null;
        try {
          catalogue = parseCatalogue(JSON.parse(request.responseText));
        } catch (error) {
          catalogue = null;
        }
        if (!catalogue) return failed();
        finished = true;
        showCatalogue(catalogue);
      } else if (request.status >= 400 && request.status < 500 &&
                 request.status !== 408 && request.status !== 429) {
        // 404 {"error":"not-found"}: the shop turned the catalogue off, or
        // the link is wrong. Trying again will not help.
        finished = true;
        show('missing');
      } else {
        failed();
      }
    };
    request.onerror = failed;
    request.ontimeout = failed;
    request.open('GET', withQuery(base, 'c=' + encodeURIComponent(code)), true);
    request.timeout = 30000;
    request.send();
  }

  function setLine(id, text) {
    byId(id).textContent = text;
    byId(id).hidden = !text;
  }

  function formatDate(time) {
    var date = new Date(time);
    if (isNaN(date.getTime())) return '';
    try {
      return date.toLocaleDateString(DATE_LOCALES[language] + '-u-nu-latn', {
        day: 'numeric', month: 'long', year: 'numeric'
      });
    } catch (error) {
      var month = date.getMonth() + 1;
      var day = date.getDate();
      return date.getFullYear() + '-' + (month < 10 ? '0' : '') + month + '-' + (day < 10 ? '0' : '') + day;
    }
  }

  function firstLetter(name) {
    var first = name.charAt(0);
    if (/[\ud800-\udbff]/.test(first)) first = name.slice(0, 2);
    return first.toUpperCase();
  }

  function showCatalogue(catalogue) {
    shop = catalogue;
    products = catalogue.products;
    applyLanguage(catalogue.lang);
    var name = catalogue.name || words.title;
    document.title = name;
    byId('shop-name').textContent = name;
    setLine('shop-address', catalogue.address);
    setLine('shop-about', catalogue.about);
    var date = catalogue.updated ? formatDate(catalogue.updated) : '';
    if (date) {
      fillInto(byId('shop-updated'), words.updated, { date: date });
      byId('shop-updated').hidden = false;
    }
    byId('no-phone').hidden = !!catalogue.phone;
    buildChips(catalogue.categories);
    for (var i = 0; i < products.length; i++) byKey['#' + products[i].id] = products[i];
    lazyPhotos = 'loading' in HTMLImageElement.prototype;
    photoWatcher = !lazyPhotos && window.IntersectionObserver ?
      new IntersectionObserver(showPhoto, { rootMargin: '400px 0px' }) : null;
    byId('empty').hidden = products.length > 0;
    byId('tools').hidden = products.length === 0;
    applyFilter();
    show('catalogue');
  }

  function buildChips(categories) {
    var holder = byId('chips');
    empty(holder);
    if (!categories.length) {
      holder.hidden = true;
      return;
    }
    for (var i = -1; i < categories.length; i++) {
      var chip = make('button', 'chip', i < 0 ? words.all : categories[i]);
      chip.type = 'button';
      chip.setAttribute('data-category', String(i));
      chip.setAttribute('aria-pressed', i < 0 ? 'true' : 'false');
      holder.appendChild(chip);
    }
    holder.hidden = false;
  }

  function showPhoto(entries, observer) {
    for (var i = 0; i < entries.length; i++) {
      if (entries[i].isIntersecting || entries[i].intersectionRatio > 0) {
        var image = entries[i].target;
        image.src = image.getAttribute('data-src');
        observer.unobserve(image);
      }
    }
  }

  // A product's card, built the first time it is shown and kept: searching
  // and categories then only hide and show it.
  function buildCard(product) {
    var key = '#' + product.id;
    var card = make('div', product.inStock ? 'card' : 'card is-out');
    var photo = make('div', 'photo');
    var letter = make('span', 'letter', firstLetter(product.name));
    letter.setAttribute('aria-hidden', 'true');
    photo.appendChild(letter);
    if (product.photo) {
      var image = document.createElement('img');
      image.alt = '';
      var source = withQuery(base, 'c=' + encodeURIComponent(code) + '&p=' +
        encodeURIComponent(String(product.id)) + '&h=' + encodeURIComponent(product.photo));
      if (lazyPhotos) {
        image.setAttribute('loading', 'lazy');
        image.src = source;
      } else if (photoWatcher) {
        image.setAttribute('data-src', source);
        photoWatcher.observe(image);
      } else {
        image.src = source;
      }
      photo.appendChild(image);
    }
    card.appendChild(photo);

    card.appendChild(make('h2', 'name', product.name));

    var price = make('p', 'price');
    if (product.priceText) {
      price.appendChild(make('bdi', '', product.priceText));
    } else if (product.price > 0) {
      price.appendChild(make('bdi', '', amount(product.price)));
    } else {
      price.appendChild(make('span', 'ask', words.priceLater));
    }
    if (product.mrpText) {
      price.appendChild(document.createTextNode(' '));
      var mrp = make('s', 'mrp');
      mrp.appendChild(make('bdi', '', product.mrpText));
      price.appendChild(mrp);
    }
    card.appendChild(price);

    var action = make('div', 'action');
    var add = null;
    if (!product.inStock) {
      action.appendChild(make('p', 'out', words.outOfStock));
    } else if (shop.phone) {
      add = make('button', 'add', words.add);
      add.type = 'button';
      add.setAttribute('data-act', 'add');
      add.setAttribute('data-key', key);
      add.setAttribute('aria-label', words.add + ': ' + product.name);
      action.appendChild(add);
    }
    if (action.firstChild) card.appendChild(action);

    product.view = { card: card, action: action, add: add, stepper: null, shown: true };
    return product.view;
  }

  function makeStepper(product, small) {
    var key = '#' + product.id;
    var box = make('div', small ? 'stepper small' : 'stepper');
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', product.name);
    var minus = make('button', '', '−');
    minus.type = 'button';
    minus.setAttribute('data-act', 'dec');
    minus.setAttribute('data-key', key);
    minus.setAttribute('aria-label', words.removeOne);
    var count = make('span', 'qty');
    count.setAttribute('aria-live', 'polite');
    var plus = make('button', '', '+');
    plus.type = 'button';
    plus.setAttribute('data-act', 'inc');
    plus.setAttribute('data-key', key);
    plus.setAttribute('aria-label', words.addOne);
    box.appendChild(minus);
    box.appendChild(count);
    box.appendChild(plus);
    return { box: box, count: count, minus: minus, plus: plus };
  }

  function setStepper(stepper, quantity) {
    stepper.count.textContent = String(quantity);
    stepper.plus.disabled = quantity >= MAX_QUANTITY;
  }

  function updateCard(product) {
    var view = product.view;
    if (!view || !view.add) return;
    var quantity = quantities['#' + product.id] || 0;
    if (quantity > 0) {
      if (!view.stepper) {
        view.stepper = makeStepper(product, false);
        view.action.appendChild(view.stepper.box);
      }
      setStepper(view.stepper, quantity);
      var moveFocus = document.activeElement === view.add;
      view.add.hidden = true;
      view.stepper.box.hidden = false;
      if (moveFocus) view.stepper.plus.focus();
    } else if (view.stepper) {
      var hadFocus = view.stepper.box.contains(document.activeElement);
      view.stepper.box.hidden = true;
      view.add.hidden = false;
      if (hadFocus) view.add.focus();
    }
  }

  function orderLines() {
    var lines = [];
    for (var i = 0; i < basket.length; i++) {
      var product = byKey[basket[i]];
      lines.push({
        key: basket[i],
        name: product.name,
        qty: quantities[basket[i]],
        unit: product.unit,
        price: product.price
      });
    }
    return lines;
  }

  function updateBar() {
    var bar = byId('bar');
    var sum = totals(orderLines());
    if (!sum.count) {
      bar.hidden = true;
      document.body.classList.remove('has-bar');
      return;
    }
    fillInto(byId('bar-count'), sum.count === 1 ? words.itemsOne : words.itemsMany, { n: sum.count });
    byId('bar-total').textContent = sum.priced ? amount(sum.cents / 100) : '';
    byId('bar-total').hidden = !sum.priced;
    byId('bar-extra').textContent = sum.unpriced ? (sum.priced ? '+ ' : '') + words.unpriced : '';
    bar.hidden = false;
    document.body.classList.add('has-bar');
  }

  function change(key, step) {
    var product = byKey[key];
    if (!product || !product.inStock || !shop.phone) return;
    var before = quantities[key] || 0;
    var after = Math.max(0, Math.min(MAX_QUANTITY, before + step * stepFor(product)));
    after = Math.round(after * 100) / 100;
    if (after === before) return;
    if (after) {
      if (!before) basket.push(key);
      quantities[key] = after;
    } else {
      delete quantities[key];
      for (var i = 0; i < basket.length; i++) {
        if (basket[i] === key) {
          basket.splice(i, 1);
          break;
        }
      }
    }
    updateCard(product);
    updateBar();
    if (reviewOpen) {
      if (basket.length) renderReview();
      else closeReview(false);
    }
  }

  function renderReview() {
    var list = byId('lines');
    empty(list);
    var lines = orderLines();
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i];
      var item = make('li', 'line');

      var top = make('div', 'line-top');
      top.appendChild(make('span', 'line-name', line.name));
      var value = make('bdi', 'line-amount', line.price > 0 ? amount(lineCents(line) / 100) : '');
      value.dir = 'ltr';
      top.appendChild(value);
      item.appendChild(top);

      var bottom = make('div', 'line-bottom');
      var sum = make('span', 'calc');
      sum.appendChild(make('bdi', '', quantityText(line.qty, line.unit) +
        (line.price > 0 ? ' × ' + amount(line.price) : '')));
      if (!(line.price > 0)) {
        sum.appendChild(document.createTextNode(' · '));
        sum.appendChild(make('span', 'ask', words.priceLater));
      }
      bottom.appendChild(sum);
      var stepper = makeStepper(byKey[line.key], true);
      setStepper(stepper, line.qty);
      bottom.appendChild(stepper.box);
      item.appendChild(bottom);

      list.appendChild(item);
    }
    var total = totals(lines);
    byId('total-row').hidden = !total.priced;
    byId('review-total').textContent = amount(total.cents / 100);
    byId('review-extra').textContent = total.unpriced ? '+ ' + words.unpriced : '';
  }

  function openReview() {
    if (reviewOpen || !basket.length) return;
    renderReview();
    reviewOpen = true;
    byId('review').hidden = false;
    byId('page').setAttribute('aria-hidden', 'true');
    byId('bar').setAttribute('aria-hidden', 'true');
    document.body.classList.add('reviewing');
    // The phone's Back button closes the order instead of leaving the page.
    if (window.history && window.history.pushState) {
      try {
        window.history.pushState({ review: true }, '');
        pushed = true;
      } catch (error) {
        pushed = false;
      }
    }
    byId('review').scrollTop = 0;
    byId('review-box').focus();
  }

  function closeReview(fromHistory) {
    if (!reviewOpen) return;
    reviewOpen = false;
    byId('review').hidden = true;
    byId('page').removeAttribute('aria-hidden');
    byId('bar').removeAttribute('aria-hidden');
    document.body.classList.remove('reviewing');
    if (pushed) {
      pushed = false;
      if (!fromHistory) window.history.back();
    }
    if (!byId('bar').hidden) byId('review-open').focus();
  }

  // Shows the first `limit` products that match, building the cards not yet
  // built. Cards stay in the grid in the catalogue's order.
  function applyFilter() {
    var found = 0;
    var previous = null;
    for (var i = 0; i < products.length; i++) {
      var product = products[i];
      var visible = matches(product, terms, category);
      if (visible) {
        found++;
        if (found > limit) visible = false;
      }
      var view = product.view;
      if (!view && visible) {
        view = buildCard(product);
        grid.insertBefore(view.card, previous ? previous.nextSibling : grid.firstChild);
      }
      if (!view) continue;
      if (view.shown !== visible) {
        view.card.hidden = !visible;
        view.shown = visible;
      }
      previous = view.card;
    }
    fillInto(byId('count'), found === 1 ? words.productsOne : words.productsMany, { n: found });
    byId('none').hidden = found > 0 || products.length === 0;
    byId('more').hidden = found <= limit;
    if (moreWatcher && found > limit) {
      // Look again: if the end is still near, the next lot follows.
      moreWatcher.unobserve(byId('more'));
      moreWatcher.observe(byId('more'));
    }
  }

  function newFilter() {
    limit = BATCH;
    applyFilter();
    toFirstProduct();
  }

  function showMore() {
    limit += BATCH;
    applyFilter();
  }

  // The next lot of cards comes when the customer scrolls near the end. Old
  // browsers show the button to tap instead.
  var moreWatcher = window.IntersectionObserver ? new IntersectionObserver(function (entries) {
    for (var i = 0; i < entries.length; i++) {
      if (entries[i].isIntersecting && !byId('more').hidden) {
        showMore();
        return;
      }
    }
  }, { rootMargin: '0px 0px 1500px 0px' }) : null;

  // After a new search or category, start from the first product.
  function toFirstProduct() {
    var scrolled = window.pageYOffset || document.documentElement.scrollTop || 0;
    var top = grid.getBoundingClientRect().top + scrolled - byId('tools').offsetHeight - 8;
    if (scrolled > top) window.scrollTo(0, Math.max(0, top));
  }

  function nearestAction(target, stop) {
    while (target && target !== stop) {
      if (target.getAttribute && target.getAttribute('data-act')) return target;
      target = target.parentNode;
    }
    return null;
  }

  grid.addEventListener('click', function (event) {
    var button = nearestAction(event.target, grid);
    if (!button) return;
    change(button.getAttribute('data-key'), button.getAttribute('data-act') === 'dec' ? -1 : 1);
  });

  // Photos that fail to load leave the plain box with the first letter.
  grid.addEventListener('error', function (event) {
    if (event.target && event.target.tagName === 'IMG') event.target.hidden = true;
  }, true);

  byId('lines').addEventListener('click', function (event) {
    var button = nearestAction(event.target, byId('lines'));
    if (!button) return;
    var key = button.getAttribute('data-key');
    var act = button.getAttribute('data-act');
    change(key, act === 'dec' ? -1 : 1);
    if (!reviewOpen) return;
    // The list was drawn again: keep the focus on the same button.
    var again = byId('lines').querySelector('[data-act="' + act + '"][data-key="' + key + '"]');
    if (again && !again.disabled) again.focus();
    else byId('review-box').focus();
  });

  byId('chips').addEventListener('click', function (event) {
    var chip = event.target;
    while (chip && chip !== this && !chip.getAttribute('data-category')) chip = chip.parentNode;
    if (!chip || chip === this) return;
    var index = Number(chip.getAttribute('data-category'));
    category = index < 0 ? null : shop.categories[index];
    var chips = this.querySelectorAll('[data-category]');
    for (var i = 0; i < chips.length; i++) {
      chips[i].setAttribute('aria-pressed', chips[i] === chip ? 'true' : 'false');
    }
    newFilter();
  });

  var typing = 0;
  byId('search').addEventListener('input', function () {
    window.clearTimeout(typing);
    typing = window.setTimeout(function () {
      var next = searchTerms(byId('search').value);
      if (next.join(' ') === terms.join(' ')) return;
      terms = next;
      newFilter();
    }, 150);
  });
  byId('more').addEventListener('click', showMore);
  byId('search').addEventListener('keydown', function (event) {
    // Enter closes the phone's keyboard so the results show.
    if (event.key === 'Enter' || event.keyCode === 13) this.blur();
  });

  byId('review-open').addEventListener('click', openReview);
  byId('review-back').addEventListener('click', function () {
    closeReview(false);
  });
  document.addEventListener('keydown', function (event) {
    if (reviewOpen && (event.key === 'Escape' || event.key === 'Esc' || event.keyCode === 27)) {
      closeReview(false);
    }
  });
  window.addEventListener('popstate', function () {
    if (reviewOpen) closeReview(true);
  });

  byId('send').addEventListener('click', function () {
    if (!basket.length || !shop.phone) return;
    var message = buildMessage({
      shop: shop.name || words.title,
      code: code,
      currency: shop.currency,
      indian: shop.indian,
      lines: orderLines(),
      name: clean(byId('customer-name').value, 60),
      note: clean(byId('customer-note').value, 300)
    }, words);
    window.location.href = whatsAppLink(shop.phone, message);
  });

  byId('retry').addEventListener('click', load);

  // Another shop's link opened in the same tab.
  window.addEventListener('hashchange', function () {
    if (readCode() !== code) window.location.reload();
  });

  if (code) load();
  else show('missing');
})();
