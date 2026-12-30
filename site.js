(() => {
  const WA = 'https://wa.me/918888692991?text=';
  // English copy lives in index.html. Hindi and Marathi live here, under the same keys.
  const T = {
    hi: {
      title: 'फीनिक्स किचन अप्लायंसेज़ | चिमनी, हॉब, ओवन और बहुत कुछ, हडपसर, पुणे',
      skip: 'सीधे प्रोडक्ट्स पर जाएँ',
      nav1: 'प्रोडक्ट्स', nav2: 'आने से पहले', nav3: 'सर्विस', nav4: 'पता',
      h1: 'आपके नए किचन की हर ज़रूरत, हडपसर के एक ही शोरूम में।',
      lead: 'कई ब्रांड्स की चिमनी, हॉब, ओवन, माइक्रोवेव और वॉटर प्यूरीफायर। शोरूम पर आइए, तुलना कीजिए और हमारा ऑफर प्राइस पूछिए।',
      ctaWa: 'WhatsApp पर पूछें', maps: 'Google Maps में खोलें',
      c1s: 'चिमनी', c2s: 'हॉब', c3s: 'ओवन', c4s: 'माइक्रोवेव', c5s: 'वॉटर प्यूरीफायर',
      h2p: 'अपना अप्लायंस चुनें', subp: 'मॉडल तय नहीं है? कैटेगरी चुनें, हम WhatsApp पर आपकी मदद करेंगे।',
      all: 'सभी', c1: 'किचन चिमनी', c2: 'किचन हॉब', c3: 'किचन ओवन', c4: 'माइक्रोवेव', c5: 'वॉटर प्यूरीफायर',
      d1: 'ऐसी चौड़ाई चुनें जो आपके हॉब को पूरा ढके। आम साइज़ 60 सेमी और 90 सेमी हैं।',
      d2: 'बिल्ट-इन हॉब और कुकटॉप। हमें बताएँ कि कितने बर्नर चाहिए और प्लेटफॉर्म का साइज़ क्या है।',
      d3: 'बेकिंग और ग्रिलिंग के लिए बिल्ट-इन ओवन। कारपेंटर कैबिनेट का साइज़ तय करे, उससे पहले हमसे पूछ लें।',
      d4: 'किचन यूनिट में सफ़ाई से फिट होने वाले बिल्ट-इन माइक्रोवेव, रोज़ गर्म करने और पकाने के लिए।',
      d5: 'हमें बताएँ कि घर में नगरपालिका, बोरवेल या टैंकर का पानी आता है। सही प्यूरीफायर इसी पर निर्भर करता है।',
      disp: 'डिस्प्ले में', req: 'मँगवाने पर', brands: 'ब्रांड्स', askfor: 'हमसे पूछें',
      ask: 'WhatsApp पर ऑफर प्राइस पूछें',
      moreh: 'आपके घर के लिए और भी', m1: 'डिशवॉशर', m2: 'गीज़र', m3: 'पंखे',
      mored: 'साथ ही बिल्ट-इन रेफ्रिजरेटर, कुकिंग रेंज, वॉशिंग मशीन, ड्रायर, वैक्यूम क्लीनर, क्रशर, वाइन कूलर और किचन सिंक भी।',
      morecta: 'दूसरे प्रोडक्ट के बारे में पूछें',
      h2v: 'नया घर सजा रहे हैं? ये तीन चीज़ें साथ लाएँ।', subv: 'इनसे हम सही साइज़ सुझा पाते हैं, ताकि बाद में कुछ काटना या बदलना न पड़े।',
      photo: 'WhatsApp पर भेजें',
      b1: 'प्लेटफॉर्म का नाप', b1d: 'किचन प्लेटफॉर्म की लंबाई और गहराई, और छत तक की ऊँचाई।',
      b2: 'किचन की दीवार की फोटो', b2d: 'जिसमें खिड़की, गैस पॉइंट, पानी का पॉइंट और बिजली के सॉकेट दिखें।',
      b3: 'किचन की ड्रॉइंग, अगर हो तो', b3d: 'आपके मॉड्यूलर किचन डिज़ाइनर या कारपेंटर से मिल सकती है।',
      h2s: 'खरीदने के बाद भी हम आपके साथ हैं।',
      s1: 'ऑथराइज़्ड सर्विस सेंटर', s1d: 'फीनिक्स का अपना ऑथराइज़्ड सर्विस सेंटर है, इसलिए ज़रूरत पड़ने पर आपको पता है किसे कॉल करना है।',
      s2: 'कई ब्रांड, एक शोरूम', s2d: 'एक ही बार आकर ब्रांड्स की तुलना करें। कोई मॉडल डिस्प्ले में न हो, तो उसे मँगवाने के बारे में हमसे पूछें।',
      s3: 'किफ़ायती दाम', s3d: 'अपनी ज़रूरत और बजट बताएँ। हम WhatsApp पर ऑफर प्राइस भेजेंगे।',
      h2f: 'शोरूम पर आइए', addr: 'B1, सावित्री कॉम्प्लेक्स, जे.बी. ज्वेलर्स के सामने, ससाणे नगर, हडपसर, पुणे, महाराष्ट्र 411028',
      h2q: 'पूछताछ भेजें', subq: 'आपका संदेश WhatsApp में तैयार खुलेगा। आपको बस भेजना है।',
      fn: 'आपका नाम', fp: 'फोन नंबर', fc: 'आपको क्या चाहिए?', fm: 'संदेश (वैकल्पिक)',
      full: 'पूरा किचन सेटअप', other: 'कुछ और', send: 'WhatsApp पर आगे बढ़ें', call: 'कॉल करें',
      note: 'ब्रांड नाम उनके मालिकों के हैं। इस पेज की तस्वीरें केवल दर्शाने के लिए हैं, असली मॉडल की नहीं।',
      hh: 'हर दिन खुला', hr1: 'सुबह 10:00 से दोपहर 1:15', hr2: 'दोपहर 3:30 से रात 8:30'
    },
    mr: {
      title: 'फिनिक्स किचन अप्लायन्सेस | चिमणी, हॉब, ओव्हन आणि बरंच काही, हडपसर, पुणे',
      skip: 'थेट उत्पादनांकडे जा',
      nav1: 'उत्पादने', nav2: 'येण्याआधी', nav3: 'सर्व्हिस', nav4: 'पत्ता',
      h1: 'तुमच्या नव्या किचनसाठी सगळं काही, हडपसरच्या एकाच शोरूममध्ये.',
      lead: 'अनेक ब्रँडच्या चिमणी, हॉब, ओव्हन, मायक्रोवेव्ह आणि वॉटर प्युरिफायर. शोरूमला या, तुलना करा आणि आमची ऑफर किंमत विचारा.',
      ctaWa: 'WhatsApp वर विचारा', maps: 'Google Maps मध्ये उघडा',
      c1s: 'चिमणी', c2s: 'हॉब', c3s: 'ओव्हन', c4s: 'मायक्रोवेव्ह', c5s: 'वॉटर प्युरिफायर',
      h2p: 'तुम्हाला हवं ते उपकरण निवडा', subp: 'मॉडेल ठरलं नाही? प्रकार निवडा, आम्ही WhatsApp वर मदत करू.',
      all: 'सर्व', c1: 'किचन चिमणी', c2: 'किचन हॉब', c3: 'किचन ओव्हन', c4: 'मायक्रोवेव्ह', c5: 'वॉटर प्युरिफायर',
      d1: 'तुमचा हॉब पूर्ण झाकेल अशी रुंदी निवडा. नेहमीचे आकार 60 सेमी आणि 90 सेमी आहेत.',
      d2: 'बिल्ट-इन हॉब आणि कुकटॉप. किती बर्नर हवेत आणि ओट्याचा आकार किती आहे ते सांगा.',
      d3: 'बेकिंग आणि ग्रिलिंगसाठी बिल्ट-इन ओव्हन. सुताराने कॅबिनेटचा आकार ठरवण्याआधी आम्हाला विचारा.',
      d4: 'किचन युनिटमध्ये नीट बसणारे बिल्ट-इन मायक्रोवेव्ह, रोज गरम करण्यासाठी आणि शिजवण्यासाठी.',
      d5: 'घरी महापालिकेचं, बोअरवेलचं की टँकरचं पाणी येतं ते सांगा. योग्य प्युरिफायर त्यावरच ठरतो.',
      disp: 'डिस्प्लेमध्ये', req: 'मागणीनुसार', brands: 'ब्रँड', askfor: 'आम्हाला विचारा',
      ask: 'WhatsApp वर ऑफर किंमत विचारा',
      moreh: 'तुमच्या घरासाठी आणखी', m1: 'डिशवॉशर', m2: 'गिझर', m3: 'पंखे',
      mored: 'तसेच बिल्ट-इन रेफ्रिजरेटर, कुकिंग रेंज, वॉशिंग मशीन, ड्रायर, व्हॅक्यूम क्लीनर, क्रशर, वाइन कूलर आणि किचन सिंकही.',
      morecta: 'दुसऱ्या उत्पादनाबद्दल विचारा',
      h2v: 'नवीन घर सजवताय? या तीन गोष्टी सोबत आणा.', subv: 'त्यामुळे आम्ही योग्य आकार सुचवू शकतो आणि नंतर काही कापावं किंवा बदलावं लागत नाही.',
      photo: 'WhatsApp वर पाठवा',
      b1: 'ओट्याची मापं', b1d: 'किचन ओट्याची लांबी आणि खोली, आणि छतापर्यंतची उंची.',
      b2: 'किचनच्या भिंतीचा फोटो', b2d: 'त्यात खिडकी, गॅस पॉइंट, पाण्याचा पॉइंट आणि विजेचे सॉकेट दिसू द्या.',
      b3: 'किचनचं ड्रॉइंग, असेल तर', b3d: 'तुमच्या मॉड्युलर किचन डिझायनरकडून किंवा सुताराकडून ते मिळू शकतं.',
      h2s: 'खरेदीनंतरही आम्ही तुमच्यासोबत आहोत.',
      s1: 'अधिकृत सर्व्हिस सेंटर', s1d: 'फिनिक्सचं स्वतःचं अधिकृत सर्व्हिस सेंटर आहे, त्यामुळे गरज पडल्यास कोणाला कॉल करायचा हे तुम्हाला माहीत असतं.',
      s2: 'अनेक ब्रँड, एक शोरूम', s2d: 'एकाच भेटीत ब्रँडची तुलना करा. एखादं मॉडेल डिस्प्लेमध्ये नसेल, तर ते मागवण्याबद्दल आम्हाला विचारा.',
      s3: 'परवडणाऱ्या किमती', s3d: 'तुमची गरज आणि बजेट सांगा. आम्ही WhatsApp वर ऑफर किंमत पाठवू.',
      h2f: 'शोरूमला भेट द्या', addr: 'B1, सावित्री कॉम्प्लेक्स, जे.बी. ज्वेलर्ससमोर, ससाणे नगर, हडपसर, पुणे, महाराष्ट्र 411028',
      h2q: 'चौकशी पाठवा', subq: 'तुमचा मेसेज WhatsApp मध्ये तयार उघडेल. तुम्ही फक्त पाठवायचा आहे.',
      fn: 'तुमचं नाव', fp: 'फोन नंबर', fc: 'तुम्हाला काय हवं आहे?', fm: 'मेसेज (ऐच्छिक)',
      full: 'संपूर्ण किचन सेटअप', other: 'आणखी काही', send: 'WhatsApp वर पुढे जा', call: 'कॉल करा',
      note: 'ब्रँडची नावं त्यांच्या मालकांची आहेत. या पानावरील चित्रं फक्त कल्पनेसाठी आहेत, प्रत्यक्ष मॉडेलची नाहीत.',
      hh: 'दररोज उघडे', hr1: 'सकाळी 10:00 ते दुपारी 1:15', hr2: 'दुपारी 3:30 ते रात्री 8:30'
    }
  };
  // WhatsApp messages and form errors, in all three languages.
  const M = {
    en: { hello: 'Hello Phoenix Kitchen Appliances, I would like some help choosing appliances for my kitchen.', price: c => `Hello Phoenix Kitchen Appliances, please share your offer price for: ${c}.`, more: 'Hello Phoenix Kitchen Appliances, I am looking for another product: ', photo: 'Hello Phoenix Kitchen Appliances, I am setting up a new kitchen. I will send my measurements and photos here.', form: ['Hello Phoenix Kitchen Appliances,', 'Name', 'Phone', 'Looking for', 'Message'], eName: 'Please enter your name.', ePhone: 'Please enter a 10-digit mobile number.', shown: c => `Showing: ${c}`, now: ['Open now, until 1:15 PM', 'Open now, until 8:30 PM', 'Closed now, opens at 10 AM', 'Closed now, opens at 3:30 PM'] },
    hi: { hello: 'नमस्ते फीनिक्स किचन अप्लायंसेज़, मुझे अपने किचन के लिए अप्लायंस चुनने में मदद चाहिए।', price: c => `नमस्ते फीनिक्स किचन अप्लायंसेज़, कृपया इसका ऑफर प्राइस बताएँ: ${c}`, more: 'नमस्ते फीनिक्स किचन अप्लायंसेज़, मुझे यह प्रोडक्ट चाहिए: ', photo: 'नमस्ते फीनिक्स किचन अप्लायंसेज़, नया किचन तैयार हो रहा है। नाप और फोटो यहाँ भेज रहे हैं।', form: ['नमस्ते फीनिक्स किचन अप्लायंसेज़,', 'नाम', 'फोन', 'क्या चाहिए', 'संदेश'], eName: 'कृपया अपना नाम लिखें।', ePhone: 'कृपया 10 अंकों का मोबाइल नंबर लिखें।', shown: c => `दिखाया जा रहा है: ${c}`, now: ['अभी खुला है, दोपहर 1:15 तक', 'अभी खुला है, रात 8:30 तक', 'अभी बंद है, सुबह 10 बजे खुलेगा', 'अभी बंद है, दोपहर 3:30 बजे खुलेगा'] },
    mr: { hello: 'नमस्कार फिनिक्स किचन अप्लायन्सेस, मला माझ्या किचनसाठी उपकरणे निवडायला मदत हवी आहे.', price: c => `नमस्कार फिनिक्स किचन अप्लायन्सेस, कृपया याची ऑफर किंमत सांगा: ${c}`, more: 'नमस्कार फिनिक्स किचन अप्लायन्सेस, मला हे उत्पादन हवं आहे: ', photo: 'नमस्कार फिनिक्स किचन अप्लायन्सेस, नवीन किचन तयार होत आहे. मापं आणि फोटो इथे पाठवत आहोत.', form: ['नमस्कार फिनिक्स किचन अप्लायन्सेस,', 'नाव', 'फोन', 'काय हवं आहे', 'मेसेज'], eName: 'कृपया तुमचं नाव लिहा.', ePhone: 'कृपया 10 अंकी मोबाइल नंबर लिहा.', shown: c => `दाखवत आहोत: ${c}`, now: ['आता उघडे आहे, दुपारी 1:15 पर्यंत', 'आता उघडे आहे, रात्री 8:30 पर्यंत', 'आता बंद आहे, सकाळी 10 वाजता उघडेल', 'आता बंद आहे, दुपारी 3:30 वाजता उघडेल'] }
  };
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  T.en = { title: document.title };
  $$('[data-t]').forEach(e => { T.en[e.dataset.t] = e.textContent; });
  const KEY = { chimney: 'c1', hob: 'c2', oven: 'c3', microwave: 'c4', water: 'c5' };
  let lang = 'en', filter = 'all';

  const store = { get() { try { return localStorage.getItem('lang'); } catch { return null; } }, set(v) { try { localStorage.setItem('lang', v); } catch {} } };

  function setLang(l) {
    lang = T[l] ? l : 'en';
    document.documentElement.lang = lang;
    document.title = T[lang].title;
    $$('[data-t]').forEach(e => { e.textContent = T[lang][e.dataset.t] ?? T.en[e.dataset.t]; });
    $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
    $$('[data-wa]').forEach(a => {
      const k = a.dataset.wa, m = M[lang];
      a.href = WA + encodeURIComponent(KEY[k] ? m.price(T[lang][KEY[k]]) : m[k]);
      a.target = '_blank'; a.rel = 'noopener';
    });
    showNow();
    $$('.err').forEach(e => { if (e.textContent) e.textContent = M[lang][e.id === 'fn-e' ? 'eName' : 'ePhone']; });
  }

  // Opening hours in India time: 10:00-13:15 and 15:30-20:30, every day.
  function showNow() {
    const d = new Date(Date.now() + 330 * 60000), m = d.getUTCHours() * 60 + d.getUTCMinutes();
    const i = m >= 600 && m < 795 ? 0 : m >= 930 && m < 1230 ? 1 : m >= 795 && m < 930 ? 3 : 2;
    $$('[data-now]').forEach(e => { e.textContent = M[lang].now[i]; e.parentNode.classList.toggle('open', i < 2); });
  }

  function setFilter(f) {
    filter = f;
    $$('[data-f]').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === f));
    $$('.card').forEach(c => { c.hidden = f !== 'all' && c.dataset.c !== f; });
    $('.cards').classList.toggle('one', f !== 'all');
    $('#fstat').textContent = M[lang].shown(T[lang][KEY[f] || 'all']);
    if (KEY[f]) $('#fc').value = f;
  }

  $$('[data-lang]').forEach(b => b.addEventListener('click', () => { setLang(b.dataset.lang); store.set(lang); }));
  $$('[data-f]').forEach(b => b.addEventListener('click', () => setFilter(b.dataset.f)));

  const mobile = v => {
    const n = v.replace(/[०-९]/g, d => d.charCodeAt(0) - 0x966).replace(/\D/g, '').replace(/^(?:0091|91|0)(?=\d{10}$)/, '');
    return /^[6-9]\d{9}$/.test(n) ? n : '';
  };
  const mark = (i, msg) => { $('#' + i.id + '-e').textContent = msg; i.setAttribute('aria-invalid', !!msg); };
  $('#form').addEventListener('submit', e => {
    e.preventDefault();
    const n = $('#fn'), p = $('#fp'), c = $('#fc'), t = $('#fm').value.trim(), m = M[lang], ph = mobile(p.value);
    mark(n, n.value.trim() ? '' : m.eName); mark(p, ph ? '' : m.ePhone);
    const bad = $('[aria-invalid=true]', e.target);
    if (bad) return bad.focus();
    const L = m.form, lines = [L[0], `${L[1]}: ${n.value.trim()}`, `${L[2]}: ${ph}`, `${L[3]}: ${c.selectedOptions[0].textContent}`];
    if (t) lines.push(`${L[4]}: ${t}`);
    const go = Object.assign(document.createElement('a'), { href: WA + encodeURIComponent(lines.join('\n')), target: '_blank', rel: 'noopener' });
    document.body.append(go); go.click(); go.remove();
  });

  const q = new URLSearchParams(location.search).get('lang');
  setInterval(showNow, 30000);
  setLang(q && T[q] ? q : store.get() || 'en');
})();
