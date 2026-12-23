(() => {
  'use strict';

  const PHONE = '919356966488';
  const LANG_STORAGE_KEY = 'sai_ayurved_lang';
  const $ = (id) => document.getElementById(id);

  const TRANSLATIONS = {
    en: {
      pageTitle: 'Sai Ayurved Chikitsalay | Dr. Vikas Patil (BAMS)',
      annHours: 'Mon–Sat: <strong>8:00 AM – 10:00 PM</strong> · Sunday Closed',
      annFee: 'Consultation Fee: ₹200',
      annBot: '24/7 FAQ Assistant',
      brandName: 'SAI AYURVED',
      brandSub: 'CHIKITSALAY · JALGAON',
      navAbout: 'About',
      navServices: 'Services',
      navTopics: 'Health topics',
      navConsultation: 'Consultation',
      navContact: 'Contact',
      langLabel: 'Language',
      navCta: 'Request appointment',
      heroEyebrow: 'AYURVEDA · PANCHAKARMA · WELLNESS',
      heroTitle: 'Thoughtful care.<br><em>Rooted in Ayurveda.</em>',
      heroLead: 'Explore Ayurveda, understand your care options and connect with Dr. Vikas Patil (BAMS) for an in-person clinic visit in Jalgaon or a video-consultation request.',
      heroCtaPrimary: 'Request an appointment',
      heroCtaSecondary: 'Explore our services',
      factExpValue: '36 years',
      factExpLabel: 'Experience stated by doctor',
      factFeeValue: '₹200',
      factFeeLabel: 'Consultation fee',
      factHoursValue: 'Mon – Sat',
      factHoursLabel: '8 AM – 10 PM · Sun Closed',
      factBotValue: '24/7',
      factBotLabel: 'Automated FAQ assistant',
      cardKicker: 'SAI AYURVED CHIKITSALAY',
      hudFloatExp: '36 Years Experience',
      doctorName: 'Dr. Vikas Patil',
      tagTop: 'Consultation Fee: ₹200',
      tagBottom: 'Mon–Sat 8 AM–10 PM · Sun Off',
      hudDragHint: 'Drag or tap to interact in 3D ↻',
      trust1Title: 'Jalgaon clinic',
      trust1Sub: 'Near Bhaskar Market, Tagore Nagar',
      trust2Title: 'Doctor-led care',
      trust2Sub: 'Dr. Vikas Patil (BAMS · Reg. I-20231)',
      trust3Title: 'Consultation fee ₹200',
      trust3Sub: 'Transparent consultation charges',
      trust4Title: 'Mon–Sat · 8 AM – 10 PM',
      trust4Sub: 'Closed on Sundays (Weekly Off)',
      portraitName: 'DR. VIKAS PATIL',
      portraitDegree: 'BAMS (MUMBAI) · AYURVEDIC PRACTITIONER',
      portraitExp: '36 Years Experience · Reg. I-20231',
      aboutEyebrow: 'MEET YOUR DOCTOR',
      aboutTitle: 'Dr. Vikas Patil <em>(BAMS)</em>',
      aboutLead: 'A patient-centred approach to Ayurvedic care and health education.',
      aboutDesc: 'Dr. Vikas Patil is an Ayurvedic practitioner at Sai Ayurved Chikitsalay, Jalgaon, with 36 years of stated clinical experience. Consultations focus on understanding each person’s health history, discussing appropriate Ayurvedic options, and clearly explaining the scope and limitations of care.',
      credQualLabel: 'Qualification',
      credRegLabel: 'Registration number provided',
      credExpLabel: 'Experience stated',
      credExpValue: '36 years',
      credFeeLabel: 'Consultation fee',
      credFeeValue: '₹200',
      credOffLabel: 'Weekly off',
      credOffValue: 'Sunday (Closed)',
      aboutNote: 'The registration number and registering council name are verified against the practitioner’s original registration certificate.',
      aboutCta: 'Request a consultation',
      servicesEyebrow: 'HOW WE CAN HELP',
      servicesTitle: 'Clinic services',
      servicesLead: 'Learn about the services available at Sai Ayurved Chikitsalay. Suitability for any procedure is decided only after an individual clinical assessment.',
      srv1Tag: '₹200 Fee',
      srvClinicTag: 'In-Clinic',
      srvGuideTag: 'Guidance',
      srvLearnMore: 'View details',
      srv1Title: 'Ayurvedic consultation',
      srv1Desc: 'Individual discussion of health concerns, relevant medical history, diet, lifestyle and appropriate Ayurvedic care options.',
      srv2Title: 'Panchakarma',
      srv2Desc: 'Information about traditional Panchakarma therapies, pre-procedure preparation (Purvakarma) and post-procedure care.',
      srv3Title: 'Shirodhara',
      srv3Desc: 'Learn what this gentle oil-pouring procedure involves, who it may suit, and what clinical assessment is required beforehand.',
      srv4Title: 'Basti therapy',
      srv4Desc: 'Guidance on traditional Basti therapy, clinical eligibility, precautions and supervised clinic care.',
      srv5Title: 'Yoga & naturopathy guidance',
      srv5Desc: 'Practical wellness education on daily routine (Dinacharya), seasonal habits (Ritucharya), breathing and lifestyle.',
      srv6Title: 'Video consultation request',
      srv6Desc: 'Request an online video consultation from anywhere in India. The clinic confirms timing and fee details before the session.',
      srvEnquire: 'Enquire',
      srvHowItWorks: 'Request video call',
      galEyebrow: 'OUR CLINIC',
      galTitle: 'Inside Sai Ayurved Chikitsalay',
      galLead: 'Visit our Jalgaon clinic for personal consultations, traditional Panchakarma therapies and lifestyle guidance.',
      gal1Title: 'Consultation Chamber, Jalgaon',
      gal1Sub: 'Dr. Vikas Patil (BAMS, Mumbai) at Sai Ayurved Chikitsalay, Tagore Nagar.',
      gal2Title: 'Treatments & Panchakarma Overview',
      gal2Sub: 'Ayurvedic medicines, Panchakarma (Vaman, Virechan, Basti, Nasya, Raktamokshan) & diet guidance.',
      topicsEyebrow: 'HEALTH EDUCATION',
      topicsTitle: 'Health topics we can discuss',
      topicsLead: 'These are areas for general health education and consultation enquiries—not a claim that Ayurveda cures or replaces necessary modern medical care for any condition.',
      t1Title: 'Joint health & arthritis',
      t1Sub: 'Understanding symptoms and supportive care',
      t2Title: 'Vitiligo / white patches',
      t2Sub: 'Skin assessment and realistic expectations',
      t3Title: 'Weight management',
      t3Sub: 'Sustainable lifestyle and metabolic support',
      t4Title: 'Piles / haemorrhoids',
      t4Sub: 'Symptoms, diet and clinical evaluation',
      t5Title: 'Kidney stones',
      t5Sub: 'Medical evaluation and prevention habits',
      t6Title: 'Hair fall & scalp care',
      t6Sub: 'Possible causes and appropriate assessment',
      t7Title: 'Diabetes support',
      t7Sub: 'Regular monitoring and coordinated care',
      t8Title: 'Heart health awareness',
      t8Sub: 'Risk-factor awareness and medical supervision',
      t9Title: 'Liver-related concerns',
      t9Sub: 'Diagnosis and specialist-led management',
      medNotice: '<strong>Important:</strong> Do not stop or change prescribed medicines, insulin, heart medicines or other ongoing treatment based on website content or chatbot replies. Chest pain, severe pain, breathing difficulty, fainting or other urgent symptoms need immediate assessment at an emergency medical facility. This website and its assistant are not emergency services.',
      consultEyebrow: 'CONNECT WITH THE CLINIC',
      consultTitle: 'Care, in the way that works for you.',
      consultDesc: 'Visit Sai Ayurved Chikitsalay in Jalgaon Monday to Saturday during clinic hours, or send a request for an online video consultation. Online bookings are confirmed by the clinic team after checking doctor availability.',
      opt1Title: 'In-person clinic',
      opt1Sub: 'Mon–Sat · 8:00 AM – 10:00 PM',
      opt2Title: 'Weekly off',
      opt2Sub: 'Closed every Sunday',
      opt3Title: 'Consultation fee: ₹200',
      opt3Sub: 'Procedures quoted after assessment',
      opt4Title: 'Video consultation',
      opt4Sub: 'By prior request & confirmation',
      apptEyebrow: 'APPOINTMENT REQUEST',
      apptTitle: 'Start with a conversation.',
      apptLead: 'Share your preferred appointment details. Your request opens as a pre-filled WhatsApp message to the clinic, and our team confirms the final slot.',
      feeCardTitle: 'Standard Consultation Fee',
      feeCardSub: 'Mon–Sat (8 AM – 10 PM) · Closed Sundays',
      apptPt1: '✓ No account or login required',
      apptPt2: '✓ No online payment collected on this website',
      apptPt3: '✓ Please do not include medical reports or sensitive details here',
      apptDirectWa: 'Message the clinic directly on WhatsApp',
      formTitle: 'Appointment details',
      formSubtitle: 'Fields marked * are required · Open Mon–Sat',
      lblFullName: 'Full name *',
      phFullName: 'Your full name',
      lblPhone: 'Mobile / WhatsApp number *',
      phPhone: 'Your 10-digit mobile number',
      lblVisitType: 'Appointment type *',
      optVisitClinic: 'In-person clinic visit',
      optVisitVideo: 'Video consultation request',
      lblTopic: 'Enquiry about',
      topGeneral: 'General consultation',
      topAyurvedic: 'Ayurvedic consultation',
      topPanchakarma: 'Panchakarma',
      topShirodhara: 'Shirodhara',
      topBasti: 'Basti therapy',
      topYoga: 'Yoga & naturopathy',
      topVideo: 'Video consultation',
      topOther: 'Other enquiry',
      lblDate: 'Preferred date (Mon–Sat) *',
      dateHint: 'Closed on Sundays (Weekly off)',
      lblTime: 'Preferred time *',
      timePlaceholder: 'Select a time',
      lblConsent: 'I understand this is an appointment request (consultation fee ₹200), not a confirmed booking. I agree that these contact details may be sent to the clinic via WhatsApp.',
      btnSubmit: 'Continue to WhatsApp',
      formFootnote: 'This static website does not store your form entries. WhatsApp is an external service. Please do not submit symptoms, medical reports or sensitive health information here.',
      contactEyebrow: 'FIND THE CLINIC',
      contactTitle: 'We’re in Jalgaon.',
      contactLead: 'For appointments, consultation details and directions, reach Sai Ayurved Chikitsalay.',
      lblAddress: 'ADDRESS',
      valAddress: '26, Tagore Nagar, near Bhaskar Market,<br>Jalgaon – 425001, Maharashtra, India',
      lblPhoneWa: 'PHONE / WHATSAPP',
      lblEmail: 'EMAIL',
      lblHours: 'CLINIC HOURS',
      valHours: 'Mon – Sat: 8:00 AM – 10:00 PM',
      valSunday: 'Sunday: Closed (Weekly Off)',
      btnMaps: 'Open Google Maps',
      btnWaClinic: 'WhatsApp the clinic',
      mapTitle: 'Sai Ayurved Chikitsalay',
      mapSub: '26, Tagore Nagar · Near Bhaskar Market, Jalgaon',
      mapLink: 'Get directions',
      modalBookCta: 'Request Appointment',
      footerAppt: 'Appointments',
      footerPrivacy: 'Privacy & disclaimer',
      footerRights: 'Sai Ayurved Chikitsalay. All rights reserved.',
      footerLangNote: 'Available in English, मराठी and हिन्दी · Consultation Fee ₹200 · Sunday Closed',
      footerDisclaimer: 'Medical information on this website is educational and does not replace an in-person examination, diagnosis or advice from a qualified healthcare professional. Treatment suitability is determined by the practitioner after assessment. In emergencies, contact local emergency services or visit the nearest emergency department.',
      waFloat: 'WhatsApp',
      chatLauncher: 'Ask our assistant',
      chatTitle: 'Sai Ayurved Assistant',
      chatSub: 'Automated information · 24/7',
      chatWelcome: 'Hello! I’m the automated information assistant for Sai Ayurved Chikitsalay. I can help with clinic hours (Mon–Sat, Sunday closed), consultation fee (₹200), location, services and appointment requests. I cannot diagnose conditions or recommend medicines. How can I help?',
      qqHours: 'Clinic hours & off day',
      qqFee: 'Consultation fee',
      qqServices: 'Services',
      qqAppt: 'Appointment',
      chatPlaceholder: 'Type a question…',
      chatSafety: 'Automated FAQ only. Not a doctor, not for emergencies. Do not share private medical information.',
      errPhone: 'Please enter a valid 8–15 digit contact number.',
      errSunday: 'The clinic is closed on Sundays (weekly off). Please choose a date from Monday to Saturday.',
      statusOpeningWa: 'Opening WhatsApp with your appointment request…',
      liveOpen: 'Clinic Open Now (IST)',
      liveClosedSunday: 'Closed Today (Sunday Off)',
      liveClosedHours: 'Clinic Closed Now (Opens 8 AM)'
    },
    mr: {
      pageTitle: 'साई आयुर्वेद चिकित्सालय | डॉ. विकास पाटील (BAMS)',
      annHours: 'सोम–शनि: <strong>सकाळी ८:०० – रात्री १०:००</strong> · रविवार बंद',
      annFee: 'तपासणी शुल्क: ₹२००',
      annBot: '२४/७ माहिती सहाय्यक',
      brandName: 'साई आयुर्वेद',
      brandSub: 'चिकित्सालय · जळगाव',
      navAbout: 'डॉक्टरांविषयी',
      navServices: 'सेवा',
      navTopics: 'आरोग्य विषय',
      navConsultation: 'सल्ला व वेळ',
      navContact: 'संपर्क',
      langLabel: 'भाषा',
      navCta: 'अपॉइंटमेंट घ्या',
      heroEyebrow: 'आयुर्वेद · पंचकर्म · निसर्गोपचार',
      heroTitle: 'शास्त्रशुद्ध उपचार.<br><em>आयुर्वेदाची परंपरा.</em>',
      heroLead: 'आयुर्वेदिक उपचारपद्धती समजून घ्या आणि जळगावमधील प्रत्यक्ष क्लिनिक भेटीसाठी किंवा ऑनलाइन व्हिडिओ सल्ल्यासाठी डॉ. विकास पाटील (BAMS) यांच्याशी संपर्क साधा.',
      heroCtaPrimary: 'अपॉइंटमेंटची विनंती करा',
      heroCtaSecondary: 'आमच्या सेवा पहा',
      factExpValue: '३६ वर्षे',
      factExpLabel: 'वैद्यकीय अनुभव',
      factFeeValue: '₹२००',
      factFeeLabel: 'तपासणी शुल्क',
      factHoursValue: 'सोम – शनि',
      factHoursLabel: 'स. ८ ते रा. १० · रविवार बंद',
      factBotValue: '२४/७',
      factBotLabel: 'स्वयंचलित माहिती सहाय्यक',
      cardKicker: 'साई आयुर्वेद चिकित्सालय',
      hudFloatExp: '३६ वर्षांचा अनुभव',
      doctorName: 'डॉ. विकास पाटील',
      tagTop: 'तपासणी शुल्क: ₹२००',
      tagBottom: 'सोम–शनि स. ८–रा. १० · रविवार बंद',
      hudDragHint: '३D मध्ये फिरवण्यासाठी ड्रॅग किंवा टॅप करा ↻',
      trust1Title: 'जळगाव क्लिनिक',
      trust1Sub: 'भास्कर मार्केट जवळ, टागोर नगर',
      trust2Title: 'तज्ज्ञ डॉक्टरांचे मार्गदर्शन',
      trust2Sub: 'डॉ. विकास पाटील (BAMS · नोंदणी I-20231)',
      trust3Title: 'तपासणी शुल्क ₹२००',
      trust3Sub: 'स्पष्ट व पारदर्शक शुल्क',
      trust4Title: 'सोम–शनि · स. ८ ते रा. १०',
      trust4Sub: 'रविवार साप्ताहिक सुट्टी (बंद)',
      portraitName: 'डॉ. विकास पाटील',
      portraitDegree: 'BAMS (मुंबई) · आयुर्वेदिक चिकित्सक',
      portraitExp: '३६ वर्षांचा अनुभव · नोंदणी I-20231',
      aboutEyebrow: 'डॉक्टरांची ओळख',
      aboutTitle: 'डॉ. विकास पाटील <em>(BAMS)</em>',
      aboutLead: 'रुग्णकेंद्रित आयुर्वेदिक उपचार आणि आरोग्य प्रबोधन.',
      aboutDesc: 'डॉ. विकास पाटील हे जळगाव येथील साई आयुर्वेद चिकित्सालयात ३६ वर्षांच्या अनुभवासह आयुर्वेदिक चिकित्सक म्हणून कार्यरत आहेत. प्रत्येक रुग्णाचा इतिहास समजून घेऊन योग्य आयुर्वेदिक पर्याय, आहार-विहार व उपचारांची मर्यादा स्पष्टपणे समजावून सांगितली जाते.',
      credQualLabel: 'पात्रता',
      credRegLabel: 'नोंदणी क्रमांक',
      credExpLabel: 'अनुभव',
      credExpValue: '३६ वर्षे',
      credFeeLabel: 'तपासणी शुल्क',
      credFeeValue: '₹२००',
      credOffLabel: 'साप्ताहिक सुट्टी',
      credOffValue: 'रविवार (बंद)',
      aboutNote: 'नोंदणी क्रमांक आणि संबंधित परिषदेचा तपशील मूळ नोंदणी प्रमाणपत्रानुसार तपासलेला आहे.',
      aboutCta: 'सल्ल्यासाठी विनंती करा',
      servicesEyebrow: 'आमच्या सेवा',
      servicesTitle: 'क्लिनिकमधील सेवा',
      servicesLead: 'साई आयुर्वेद चिकित्सालयात उपलब्ध असलेल्या सेवांची माहिती पहा. कोणतीही उपचारपद्धती रुग्णाच्या प्रत्यक्ष तपासणीनंतरच निश्चित केली जाते.',
      srv1Tag: '₹२०० शुल्क',
      srvClinicTag: 'क्लिनिकमध्ये',
      srvGuideTag: 'मार्गदर्शन',
      srvLearnMore: 'सविस्तर पहा',
      srv1Title: 'आयुर्वेदिक सल्ला व तपासणी',
      srv1Desc: 'आरोग्याची तक्रार, वैद्यकीय इतिहास, आहार, दिनचर्या आणि योग्य आयुर्वेदिक उपचारांबाबत वैयक्तिक चर्चा.',
      srv2Title: 'पंचकर्म उपचार',
      srv2Desc: 'पारंपरिक पंचकर्म उपचारपद्धती, पूर्वकर्म तयारी आणि उपचारानंतर घ्यावयाच्या काळजीची सविस्तर माहिती.',
      srv3Title: 'शिरोधारा',
      srv3Desc: 'शिरोधारा उपचार नेमका कसा केला जातो, कोणासाठी उपयुक्त ठरू शकतो आणि त्याआधीची वैद्यकीय तपासणी याची माहिती.',
      srv4Title: 'बस्ती उपचार',
      srv4Desc: 'पारंपरिक बस्ती चिकित्सा, तिची योग्यता, आवश्यक खबरदारी आणि डॉक्टरांच्या देखरेखीखालील उपचार.',
      srv5Title: 'योग व निसर्गोपचार मार्गदर्शन',
      srv5Desc: 'दिनचर्या, ऋतुचर्या, प्राणायाम आणि नैसर्गिक जीवनशैलीबाबत व्यावहारिक आरोग्य मार्गदर्शन.',
      srv6Title: 'व्हिडिओ कन्सल्टेशन विनंती',
      srv6Desc: 'भारतातील कोठूनही ऑनलाइन व्हिडिओ सल्ल्यासाठी विनंती करा. क्लिनिककडून वेळ व शुल्क निश्चित करून कळवले जाईल.',
      srvEnquire: 'चौकशी करा',
      srvHowItWorks: 'व्हिडिओ सल्ला विनंती',
      galEyebrow: 'आमचे क्लिनिक',
      galTitle: 'साई आयुर्वेद चिकित्सालय — जळगाव',
      galLead: 'प्रत्यक्ष तपासणी, पारंपरिक पंचकर्म उपचार आणि आहार-विहार मार्गदर्शनासाठी आमच्या जळगाव क्लिनिकला भेट द्या.',
      gal1Title: 'तपासणी कक्ष, जळगाव',
      gal1Sub: 'डॉ. विकास पाटील (BAMS, मुंबई) — साई आयुर्वेद चिकित्सालय, टागोर नगर.',
      gal2Title: 'उपचार आणि पंचकर्म माहिती',
      gal2Sub: 'आयुर्वेदिक औषधोपचार, पंचकर्म (वमन, विरेचन, बस्ती, नस्य, रक्तमोक्षण) व जीवनशैली मार्गदर्शन.',
      topicsEyebrow: 'आरोग्य शिक्षण',
      topicsTitle: 'कोणत्या विषयांवर सल्ला घेता येईल?',
      topicsLead: 'ही सामान्य आरोग्य माहिती व सल्ल्याची क्षेत्रे आहेत—कोणत्याही आजारावर हमखास बरे होण्याचा किंवा आवश्यक आधुनिक उपचार बंद करण्याचा दावा नाही.',
      t1Title: 'सांधेदुखी व संधिवात',
      t1Sub: 'लक्षणे समजून घेणे व सहाय्यक उपचार',
      t2Title: 'पांढरे डाग (कोड / Vitiligo)',
      t2Sub: 'त्वचा तपासणी व वास्तववादी मार्गदर्शन',
      t3Title: 'वजन व्यवस्थापन (स्थूलता)',
      t3Sub: 'दीर्घकालीन जीवनशैली व आहार बदल',
      t4Title: 'मूळव्याध (Piles)',
      t4Sub: 'लक्षणे, आहार व वैद्यकीय तपासणी',
      t5Title: 'किडनी स्टोन (मुतखडा)',
      t5Sub: 'वैद्यकीय तपासणी व प्रतिबंधात्मक काळजी',
      t6Title: 'केस गळणे व टाळूचे आरोग्य',
      t6Sub: 'संभाव्य कारणे व योग्य तपासणी',
      t7Title: 'मधुमेह (डायबिटीस) मार्गदर्शन',
      t7Sub: 'नियमित तपासणी व समन्वित काळजी',
      t8Title: 'हृदय आरोग्य जनजागृती',
      t8Sub: 'धोका घटकांची जाणीव व वैद्यकीय देखरेख',
      t9Title: 'लिव्हर (यकृत) संबंधी तक्रारी',
      t9Sub: 'योग्य निदान व तज्ज्ञांच्या सल्ल्याने उपचार',
      medNotice: '<strong>महत्त्वाचे:</strong> वेबसाइटवरील माहिती किंवा चॅटबॉटच्या उत्तरांवरून डॉक्टरांनी दिलेली औषधे, इन्सुलिन, हृदयाची औषधे किंवा सुरू असलेले उपचार बंद करू नका अथवा बदलू नका. छातीत दुखणे, तीव्र वेदना, श्वास लागणे किंवा चक्कर येणे यांसारख्या तातडीच्या लक्षणांसाठी त्वरित जवळच्या आपत्कालीन रुग्णालयात जा.',
      consultEyebrow: 'क्लिनिकशी संपर्क',
      consultTitle: 'आपल्या सोयीनुसार वैद्यकीय मार्गदर्शन.',
      consultDesc: 'सोमवार ते शनिवार सकाळी ८ ते रात्री १० दरम्यान जळगाव येथील साई आयुर्वेद चिकित्सालयात भेट द्या, किंवा ऑनलाइन व्हिडिओ सल्ल्यासाठी विनंती पाठवा. डॉक्टरांच्या उपलब्धतेनुसार क्लिनिकमधून वेळ निश्चित केली जाते.',
      opt1Title: 'प्रत्यक्ष क्लिनिक भेट',
      opt1Sub: 'सोम–शनि · सकाळी ८:०० – रात्री १०:००',
      opt2Title: 'साप्ताहिक सुट्टी',
      opt2Sub: 'दर रविवारी क्लिनिक बंद राहील',
      opt3Title: 'तपासणी शुल्क: ₹२००',
      opt3Sub: 'इतर उपचार शुल्क तपासणीनंतर ठरवले जाते',
      opt4Title: 'व्हिडिओ कन्सल्टेशन',
      opt4Sub: 'आगाऊ विनंती व पुष्टीकरणानुसार',
      apptEyebrow: 'अपॉइंटमेंट विनंती',
      apptTitle: 'उपचारांची सुरुवात संवादातून.',
      apptLead: 'तुमची पसंतीची तारीख व वेळ भरा. तुमची विनंती थेट WhatsApp संदेशाद्वारे क्लिनिककडे पाठवली जाईल आणि क्लिनिक वेळ निश्चित करेल.',
      feeCardTitle: 'नियमित तपासणी शुल्क',
      feeCardSub: 'सोम–शनि (स. ८ ते रा. १०) · रविवार बंद',
      apptPt1: '✓ कोणत्याही खात्याची किंवा लॉगिनची गरज नाही',
      apptPt2: '✓ या वेबसाइटवर कोणतेही ऑनलाइन पेमेंट घेतले जात नाही',
      apptPt3: '✓ कृपया येथे मेडिकल रिपोर्ट किंवा संवेदनशील माहिती पाठवू नका',
      apptDirectWa: 'थेट WhatsApp वर क्लिनिकशी संपर्क साधा',
      formTitle: 'अपॉइंटमेंट तपशील',
      formSubtitle: '* चिन्हांकित माहिती आवश्यक · सोम–शनि खुले',
      lblFullName: 'पूर्ण नाव *',
      phFullName: 'तुमचे पूर्ण नाव',
      lblPhone: 'मोबाईल / WhatsApp नंबर *',
      phPhone: 'तुमचा १० अंकी मोबाईल नंबर',
      lblVisitType: 'भेटीचा प्रकार *',
      optVisitClinic: 'प्रत्यक्ष क्लिनिक भेट',
      optVisitVideo: 'व्हिडिओ कन्सल्टेशन विनंती',
      lblTopic: 'चौकशीचा विषय',
      topGeneral: 'सामान्य तपासणी व सल्ला',
      topAyurvedic: 'आयुर्वेदिक सल्ला',
      topPanchakarma: 'पंचकर्म',
      topShirodhara: 'शिरोधारा',
      topBasti: 'बस्ती उपचार',
      topYoga: 'योग व निसर्गोपचार',
      topVideo: 'व्हिडिओ कन्सल्टेशन',
      topOther: 'इतर चौकशी',
      lblDate: 'पसंतीची तारीख (सोम–शनि) *',
      dateHint: 'रविवार साप्ताहिक सुट्टी (बंद)',
      lblTime: 'पसंतीची वेळ *',
      timePlaceholder: 'वेळ निवडा',
      lblConsent: 'मला समजले आहे की ही फक्त अपॉइंटमेंट विनंती आहे (तपासणी शुल्क ₹२००), अंतिम बुकिंग नाही. हा संपर्क तपशील WhatsApp द्वारे क्लिनिकला पाठवण्यास माझी संमती आहे.',
      btnSubmit: 'WhatsApp वर पुढे जा',
      formFootnote: 'ही स्टॅटिक वेबसाइट तुमची माहिती साठवून ठेवत नाही. WhatsApp ही बाह्य सेवा आहे. कृपया येथे लक्षणे किंवा मेडिकल रिपोर्ट पाठवू नका.',
      contactEyebrow: 'क्लिनिकचा पत्ता',
      contactTitle: 'जळगावमध्ये आमचे क्लिनिक.',
      contactLead: 'अपॉइंटमेंट, सल्ल्याची माहिती आणि पत्त्यासाठी साई आयुर्वेद चिकित्सालयाशी संपर्क साधा.',
      lblAddress: 'पत्ता',
      valAddress: '२६, टागोर नगर, भास्कर मार्केट जवळ,<br>जळगाव – ४२५००१, महाराष्ट्र, भारत',
      lblPhoneWa: 'फोन / WHATSAPP',
      lblEmail: 'ईमेल',
      lblHours: 'क्लिनिकची वेळ',
      valHours: 'सोम – शनि: सकाळी ८:०० – रात्री १०:००',
      valSunday: 'रविवार: बंद (साप्ताहिक सुट्टी)',
      btnMaps: 'Google Maps उघडा',
      btnWaClinic: 'WhatsApp वर मेसेज करा',
      mapTitle: 'साई आयुर्वेद चिकित्सालय',
      mapSub: '२६, टागोर नगर · भास्कर मार्केट जवळ, जळगाव',
      mapLink: 'दिशा पहा',
      modalBookCta: 'अपॉइंटमेंट विनंती करा',
      footerAppt: 'अपॉइंटमेंट',
      footerPrivacy: 'गोपनीयता व अस्वीकरण',
      footerRights: 'साई आयुर्वेद चिकित्सालय. सर्व हक्क राखीव.',
      footerLangNote: 'English, मराठी आणि हिन्दी मध्ये उपलब्ध · तपासणी शुल्क ₹२०० · रविवार बंद',
      footerDisclaimer: 'या वेबसाइटवरील आरोग्यविषयक माहिती केवळ शिक्षणासाठी आहे; ती डॉक्टरांच्या प्रत्यक्ष तपासणीची किंवा वैद्यकीय सल्ल्याची जागा घेऊ शकत नाही. उपचारांची योग्यता तपासणीनंतर डॉक्टर ठरवतात. आपत्कालीन परिस्थितीत जवळच्या रुग्णालयात संपर्क साधा.',
      waFloat: 'WhatsApp',
      chatLauncher: 'सहाय्यकाशी बोला',
      chatTitle: 'साई आयुर्वेद सहाय्यक',
      chatSub: 'स्वयंचलित माहिती · २४/७',
      chatWelcome: 'नमस्कार! मी साई आयुर्वेद चिकित्सालयाचा स्वयंचलित माहिती सहाय्यक आहे. मी क्लिनिकची वेळ (सोम–शनि, रविवार बंद), तपासणी शुल्क (₹२००), पत्ता, सेवा आणि अपॉइंटमेंट प्रक्रियेची माहिती देऊ शकतो. मी निदान किंवा औषधे सुचवू शकत नाही. तुम्हाला काय माहिती हवी आहे?',
      qqHours: 'वेळ आणि सुट्टी',
      qqFee: 'तपासणी शुल्क',
      qqServices: 'सेवा',
      qqAppt: 'अपॉइंटमेंट',
      chatPlaceholder: 'तुमचा प्रश्न येथे लिहा…',
      chatSafety: 'केवळ स्वयंचलित FAQ सहाय्यक. डॉक्टर नाही, आपत्कालीन सेवेसाठी नाही. खाजगी वैद्यकीय माहिती शेअर करू नका.',
      errPhone: 'कृपया ८ ते १५ अंकांचा वैध मोबाईल नंबर टाका.',
      errSunday: 'दर रविवारी क्लिनिक बंद असते (साप्ताहिक सुट्टी). कृपया सोमवार ते शनिवार मधील तारीख निवडा.',
      statusOpeningWa: 'तुमच्या अपॉइंटमेंट विनंतीसह WhatsApp उघडत आहे…',
      liveOpen: 'क्लिनिक आत्ता सुरू आहे',
      liveClosedSunday: 'आज रविवार — क्लिनिक बंद',
      liveClosedHours: 'आत्ता क्लिनिक बंद (स. ८ वाजता उघडेल)'
    },
    hi: {
      pageTitle: 'साई आयुर्वेद चिकित्सालय | डॉ. विकास पाटील (BAMS)',
      annHours: 'सोम–शनि: <strong>सुबह 8:00 – रात 10:00</strong> · रविवार बंद',
      annFee: 'परामर्श शुल्क: ₹200',
      annBot: '24/7 जानकारी सहायक',
      brandName: 'साई आयुर्वेद',
      brandSub: 'चिकित्सालय · जलगांव',
      navAbout: 'डॉक्टर परिचय',
      navServices: 'सेवाएं',
      navTopics: 'स्वास्थ्य विषय',
      navConsultation: 'परामर्श व समय',
      navContact: 'संपर्क',
      langLabel: 'भाषा',
      navCta: 'अपॉइंटमेंट लें',
      heroEyebrow: 'आयुर्वेद · पंचकर्म · प्राकृतिक स्वास्थ्य',
      heroTitle: 'विश्वसनीय देखभाल.<br><em>आयुर्वेद की जड़ों से जुड़ी.</em>',
      heroLead: 'आयुर्वेदिक उपचार विकल्पों को समझें और जलगांव क्लिनिक में प्रत्यक्ष परामर्श या ऑनलाइन वीडियो कंसल्टेशन के लिए डॉ. विकास पाटील (BAMS) से जुड़ें।',
      heroCtaPrimary: 'अपॉइंटमेंट का अनुरोध करें',
      heroCtaSecondary: 'हमारी सेवाएं देखें',
      factExpValue: '36 वर्ष',
      factExpLabel: 'चिकित्सकीय अनुभव',
      factFeeValue: '₹200',
      factFeeLabel: 'परामर्श शुल्क',
      factHoursValue: 'सोम – शनि',
      factHoursLabel: 'सुबह 8 – रात 10 · रवि बंद',
      factBotValue: '24/7',
      factBotLabel: 'स्वचालित FAQ सहायक',
      cardKicker: 'साई आयुर्वेद चिकित्सालय',
      hudFloatExp: '36 वर्षों का अनुभव',
      doctorName: 'डॉ. विकास पाटील',
      tagTop: 'परामर्श शुल्क: ₹200',
      tagBottom: 'सोम–शनि सुबह 8–रात 10 · रवि बंद',
      hudDragHint: '3D में घुमाने के लिए ड्रैग या टैप करें ↻',
      trust1Title: 'जलगांव क्लिनिक',
      trust1Sub: 'भास्कर मार्केट के पास, टैगोर नगर',
      trust2Title: 'डॉक्टर द्वारा मार्गदर्शन',
      trust2Sub: 'डॉ. विकास पाटील (BAMS · पंजीयन I-20231)',
      trust3Title: 'परामर्श शुल्क ₹200',
      trust3Sub: 'स्पष्ट और पारदर्शी शुल्क',
      trust4Title: 'सोम–शनि · सुबह 8 – रात 10',
      trust4Sub: 'रविवार को साप्ताहिक अवकाश (बंद)',
      portraitName: 'डॉ. विकास पाटील',
      portraitDegree: 'BAMS (मुंबई) · आयुर्वेदिक चिकित्सक',
      portraitExp: '36 वर्षों का अनुभव · पंजीयन I-20231',
      aboutEyebrow: 'डॉक्टर का परिचय',
      aboutTitle: 'डॉ. विकास पाटील <em>(BAMS)</em>',
      aboutLead: 'आयुर्वेदिक देखभाल और स्वास्थ्य शिक्षा के लिए रोगी-केंद्रित दृष्टिकोण।',
      aboutDesc: 'डॉ. विकास पाटील जलगांव स्थित साई आयुर्वेद चिकित्सालय में 36 वर्षों के अनुभव के साथ आयुर्वेदिक चिकित्सक हैं। परामर्श में प्रत्येक व्यक्ति के स्वास्थ्य इतिहास को समझकर उपयुक्त आयुर्वेदिक विकल्प, आहार-विहार और उपचार की सीमाओं की स्पष्ट जानकारी दी जाती है।',
      credQualLabel: 'योग्यता',
      credRegLabel: 'पंजीयन क्रमांक',
      credExpLabel: 'अनुभव',
      credExpValue: '36 वर्ष',
      credFeeLabel: 'परामर्श शुल्क',
      credFeeValue: '₹200',
      credOffLabel: 'साप्ताहिक अवकाश',
      credOffValue: 'रविवार (बंद)',
      aboutNote: 'पंजीयन क्रमांक और संबंधित परिषद का विवरण मूल पंजीयन प्रमाणपत्र के अनुसार सत्यापित है।',
      aboutCta: 'परामर्श का अनुरोध करें',
      servicesEyebrow: 'हमारी सेवाएं',
      servicesTitle: 'क्लिनिक की सेवाएं',
      servicesLead: 'साई आयुर्वेद चिकित्सालय में उपलब्ध सेवाओं के बारे में जानें। किसी भी प्रक्रिया की उपयुक्तता व्यक्तिगत चिकित्सीय जांच के बाद ही तय की जाती है।',
      srv1Tag: '₹200 शुल्क',
      srvClinicTag: 'क्लिनिक में',
      srvGuideTag: 'मार्गदर्शन',
      srvLearnMore: 'विवरण देखें',
      srv1Title: 'आयुर्वेदिक परामर्श',
      srv1Desc: 'स्वास्थ्य समस्याओं, चिकित्सा इतिहास, आहार, दिनचर्या और उपयुक्त आयुर्वेदिक उपचार विकल्पों पर व्यक्तिगत चर्चा।',
      srv2Title: 'पंचकर्म चिकित्सा',
      srv2Desc: 'पारंपरिक पंचकर्म प्रक्रियाओं, पूर्वकर्म तैयारी और उपचार के बाद की देखभाल की जानकारी।',
      srv3Title: 'शिरोधारा',
      srv3Desc: 'जानें कि यह पारंपरिक प्रक्रिया क्या है, किसके लिए उपयुक्त हो सकती है और इससे पहले कौन सी जांच आवश्यक है।',
      srv4Title: 'बस्ती चिकित्सा',
      srv4Desc: 'पारंपरिक बस्ती चिकित्सा, पात्रता, आवश्यक सावधानियों और क्लिनिक देखरेख से संबंधित मार्गदर्शन।',
      srv5Title: 'योग और प्राकृतिक चिकित्सा मार्गदर्शन',
      srv5Desc: 'दिनचर्या, ऋतुचर्या, प्राणायाम और स्वस्थ जीवनशैली पर व्यावहारिक स्वास्थ्य शिक्षा।',
      srv6Title: 'वीडियो परामर्श अनुरोध',
      srv6Desc: 'भारत में कहीं से भी ऑनलाइन वीडियो परामर्श का अनुरोध करें। क्लिनिक समय और शुल्क की पुष्टि करके संपर्क करेगा।',
      srvEnquire: 'पूछताछ करें',
      srvHowItWorks: 'वीडियो कॉल अनुरोध',
      galEyebrow: 'हमारा क्लिनिक',
      galTitle: 'साई आयुर्वेद चिकित्सालय — जलगांव',
      galLead: 'प्रत्यक्ष परामर्श, पारंपरिक पंचकर्म चिकित्सा और जीवनशैली मार्गदर्शन के लिए हमारे जलगांव क्लिनिक आएं।',
      gal1Title: 'परामर्श कक्ष, जलगांव',
      gal1Sub: 'डॉ. विकास पाटील (BAMS, मुंबई) — साई आयुर्वेद चिकित्सालय, टैगोर नगर।',
      gal2Title: 'उपचार व पंचकर्म विवरण',
      gal2Sub: 'आयुर्वेदिक औषधियाँ, पंचकर्म (वमन, विरेचन, बस्ती, नस्य, रक्तमोक्षण) और आहार मार्गदर्शन।',
      topicsEyebrow: 'स्वास्थ्य शिक्षा',
      topicsTitle: 'स्वास्थ्य विषय जिन पर चर्चा की जा सकती है',
      topicsLead: 'ये सामान्य स्वास्थ्य शिक्षा और परामर्श पूछताछ के विषय हैं—यह किसी भी बीमारी के पूर्ण इलाज या आवश्यक आधुनिक चिकित्सा को बंद करने का दावा नहीं है।',
      t1Title: 'जोड़ों का दर्द और गठिया',
      t1Sub: 'लक्षणों को समझना और सहायक देखभाल',
      t2Title: 'सफेद दाग (विटिलिगो)',
      t2Sub: 'त्वचा मूल्यांकन और यथार्थवादी मार्गदर्शन',
      t3Title: 'वजन प्रबंधन (मोटापा)',
      t3Sub: 'दीर्घकालिक जीवनशैली और चयापचय सहयोग',
      t4Title: 'बवासीर (पाइल्स)',
      t4Sub: 'लक्षण, आहार और चिकित्सीय मूल्यांकन',
      t5Title: 'किडनी स्टोन (पथरी)',
      t5Sub: 'चिकित्सीय जांच और बचाव संबंधी आदतें',
      t6Title: 'बाल झड़ना और स्कैल्प देखभाल',
      t6Sub: 'संभावित कारण और उचित मूल्यांकन',
      t7Title: 'मधुमेह (डायबिटीज) मार्गदर्शन',
      t7Sub: 'नियमित निगरानी और समन्वित देखभाल',
      t8Title: 'हृदय स्वास्थ्य जागरूकता',
      t8Sub: 'जोखिम कारकों की समझ और चिकित्सीय देखरेख',
      t9Title: 'लिवर (यकृत) संबंधी समस्याएं',
      t9Sub: 'सही निदान और विशेषज्ञ देखभाल',
      medNotice: '<strong>महत्वपूर्ण:</strong> वेबसाइट की जानकारी या चैटबॉट के उत्तरों के आधार पर डॉक्टर द्वारा दी गई दवाएं, इंसुलिन, हृदय की दवाएं या अन्य उपचार बंद न करें और न ही बदलें। सीने में दर्द, तेज दर्द, सांस लेने में कठिनाई या बेहोशी जैसे आपातकालीन लक्षणों में तुरंत नजदीकी आपातकालीन अस्पताल जाएं।',
      consultEyebrow: 'क्लिनिक से जुड़ें',
      consultTitle: 'आपकी सुविधा के अनुसार स्वास्थ्य मार्गदर्शन।',
      consultDesc: 'सोमवार से शनिवार सुबह 8 से रात 10 बजे तक जलगांव स्थित साई आयुर्वेद चिकित्सालय आएं, या ऑनलाइन वीडियो परामर्श के लिए अनुरोध भेजें। डॉक्टर की उपलब्धता के अनुसार क्लिनिक समय की पुष्टि करेगा।',
      opt1Title: 'प्रत्यक्ष क्लिनिक विजिट',
      opt1Sub: 'सोम–शनि · सुबह 8:00 – रात 10:00',
      opt2Title: 'साप्ताहिक अवकाश',
      opt2Sub: 'हर रविवार क्लिनिक बंद रहता है',
      opt3Title: 'परामर्श शुल्क: ₹200',
      opt3Sub: 'अन्य प्रक्रियाओं का शुल्क जांच के बाद तय होगा',
      opt4Title: 'वीडियो परामर्श',
      opt4Sub: 'पूर्व अनुरोध और पुष्टि के अनुसार',
      apptEyebrow: 'अपॉइंटमेंट अनुरोध',
      apptTitle: 'सही संवाद से शुरुआत करें।',
      apptLead: 'अपना पसंदीदा समय और विवरण भरें। आपका अनुरोध व्हाट्सएप संदेश के रूप में क्लिनिक को खुलेगा और टीम समय की पुष्टि करेगी।',
      feeCardTitle: 'मानक परामर्श शुल्क',
      feeCardSub: 'सोम–शनि (सुबह 8 – रात 10) · रविवार बंद',
      apptPt1: '✓ किसी अकाउंट या लॉगिन की आवश्यकता नहीं',
      apptPt2: '✓ इस वेबसाइट पर कोई ऑनलाइन भुगतान नहीं लिया जाता',
      apptPt3: '✓ कृपया यहां मेडिकल रिपोर्ट या संवेदनशील जानकारी न भेजें',
      apptDirectWa: 'सीधे WhatsApp पर क्लिनिक को संदेश भेजें',
      formTitle: 'अपॉइंटमेंट विवरण',
      formSubtitle: '* चिह्नित फ़ील्ड आवश्यक हैं · सोम–शनि खुला',
      lblFullName: 'पूरा नाम *',
      phFullName: 'आपका पूरा नाम',
      lblPhone: 'मोबाइल / WhatsApp नंबर *',
      phPhone: 'आपका 10 अंकों का मोबाइल नंबर',
      lblVisitType: 'अपॉइंटमेंट का प्रकार *',
      optVisitClinic: 'क्लिनिक में प्रत्यक्ष विजिट',
      optVisitVideo: 'वीडियो परामर्श अनुरोध',
      lblTopic: 'किस विषय में पूछताछ',
      topGeneral: 'सामान्य परामर्श',
      topAyurvedic: 'आयुर्वेदिक परामर्श',
      topPanchakarma: 'पंचकर्म',
      topShirodhara: 'शिरोधारा',
      topBasti: 'बस्ती चिकित्सा',
      topYoga: 'योग और प्राकृतिक चिकित्सा',
      topVideo: 'वीडियो परामर्श',
      topOther: 'अन्य पूछताछ',
      lblDate: 'पसंदीदा तारीख (सोम–शनि) *',
      dateHint: 'रविवार को बंद (साप्ताहिक अवकाश)',
      lblTime: 'पसंदीदा समय *',
      timePlaceholder: 'समय चुनें',
      lblConsent: 'मैं समझता/समझती हूँ कि यह केवल अपॉइंटमेंट अनुरोध है (परामर्श शुल्क ₹200), पक्की बुकिंग नहीं। मैं सहमत हूँ कि ये संपर्क विवरण WhatsApp के माध्यम से क्लिनिक को भेजे जाएं।',
      btnSubmit: 'WhatsApp पर आगे बढ़ें',
      formFootnote: 'यह स्टैटिक वेबसाइट आपका डेटा सेव नहीं करती। WhatsApp एक बाहरी सेवा है। कृपया यहां लक्षण या मेडिकल रिपोर्ट न भेजें।',
      contactEyebrow: 'क्लिनिक का पता',
      contactTitle: 'हम जलगांव में हैं।',
      contactLead: 'अपॉइंटमेंट, परामर्श जानकारी और दिशा-निर्देश के लिए साई आयुर्वेद चिकित्सालय से संपर्क करें।',
      lblAddress: 'पता',
      valAddress: '26, टैगोर नगर, भास्कर मार्केट के पास,<br>जलगांव – 425001, महाराष्ट्र, भारत',
      lblPhoneWa: 'फोन / WHATSAPP',
      lblEmail: 'ईमेल',
      lblHours: 'क्लिनिक का समय',
      valHours: 'सोम – शनि: सुबह 8:00 – रात 10:00',
      valSunday: 'रविवार: बंद (साप्ताहिक अवकाश)',
      btnMaps: 'Google Maps खोलें',
      btnWaClinic: 'क्लिनिक को WhatsApp करें',
      mapTitle: 'साई आयुर्वेद चिकित्सालय',
      mapSub: '26, टैगोर नगर · भास्कर मार्केट के पास, जलगांव',
      mapLink: 'रास्ता देखें',
      modalBookCta: 'अपॉइंटमेंट अनुरोध करें',
      footerAppt: 'अपॉइंटमेंट',
      footerPrivacy: 'गोपनीयता व अस्वीकरण',
      footerRights: 'साई आयुर्वेद चिकित्सालय। सर्वाधिकार सुरक्षित।',
      footerLangNote: 'English, मराठी और हिन्दी में उपलब्ध · परामर्श शुल्क ₹200 · रविवार बंद',
      footerDisclaimer: 'इस वेबसाइट पर दी गई चिकित्सा जानकारी केवल शिक्षा के लिए है और किसी योग्य चिकित्सक की प्रत्यक्ष जांच या सलाह का विकल्प नहीं है। उपचार की उपयुक्तता जांच के बाद डॉक्टर तय करते हैं। आपातकाल में नजदीकी अस्पताल से संपर्क करें।',
      waFloat: 'WhatsApp',
      chatLauncher: 'सहायक से पूछें',
      chatTitle: 'साई आयुर्वेद सहायक',
      chatSub: 'स्वचालित जानकारी · 24/7',
      chatWelcome: 'नमस्कार! मैं साई आयुर्वेद चिकित्सालय का स्वचालित जानकारी सहायक हूँ। मैं क्लिनिक के समय (सोम–शनि, रविवार बंद), परामर्श शुल्क (₹200), पते, सेवाओं और अपॉइंटमेंट प्रक्रिया में मदद कर सकता हूँ। मैं निदान या दवाएं नहीं बता सकता। मैं आपकी कैसे मदद कर सकता हूँ?',
      qqHours: 'समय और अवकाश',
      qqFee: 'परामर्श शुल्क',
      qqServices: 'सेवाएं',
      qqAppt: 'अपॉइंटमेंट',
      chatPlaceholder: 'अपना प्रश्न लिखें…',
      chatSafety: 'केवल स्वचालित FAQ। डॉक्टर नहीं, आपातकाल के लिए नहीं। निजी मेडिकल जानकारी साझा न करें।',
      errPhone: 'कृपया 8 से 15 अंकों का वैध मोबाइल नंबर दर्ज करें।',
      errSunday: 'रविवार को क्लिनिक बंद रहता है (साप्ताहिक अवकाश)। कृपया सोमवार से शनिवार के बीच की तारीख चुनें।',
      statusOpeningWa: 'आपके अपॉइंटमेंट अनुरोध के साथ WhatsApp खुल रहा है…',
      liveOpen: 'क्लिनिक अभी खुला है',
      liveClosedSunday: 'आज रविवार — क्लिनिक बंद',
      liveClosedHours: 'अभी क्लिनिक बंद (सुबह 8 बजे खुलेगा)'
    }
  };

  const SERVICE_DETAILS = {
    consultation: {
      topic: 'Ayurvedic consultation',
      visit: 'In-person clinic visit',
      en: {
        eyebrow: 'CLINICAL CONSULTATION',
        title: 'Ayurvedic Consultation',
        summary: 'A thorough 1-on-1 clinical evaluation with Dr. Vikas Patil (BAMS) focusing on Prakriti (constitution), lifestyle, digestion, and medical history.',
        points: [
          'Detailed review of current symptoms and existing medical reports',
          'Practical guidance on diet (Ahara), daily routine (Dinacharya) and precautions',
          'Transparent discussion of expected timelines and modern-medicine coordination',
          'Standard consultation fee: ₹200 (Mon–Sat, 8:00 AM – 10:00 PM)'
        ],
        disclaimer: 'No guaranteed cure claims. Ongoing prescribed medications should never be stopped without medical supervision.',
        fee: 'Consultation Fee: ₹200'
      },
      mr: {
        eyebrow: 'वैद्यकीय सल्ला',
        title: 'आयुर्वेदिक सल्ला व तपासणी',
        summary: 'डॉ. विकास पाटील (BAMS) यांच्याशी प्रकृती, आहार, पचनसंस्था आणि वैद्यकीय इतिहासावर आधारित सविस्तर वैयक्तिक सल्ला.',
        points: [
          'सध्याच्या तक्रारी आणि जुन्या रिपोर्ट्सचा सविस्तर आढावा',
          'आहार, दिनचर्या आणि आवश्यक काळजीबाबत व्यावहारिक मार्गदर्शन',
          'उपचारांची दिशा आणि आधुनिक औषधांसोबत समन्वयाची स्पष्ट चर्चा',
          'तपासणी शुल्क: ₹२०० (सोम–शनि, स. ८ ते रा. १०)'
        ],
        disclaimer: 'कोणत्याही आजारावर हमखास बरे होण्याचा दावा नाही. सुरू असलेली औषधे डॉक्टरांच्या सल्ल्याशिवाय बंद करू नका.',
        fee: 'तपासणी शुल्क: ₹२००'
      },
      hi: {
        eyebrow: 'चिकित्सीय परामर्श',
        title: 'आयुर्वेदिक परामर्श',
        summary: 'डॉ. विकास पाटील (BAMS) के साथ प्रकृति, पाचन, जीवनशैली और चिकित्सा इतिहास पर आधारित विस्तृत व्यक्तिगत परामर्श।',
        points: [
          'वर्तमान लक्षणों और पूर्व मेडिकल रिपोर्ट्स की समीक्षा',
          'आहार, दिनचर्या और आवश्यक सावधानियों पर व्यावहारिक मार्गदर्शन',
          'उपचार विकल्पों और आधुनिक दवाओं के साथ समन्वय की स्पष्ट जानकारी',
          'मानक परामर्श शुल्क: ₹200 (सोम–शनि, सुबह 8 – रात 10)'
        ],
        disclaimer: 'किसी बीमारी के पूर्ण इलाज का दावा नहीं। नियमित दवाएं बिना डॉक्टर की सलाह के बंद न करें।',
        fee: 'परामर्श शुल्क: ₹200'
      }
    },
    panchakarma: {
      topic: 'Panchakarma',
      visit: 'In-person clinic visit',
      en: {
        eyebrow: 'IN-CLINIC PROCEDURES',
        title: 'Panchakarma Therapies',
        summary: 'Classical Ayurvedic cleansing and restorative procedures performed at our Jalgaon clinic in three structured phases.',
        points: [
          'Purvakarma: Preparatory oleation (Snehana) and fomentation (Swedana)',
          'Pradhankarma: Core procedure selected strictly after clinical evaluation',
          'Paschatkarma: Post-therapy diet, rest and recovery protocol',
          'In-clinic only — never performed remotely via video call'
        ],
        disclaimer: 'Panchakarma suitability depends on age, strength and clinical condition. Procedure charges are confirmed after consultation.',
        fee: 'Initial Consultation: ₹200 · Procedure charges quoted post-assessment'
      },
      mr: {
        eyebrow: 'क्लिनिकमधील उपचार',
        title: 'पंचकर्म चिकित्सा',
        summary: 'जळगाव क्लिनिकमध्ये तीन टप्प्यांमध्ये केली जाणारी पारंपरिक आयुर्वेदिक शुद्धीकरण व पुनरुज्जीवन प्रक्रिया.',
        points: [
          'पूर्वकर्म: स्नेहन आणि स्वेदन पूर्वतयारी',
          'प्रधानकर्म: डॉक्टरांच्या तपासणीनंतर निवडलेला मुख्य उपचार',
          'पश्चात्कर्म: उपचारानंतरचा आहार व विश्रांतीचा नियम',
          'फक्त प्रत्यक्ष क्लिनिकमध्येच उपलब्ध'
        ],
        disclaimer: 'पंचकर्म कोणासाठी योग्य आहे हे रुग्णाच्या प्रकृती व वयानुसार तपासणीनंतरच ठरवले जाते.',
        fee: 'प्रारंभिक तपासणी: ₹२०० · उपचार शुल्क तपासणीनंतर'
      },
      hi: {
        eyebrow: 'क्लिनिक प्रक्रिया',
        title: 'पंचकर्म चिकित्सा',
        summary: 'जलगांव क्लिनिक में तीन व्यवस्थित चरणों में की जाने वाली पारंपरिक आयुर्वेदिक शोधन और स्वास्थ्य वर्धक चिकित्सा।',
        points: [
          'पूर्वकर्म: स्नेहन और स्वेदन की तैयारी',
          'प्रधानकर्म: डॉक्टर की जांच के बाद तय मुख्य प्रक्रिया',
          'पश्चात्कर्म: प्रक्रिया के बाद आहार और विश्राम के नियम',
          'केवल क्लिनिक में प्रत्यक्ष रूप से उपलब्ध'
        ],
        disclaimer: 'पंचकर्म की उपयुक्तता जांच के बाद ही तय की जाती है। प्रक्रिया शुल्क परामर्श के बाद बताया जाता है।',
        fee: 'प्रारंभिक परामर्श: ₹200 · प्रक्रिया शुल्क जांच के बाद'
      }
    },
    shirodhara: {
      topic: 'Shirodhara',
      visit: 'In-person clinic visit',
      en: {
        eyebrow: 'CLASSICAL THERAPY',
        title: 'Shirodhara',
        summary: 'A calming traditional procedure involving a gentle, steady stream of warm medicated oil or decoction over the forehead under clinic supervision.',
        points: [
          'Performed in a quiet, supervised in-clinic setting in Jalgaon',
          'Selection of medicated oil/liquid is individualized after consultation',
          'Requires pre-assessment to check blood pressure and contraindications',
          'Post-session care instructions are provided by the doctor'
        ],
        disclaimer: 'Suitability and session count are determined solely after clinical assessment.',
        fee: 'Initial Consultation: ₹200'
      },
      mr: {
        eyebrow: 'पारंपरिक चिकित्सा',
        title: 'शिरोधारा',
        summary: 'क्लिनिकच्या शांत वातावरणात कपाळावर कोमट औषधी तेलाची किंवा काढ्याची संथ धारा सोडण्याची पारंपरिक प्रक्रिया.',
        points: [
          'जळगाव क्लिनिकमध्ये तज्ज्ञांच्या देखरेखीखाली',
          'प्रकृतीनुसार योग्य औषधी द्रव्याची निवड',
          'उपचारापूर्वी रक्तदाब व आवश्यक तपासणी केली जाते',
          'सत्रानंतर घ्यायच्या काळजीच्या सूचना दिल्या जातात'
        ],
        disclaimer: 'योग्यता व सत्रांची संख्या प्रत्यक्ष तपासणीनंतर ठरवली जाते.',
        fee: 'प्रारंभिक तपासणी: ₹२००'
      },
      hi: {
        eyebrow: 'पारंपरिक चिकित्सा',
        title: 'शिरोधारा',
        summary: 'क्लिनिक की देखरेख में माथे पर गुनगुने औषधीय तेल या काढ़े की धीमी धारा डालने की शांत और पारंपरिक प्रक्रिया।',
        points: [
          'जलगांव क्लिनिक में शांत व सुरक्षित वातावरण में',
          'प्रकृति के अनुसार औषधीय द्रव्य का चयन',
          'प्रक्रिया से पहले रक्तचाप व चिकित्सीय जांच आवश्यक',
          'सत्र के बाद की सावधानियों का मार्गदर्शन'
        ],
        disclaimer: 'उपयुक्तता और सत्रों की संख्या जांच के बाद ही तय की जाती है।',
        fee: 'प्रारंभिक परामर्श: ₹200'
      }
    },
    basti: {
      topic: 'Basti',
      visit: 'In-person clinic visit',
      en: {
        eyebrow: 'CLASSICAL THERAPY',
        title: 'Basti Therapy',
        summary: 'A specialized Panchakarma procedure administered strictly under practitioner supervision after clinical evaluation.',
        points: [
          'Individualized assessment required before scheduling',
          'Careful screening for contraindications and digestive readiness',
          'Strict dietary and lifestyle instructions during the course',
          'Available exclusively in-clinic at Sai Ayurved Chikitsalay'
        ],
        disclaimer: 'Not suitable for every individual. Clinical clearance by Dr. Vikas Patil is mandatory.',
        fee: 'Initial Consultation: ₹200'
      },
      mr: {
        eyebrow: 'विशेष पंचकर्म',
        title: 'बस्ती उपचार',
        summary: 'वैद्यकीय तपासणीनंतर डॉक्टरांच्या देखरेखीखाली दिली जाणारी विशेष पंचकर्म चिकित्सा.',
        points: [
          'उपचारापूर्वी सखोल प्रकृती व आरोग्य तपासणी',
          'पचनशक्ती व इतर मर्यादांची खात्री केली जाते',
          'उपचारादरम्यान पथ्य व आहाराचे मार्गदर्शन',
          'फक्त प्रत्यक्ष क्लिनिकमध्येच उपलब्ध'
        ],
        disclaimer: 'ही पद्धत प्रत्येकासाठी योग्य नसते; डॉक्टरांची तपासणी आवश्यक आहे.',
        fee: 'प्रारंभिक तपासणी: ₹२००'
      },
      hi: {
        eyebrow: 'विशेष पंचकर्म',
        title: 'बस्ती चिकित्सा',
        summary: 'चिकित्सीय मूल्यांकन के बाद डॉक्टर की देखरेख में की जाने वाली विशेष पंचकर्म प्रक्रिया।',
        points: [
          'प्रक्रिया से पहले व्यक्तिगत स्वास्थ्य जांच अनिवार्य',
          'पाचन क्षमता और सावधानियों की पूरी समीक्षा',
          'उपचार के दौरान आहार और दिनचर्या के निर्देश',
          'केवल जलगांव क्लिनिक में उपलब्ध'
        ],
        disclaimer: 'यह प्रक्रिया सभी के लिए उपयुक्त नहीं होती; डॉक्टर की अनुमति आवश्यक है।',
        fee: 'प्रारंभिक परामर्श: ₹200'
      }
    },
    yoga: {
      topic: 'Yoga & naturopathy',
      visit: 'In-person clinic visit',
      en: {
        eyebrow: 'LIFESTYLE & WELLNESS',
        title: 'Yoga & Naturopathy Guidance',
        summary: 'Practical, sustainable daily-routine education combining Ayurvedic Dinacharya/Ritucharya with gentle Pranayama and movement.',
        points: [
          'Breathwork (Pranayama) and mobility guidance suited to age and stamina',
          'Sleep hygiene, meal timing and seasonal adjustments (Ritucharya)',
          'Safe modifications for joint, heart or metabolic considerations'
        ],
        disclaimer: 'Provided as complementary wellness education alongside required medical care.',
        fee: 'Consultation Fee: ₹200'
      },
      mr: {
        eyebrow: 'जीवनशैली मार्गदर्शन',
        title: 'योग व निसर्गोपचार मार्गदर्शन',
        summary: 'दिनचर्या, ऋतुचर्या, प्राणायाम आणि वयाला अनुरूप योगाभ्यासाचे व्यावहारिक मार्गदर्शन.',
        points: [
          'वय व क्षमतेनुसार प्राणायाम आणि हालचालींचे मार्गदर्शन',
          'झोपेची वेळ, जेवणाची शिस्त आणि ऋतुनुसार बदल',
          'सांधेदुखी किंवा इतर आजारांमध्ये सुरक्षित पर्याय'
        ],
        disclaimer: 'आवश्यक वैद्यकीय उपचारांसोबत पूरक आरोग्य मार्गदर्शन म्हणून दिले जाते.',
        fee: 'तपासणी शुल्क: ₹२००'
      },
      hi: {
        eyebrow: 'जीवनशैली मार्गदर्शन',
        title: 'योग और प्राकृतिक चिकित्सा मार्गदर्शन',
        summary: 'आयुर्वेदिक दिनचर्या, ऋतुचर्या, प्राणायाम और उम्र के अनुसार सुरक्षित योग अभ्यास का मार्गदर्शन।',
        points: [
          'क्षमता के अनुसार प्राणायाम और सहज व्यायाम सुझाव',
          'नींद, भोजन समय और मौसम के अनुसार बदलाव',
          'जोड़ों के दर्द या अन्य स्थितियों में सुरक्षित विकल्प'
        ],
        disclaimer: 'यह आवश्यक चिकित्सा देखभाल के साथ सहायक स्वास्थ्य शिक्षा के रूप में दिया जाता है।',
        fee: 'परामर्श शुल्क: ₹200'
      }
    },
    video: {
      topic: 'Video consultation',
      visit: 'Video consultation request',
      en: {
        eyebrow: 'TELECONSULTATION',
        title: 'Video Consultation Request',
        summary: 'Connect with Dr. Vikas Patil from anywhere in India for initial Ayurvedic guidance and follow-up discussions.',
        points: [
          'Submit preferred date (Mon–Sat) and time slot via WhatsApp request',
          'Clinic team confirms availability, fee (₹200) and video link',
          'Conducted in accordance with applicable AYUSH telemedicine norms',
          'Note: Physical examinations and Panchakarma require an in-person clinic visit'
        ],
        disclaimer: 'Not for medical emergencies. Do not send sensitive medical reports in the website form.',
        fee: 'Video Consultation Fee: ₹200'
      },
      mr: {
        eyebrow: 'ऑनलाइन सल्ला',
        title: 'व्हिडिओ कन्सल्टेशन विनंती',
        summary: 'भारतातील कोठूनही डॉ. विकास पाटील यांच्याशी ऑनलाइन आयुर्वेदिक मार्गदर्शनासाठी संपर्क साधा.',
        points: [
          'सोम–शनि मधील तारीख आणि वेळ WhatsApp द्वारे पाठवा',
          'क्लिनिककडून वेळ, शुल्क (₹२००) आणि व्हिडिओ लिंक कळवली जाईल',
          'आयुष टेलीमेडिसिन नियमांनुसार मार्गदर्शन',
          'टीप: प्रत्यक्ष तपासणी व पंचकर्म फक्त क्लिनिकमध्येच होतात'
        ],
        disclaimer: 'आपत्कालीन स्थितीसाठी नाही. फॉर्ममध्ये मेडिकल रिपोर्ट पाठवू नका.',
        fee: 'व्हिडिओ सल्ला शुल्क: ₹२००'
      },
      hi: {
        eyebrow: 'टेलीकंसल्टेशन',
        title: 'वीडियो परामर्श अनुरोध',
        summary: 'भारत में कहीं से भी प्रारंभिक आयुर्वेदिक मार्गदर्शन के लिए डॉ. विकास पाटील से ऑनलाइन जुड़ें।',
        points: [
          'सोम–शनि के बीच अपनी पसंदीदा तारीख व समय WhatsApp अनुरोध से भेजें',
          'क्लिनिक टीम उपलब्धता, शुल्क (₹200) और वीडियो लिंक की पुष्टि करेगी',
          'आयुष टेलीमेडिसिन दिशानिर्देशों के अनुरूप परामर्श',
          'नोट: प्रत्यक्ष जांच और पंचकर्म के लिए क्लिनिक आना आवश्यक है'
        ],
        disclaimer: 'आपातकालीन स्थितियों के लिए नहीं। वेबसाइट फॉर्म में मेडिकल रिपोर्ट न भेजें।',
        fee: 'वीडियो परामर्श शुल्क: ₹200'
      }
    }
  };

  const FAQ_ANSWERS = {
    en: {
      hours: 'The clinic is open Monday to Saturday, 8:00 AM to 10:00 PM, and is closed on Sundays (weekly off). The automated FAQ assistant is available 24/7; this does not mean a doctor is available 24/7.',
      fee: 'The standard consultation fee is ₹200. Charges for Panchakarma, Shirodhara, Basti or prescribed medicines depend on the treatment plan and are confirmed by Dr. Vikas Patil after clinical assessment.',
      address: 'Sai Ayurved Chikitsalay is at 26, Tagore Nagar, near Bhaskar Market, Jalgaon, Maharashtra, India. You can open the location via the Google Maps link in the Contact section.',
      phone: 'You can reach the clinic on +91 93569 66488 or email vikaspatil1966@gmail.com. Use the green WhatsApp button for quick messages.',
      doctor: 'Dr. Vikas Patil (BAMS) has 36 years of stated clinical experience and provided registration number I-20231. Please contact the clinic for any further professional details.',
      services: 'Available services include Ayurvedic consultation (₹200), Panchakarma, Shirodhara, Basti therapy, yoga & naturopathy guidance, and video consultation requests.',
      panchakarma: 'Panchakarma therapies are available at the Jalgaon clinic. Suitability, preparation (Purvakarma) and after-care are decided by Dr. Vikas Patil after an individual assessment.',
      shirodhara: 'Shirodhara is an in-clinic Ayurvedic therapy. Suitability, precautions and charges are explained after a clinical consultation.',
      basti: 'Basti is an in-clinic Ayurvedic therapy and is not suitable for everyone. Eligibility is determined only after clinical assessment by the doctor.',
      yoga: 'The clinic offers wellness guidance on yoga, breathing practices (Pranayama), Dinacharya and Ritucharya.',
      video: 'Video consultations are available by prior request (consultation fee ₹200), subject to doctor availability and telemedicine guidelines. Use the Appointment Request form and choose "Video consultation request".',
      appointment: 'Use the Appointment Request form on this page (Mon–Sat dates only; closed Sundays). Your details open in WhatsApp and the clinic confirms the slot.',
      language: 'This website supports English, Marathi (मराठी), and Hindi (हिन्दी). Use the language switcher in the top bar anytime.',
      kushai: 'Kushai Naturals is a separate farm & food brand and is not part of this Sai Ayurved Chikitsalay medical website.',
      safety: 'I can share general clinic information, but I cannot assess symptoms, interpret reports, diagnose a condition, recommend medicines or provide doses. Please speak directly with a qualified doctor. Do not stop prescribed treatment. For emergencies, visit the nearest emergency medical facility immediately.',
      fallback: 'I do not have an approved FAQ answer for that question yet. Please contact the clinic on +91 93569 66488 or message on WhatsApp. Please do not share medical reports or private health details here.'
    },
    mr: {
      hours: 'क्लिनिक सोमवार ते शनिवार, सकाळी ८:०० ते रात्री १०:०० पर्यंत सुरू असते आणि दर रविवारी बंद असते (साप्ताहिक सुट्टी). २४/७ FAQ सहाय्यक केवळ सामान्य माहितीसाठी आहे.',
      fee: 'नियमित तपासणी शुल्क ₹२०० आहे. पंचकर्म, शिरोधारा, बस्ती किंवा औषधांचा खर्च तपासणीनंतर डॉ. विकास पाटील यांच्याकडून निश्चित केला जातो.',
      address: 'साई आयुर्वेद चिकित्सालय, २६, टागोर नगर, भास्कर मार्केट जवळ, जळगाव, महाराष्ट्र येथे आहे. संपर्क विभागात Google Maps ची लिंक दिली आहे.',
      phone: 'तुम्ही +91 93569 66488 वर कॉल किंवा WhatsApp करू शकता किंवा vikaspatil1966@gmail.com वर ईमेल करू शकता.',
      doctor: 'डॉ. विकास पाटील (BAMS) यांना ३६ वर्षांचा अनुभव असून त्यांचा नोंदणी क्रमांक I-20231 आहे.',
      services: 'क्लिनिकमध्ये आयुर्वेदिक सल्ला (₹२००), पंचकर्म, शिरोधारा, बस्ती, योग व निसर्गोपचार मार्गदर्शन आणि व्हिडिओ कन्सल्टेशन सेवा उपलब्ध आहेत.',
      panchakarma: 'पंचकर्म उपचार जळगाव क्लिनिकमध्ये उपलब्ध आहेत. रुग्णाच्या तपासणीनंतरच योग्य उपचार ठरवले जातात.',
      shirodhara: 'शिरोधारा हा क्लिनिकमध्ये केला जाणारा आयुर्वेदिक उपचार आहे. तपासणीनंतर त्याची योग्यता व खर्च सांगितला जातो.',
      basti: 'बस्ती चिकित्सा ही डॉक्टरांच्या प्रत्यक्ष तपासणी व देखरेखीखाली केली जाते; ती सर्वांसाठी योग्य नसते.',
      yoga: 'क्लिनिकमध्ये योग, प्राणायाम, दिनचर्या आणि ऋतुचर्या यांबाबत आरोग्य मार्गदर्शन दिले जाते.',
      video: 'ऑनलाइन व्हिडिओ कन्सल्टेशन पूर्व विनंतीनुसार उपलब्ध आहे (तपासणी शुल्क ₹२००). अपॉइंटमेंट फॉर्ममध्ये "व्हिडिओ कन्सल्टेशन विनंती" निवडा.',
      appointment: 'अपॉइंटमेंट फॉर्ममध्ये सोमवार ते शनिवार मधील तारीख निवडा (रविवार बंद). सबमिट केल्यावर WhatsApp मेसेज तयार होईल आणि क्लिनिक वेळ निश्चित करेल.',
      language: 'ही वेबसाइट English, मराठी आणि हिन्दी या तीनही भाषांमध्ये उपलब्ध आहे. वरच्या बाजूला भाषा बदलता येते.',
      kushai: 'कुशाई नॅचरल्स हा स्वतंत्र खाद्य उत्पादनांचा ब्रँड आहे आणि तो साई आयुर्वेद चिकित्सालयाच्या वैद्यकीय वेबसाइटचा भाग नाही.',
      safety: 'मी केवळ क्लिनिकची सामान्य माहिती देऊ शकतो; मी लक्षणे तपासू शकत नाही, निदान करू शकत नाही किंवा औषधे सुचवू शकत नाही. कृपया डॉक्टरांशी थेट संपर्क साधा. आपत्कालीन परिस्थितीत त्वरित जवळच्या रुग्णालयात जा.',
      fallback: 'या प्रश्नाचे उत्तर सध्या माझ्या FAQ यादीत नाही. कृपया +91 93569 66488 वर संपर्क साधा किंवा WhatsApp करा. येथे मेडिकल रिपोर्ट शेअर करू नका.'
    },
    hi: {
      hours: 'क्लिनिक सोमवार से शनिवार, सुबह 8:00 से रात 10:00 बजे तक खुला रहता है और हर रविवार को बंद रहता है (साप्ताहिक अवकाश)। 24/7 FAQ सहायक केवल सामान्य जानकारी के लिए है।',
      fee: 'मानक परामर्श शुल्क ₹200 है। पंचकर्म, शिरोधारा, बस्ती या दवाओं का शुल्क जांच के बाद डॉ. विकास पाटील द्वारा तय किया जाता है।',
      address: 'साई आयुर्वेद चिकित्सालय, 26, टैगोर नगर, भास्कर मार्केट के पास, जलगांव, महाराष्ट्र में स्थित है। संपर्क अनुभाग में Google Maps लिंक उपलब्ध है।',
      phone: 'आप +91 93569 66488 पर कॉल या WhatsApp कर सकते हैं, या vikaspatil1966@gmail.com पर ईमेल कर सकते हैं।',
      doctor: 'डॉ. विकास पाटील (BAMS) को 36 वर्षों का अनुभव है और उनका पंजीयन क्रमांक I-20231 है।',
      services: 'उपलब्ध सेवाओं में आयुर्वेदिक परामर्श (₹200), पंचकर्म, शिरोधारा, बस्ती, योग और प्राकृतिक चिकित्सा मार्गदर्शन व वीडियो परामर्श शामिल हैं।',
      panchakarma: 'पंचकर्म उपचार जलगांव क्लिनिक में उपलब्ध हैं। व्यक्तिगत जांच के बाद ही उपयुक्त प्रक्रिया तय की जाती है।',
      shirodhara: 'शिरोधारा क्लिनिक में किया जाने वाला आयुर्वेदिक उपचार है। जांच के बाद इसकी उपयुक्तता और शुल्क बताया जाता है।',
      basti: 'बस्ती चिकित्सा डॉक्टर की जांच और देखरेख में ही की जाती है; यह हर किसी के लिए उपयुक्त नहीं होती।',
      yoga: 'क्लिनिक में योग, प्राणायाम, दिनचर्या और ऋतुचर्या पर स्वास्थ्य मार्गदर्शन दिया जाता है।',
      video: 'वीडियो परामर्श पूर्व अनुरोध के अनुसार उपलब्ध है (परामर्श शुल्क ₹200)। अपॉइंटमेंट फॉर्म में "वीडियो परामर्श अनुरोध" चुनें।',
      appointment: 'अपॉइंटमेंट फॉर्म में सोमवार से शनिवार के बीच की तारीख चुनें (रविवार बंद)। फॉर्म सबमिट करने पर WhatsApp संदेश खुलेगा और क्लिनिक समय की पुष्टि करेगा।',
      language: 'यह वेबसाइट English, मराठी और हिन्दी तीनों भाषाओं में उपलब्ध है। ऊपर दिए गए बटन से भाषा बदलें।',
      kushai: 'कुशाई नेचरल्स एक अलग कृषि व खाद्य ब्रांड है और साई आयुर्वेद चिकित्सालय की चिकित्सा वेबसाइट का हिस्सा नहीं है।',
      safety: 'मैं केवल सामान्य जानकारी दे सकता हूँ; मैं लक्षणों की जांच, निदान या दवाओं की सलाह नहीं दे सकता। कृपया सीधे योग्य डॉक्टर से परामर्श लें। आपात स्थिति में तुरंत नजदीकी अस्पताल जाएं।',
      fallback: 'इस प्रश्न का उत्तर मेरे FAQ में उपलब्ध नहीं है। कृपया +91 93569 66488 पर संपर्क करें या WhatsApp करें। कृपया यहां मेडिकल रिपोर्ट साझा न करें।'
    }
  };

  let currentLang = 'en';

  // --------------------------------------------------------------------------
  // Live IST Clinic Status Badge
  // --------------------------------------------------------------------------
  function updateClinicStatus() {
    const badge = $('clinicStatusBadge');
    const textEl = $('clinicStatusText');
    if (!badge || !textEl) return;

    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    try {
      const now = new Date();
      const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Kolkata',
        weekday: 'short',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).formatToParts(now);

      const weekday = parts.find((p) => p.type === 'weekday')?.value;
      const hour = Number(parts.find((p) => p.type === 'hour')?.value || 0);

      if (weekday === 'Sun') {
        badge.classList.add('is-closed');
        textEl.textContent = dict.liveClosedSunday;
      } else if (hour >= 8 && hour < 22) {
        badge.classList.remove('is-closed');
        textEl.textContent = dict.liveOpen;
      } else {
        badge.classList.add('is-closed');
        textEl.textContent = dict.liveClosedHours;
      }
    } catch (_) {
      badge.classList.remove('is-closed');
      textEl.textContent = dict.liveOpen;
    }
  }

  // --------------------------------------------------------------------------
  // Language Switcher
  // --------------------------------------------------------------------------
  function getInitialLanguage() {
    try {
      const param = new URLSearchParams(window.location.search).get('lang');
      if (param && TRANSLATIONS[param]) return param;
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved && TRANSLATIONS[saved]) return saved;
    } catch (_) {}
    return 'en';
  }

  function applyLanguage(lang) {
    if (!TRANSLATIONS[lang]) lang = 'en';
    currentLang = lang;
    const dict = TRANSLATIONS[lang];
    document.documentElement.lang = lang;
    document.title = dict.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const isActive = btn.dataset.lang === lang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    updateClinicStatus();
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch (_) {}
  }

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  $('year').textContent = new Date().getFullYear();

  // Mobile navigation
  const menuToggle = $('menuToggle');
  const mainNav = $('mainNav');
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    });
    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Service card links pre-select the corresponding topic/visit type
  document.querySelectorAll('[data-select-topic]').forEach((link) => {
    link.addEventListener('click', () => {
      const topic = link.getAttribute('data-select-topic');
      const visit = link.getAttribute('data-select-visit');
      if (topic && $('topicSelect')) $('topicSelect').value = topic;
      if (visit && $('visitType')) $('visitType').value = visit;
    });
  });

  // --------------------------------------------------------------------------
  // Treatment Deep-Dive Modal
  // --------------------------------------------------------------------------
  const modal = $('treatmentModal');
  const modalClose = $('modalClose');
  const modalBookBtn = $('modalBookBtn');

  function openDetailModal(key) {
    const item = SERVICE_DETAILS[key];
    if (!item || !modal) return;
    const copy = item[currentLang] || item.en;
    $('modalEyebrow').textContent = copy.eyebrow;
    $('modalTitle').textContent = copy.title;
    $('modalSummary').textContent = copy.summary;
    $('modalDisclaimer').textContent = copy.disclaimer;
    $('modalFeeNote').textContent = copy.fee;

    const list = $('modalPoints');
    list.innerHTML = '';
    copy.points.forEach((pt) => {
      const li = document.createElement('li');
      li.textContent = pt;
      list.appendChild(li);
    });

    modalBookBtn.dataset.modalTopic = item.topic;
    modalBookBtn.dataset.modalVisit = item.visit;
    modal.hidden = false;
    modalClose.focus();
  }

  function closeModal() {
    if (modal) modal.hidden = true;
  }

  document.querySelectorAll('.service-detail-btn').forEach((btn) => {
    btn.addEventListener('click', () => openDetailModal(btn.dataset.detailKey));
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.hidden) closeModal();
  });
  if (modalBookBtn) {
    modalBookBtn.addEventListener('click', () => {
      const topic = modalBookBtn.dataset.modalTopic;
      const visit = modalBookBtn.dataset.modalVisit;
      if (topic && $('topicSelect')) $('topicSelect').value = topic;
      if (visit && $('visitType')) $('visitType').value = visit;
      closeModal();
    });
  }

  // --------------------------------------------------------------------------
  // Appointment Form with Sunday Weekly-Off Enforcement
  // --------------------------------------------------------------------------
  function isSundayDate(isoDate) {
    if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return false;
    const [y, m, d] = isoDate.split('-').map(Number);
    return new Date(y, m - 1, d).getDay() === 0;
  }

  const dateInput = $('preferredDate');
  const formStatus = $('formStatus');
  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  dateInput.min = localToday;

  dateInput.addEventListener('change', () => {
    if (isSundayDate(dateInput.value)) {
      formStatus.textContent = TRANSLATIONS[currentLang].errSunday;
      formStatus.classList.add('is-error');
    } else {
      formStatus.textContent = '';
      formStatus.classList.remove('is-error');
    }
  });

  $('appointmentForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    formStatus.classList.remove('is-error');

    if (!form.reportValidity()) return;

    const phone = $('phone').value.trim();
    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 8 || phoneDigits.length > 15) {
      formStatus.textContent = TRANSLATIONS[currentLang].errPhone;
      formStatus.classList.add('is-error');
      return;
    }

    const chosenDate = dateInput.value;
    if (isSundayDate(chosenDate)) {
      formStatus.textContent = TRANSLATIONS[currentLang].errSunday;
      formStatus.classList.add('is-error');
      dateInput.focus();
      return;
    }

    const details = [
      'Hello Sai Ayurved Chikitsalay, I would like to request an appointment.',
      `Name: ${$('fullName').value.trim()}`,
      `Contact number: ${phone}`,
      `Appointment type: ${$('visitType').value}`,
      `Enquiry: ${$('topicSelect').value}`,
      `Preferred date: ${chosenDate}`,
      `Preferred time: ${$('preferredTime').value}`,
      'Consultation fee noted: ₹200',
      '',
      'Please confirm availability and next steps. I understand this is a request, not a confirmed appointment.'
    ].join('\n');

    formStatus.textContent = TRANSLATIONS[currentLang].statusOpeningWa;
    const url = `https://wa.me/${PHONE}?text=${encodeURIComponent(details)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  });

  // --------------------------------------------------------------------------
  // Multilingual 24/7 Rules-Based FAQ Assistant
  // --------------------------------------------------------------------------
  const launcher = $('chatLauncher');
  const panel = $('chatPanel');
  const messages = $('chatMessages');
  const input = $('chatInput');

  const closeChat = () => {
    panel.hidden = true;
    launcher.setAttribute('aria-expanded', 'false');
  };

  launcher.addEventListener('click', () => {
    panel.hidden = !panel.hidden;
    launcher.setAttribute('aria-expanded', String(!panel.hidden));
    if (!panel.hidden) input.focus();
  });

  $('chatClose').addEventListener('click', closeChat);

  function addMessage(text, type) {
    const node = document.createElement('div');
    node.className = `chat-bubble ${type === 'user' ? 'user-bubble' : 'bot-bubble'}`;
    node.textContent = text;
    messages.appendChild(node);
    messages.scrollTop = messages.scrollHeight;
  }

  const safetyTerms = [
    'diagnose', 'diagnosis', 'prescribe', 'prescription', 'dosage', 'dose',
    'medicine', 'medication', 'tablet', 'cure', 'cancer', 'heart attack',
    'chest pain', 'breathing', 'bleeding', 'suicid', 'pregnan', 'report',
    'symptom', 'my pain', 'my sugar', 'my bp',
    'औषध', 'गोळी', 'दवा', 'रिपोर्ट', 'निदान', 'लक्षण', 'लक्षणे', 'छातीत', 'सीने में'
  ];

  const intentRules = [
    { key: 'fee', terms: ['fee', 'price', 'charge', 'cost', 'rupee', '200', 'rs', 'शुल्क', 'फीस', 'किंमत', 'पैसे', '२००'] },
    { key: 'hours', terms: ['hour', 'timing', 'open', 'close', 'time', 'sunday', 'holiday', 'off', 'वेळ', 'रविवार', 'सुट्टी', 'बंद', 'समय', 'अवकाश', 'छुट्टी'] },
    { key: 'address', terms: ['address', 'location', 'where', 'map', 'reach', 'jalgaon', 'पत्ता', 'पता', 'लोकेशन', 'जळगाव', 'जलगांव'] },
    { key: 'phone', terms: ['phone', 'contact', 'call', 'whatsapp', 'number', 'email', 'फोन', 'संपर्क', 'नंबर', 'ईमेल'] },
    { key: 'doctor', terms: ['doctor', 'vikas', 'patil', 'qualification', 'bams', 'experience', 'registration', 'डॉक्टर', 'पाटील', 'अनुभव', 'नोंदणी', 'पंजीयन'] },
    { key: 'panchakarma', terms: ['panchakarma', 'panch karma', 'पंचकर्म'] },
    { key: 'shirodhara', terms: ['shirodhara', 'shiro dhara', 'शिरोधारा'] },
    { key: 'basti', terms: ['basti', 'बस्ती'] },
    { key: 'yoga', terms: ['yoga', 'naturopathy', 'pranayama', 'योग', 'प्राणायाम', 'निसर्गोपचार', 'प्राकृतिक'] },
    { key: 'video', terms: ['video', 'online', 'consult', 'consultation', 'व्हिडिओ', 'वीडियो', 'ऑनलाइन'] },
    { key: 'appointment', terms: ['appointment', 'book', 'booking', 'visit', 'अपॉइंटमेंट', 'बुकिंग', 'भेट'] },
    { key: 'services', terms: ['service', 'treatment', 'offer', 'सेवा', 'उपचार', 'सेवाएं'] },
    { key: 'language', terms: ['language', 'marathi', 'hindi', 'english', 'भाषा', 'मराठी', 'हिंदी', 'हिन्दी'] },
    { key: 'kushai', terms: ['kushai', 'naturals', 'organics', 'honey', 'mango', 'turmeric', 'chilli', 'कुशाई'] }
  ];

  function getAnswer(raw) {
    const q = raw.toLowerCase();
    const answers = FAQ_ANSWERS[currentLang] || FAQ_ANSWERS.en;

    if (safetyTerms.some((term) => q.includes(term))) {
      return answers.safety;
    }
    const matched = intentRules.find((rule) => rule.terms.some((term) => q.includes(term)));
    if (matched) return answers[matched.key];
    return answers.fallback;
  }

  function ask(question) {
    const clean = question.trim();
    if (!clean) return;
    addMessage(clean, 'user');
    addMessage(getAnswer(clean), 'bot');
  }

  $('chatForm').addEventListener('submit', (event) => {
    event.preventDefault();
    ask(input.value);
    input.value = '';
  });

  document.querySelectorAll('.quick-questions button').forEach((button) => {
    button.addEventListener('click', () => {
      const qKey = button.getAttribute('data-q-key');
      const answers = FAQ_ANSWERS[currentLang] || FAQ_ANSWERS.en;
      addMessage(button.textContent.trim(), 'user');
      addMessage(answers[qKey] || answers.fallback, 'bot');
    });
  });

  applyLanguage(getInitialLanguage());
  setInterval(updateClinicStatus, 60000);
})();
