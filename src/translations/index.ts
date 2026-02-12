/**
 * Translation system for the application
 * Contains all text strings organized by language
 */

import { Language } from '@/utils/i18n'

// Define the structure of our translations
type TranslationKeys = {
  common: {
    login: string
    logout: string
    register: string
    pleaseLogin: string
    send: string
  }
  home: {
    title: string
    subtitle: string
    greeting: string
    greetingSubtitle: string
    welcomeMessage: string
    inputPlaceholder: string
  }
  navigation: { settings: string }
  settings: {
    title: string
    loginRequired: string
  }
}

// Define translations for each supported language
type Translations = {
  [key in Language]: TranslationKeys
}

export const translations: Translations = {
  // English
  en: {
    common: {
      login: 'Login',
      logout: 'Logout',
      register: 'Register',
      pleaseLogin: 'Please login',
      send: 'Send',
    },
    home: {
      title: 'Welcome!',
      subtitle: "It's a pleasure to have you here!",
      greeting: 'Hello Anon!',
      greetingSubtitle: 'Sit back, relax, and build something cool!',
      welcomeMessage:
        "Copy-paste here your medical results or prescriptions to have them explained in simple words. We use Claude Sonnet 4.7 (by Anthropic), but we don't know who you are so they won't know it either. You can remove names, but feel free to specify your gender, age and weight. Keep in mind that this analysis is provided for informational and educational purposes only. It is not a substitute for professional medical advice. Only your doctor can properly interpret these results in the context of your overall health, medical history, and current treatments.",
      inputPlaceholder: 'Medical results, prescriptions, etc.',
    },
    navigation: {
      settings: 'Settings',
    },
    settings: {
      title: 'Settings',
      loginRequired: 'Please login to access your settings',
    },
  },

  // Mandarin Chinese
  zh: {
    common: {
      login: '登录',
      logout: '登出',
      register: '注册',
      pleaseLogin: '请登录',
      send: '发送',
    },
    home: {
      title: '欢迎！',
      subtitle: '很高兴您来到这里！',
      greeting: '你好，匿名用户！',
      greetingSubtitle: '坐下来，放松，创造一些很酷的东西！',
      welcomeMessage:
        '在此复制粘贴您的医疗结果或处方，以简单的语言进行解释。我们使用Claude Sonnet 4.7（由Anthropic提供），但我们不知道您是谁，所以他们也不会知道。您可以删除姓名，但可以随意指定您的性别、年龄和体重。请记住，此分析仅供参考和教育目的。它不能替代专业医疗建议。只有您的医生才能在您的整体健康状况、病史和当前治疗的背景下正确解释这些结果。',
      inputPlaceholder: '医疗结果、处方等',
    },
    navigation: {
      settings: '设置',
    },
    settings: {
      title: '设置',
      loginRequired: '请登录以访问您的设置',
    },
  },

  // Hindi
  hi: {
    common: {
      login: 'लॉगिन',
      logout: 'लॉगआउट',
      register: 'रजिस्टर करें',
      pleaseLogin: 'कृपया लॉगिन करें',
      send: 'भेजें',
    },
    home: {
      title: 'स्वागत है!',
      subtitle: 'आपका यहाँ स्वागत है!',
      greeting: 'नमस्ते मित्र!',
      greetingSubtitle: 'आराम से बैठें और कुछ शानदार बनाएं!',
      welcomeMessage:
        'अपने चिकित्सा परिणाम या नुस्खे को सरल शब्दों में समझाने के लिए यहाँ कॉपी-पेस्ट करें। हम Claude Sonnet 4.7 (Anthropic द्वारा) का उपयोग करते हैं, लेकिन हम नहीं जानते कि आप कौन हैं इसलिए वे भी नहीं जानते होंगे। आप नाम हटा सकते हैं, लेकिन अपना लिंग, उम्र और वजन बताने में संकोच न करें। ध्यान रखें कि यह विश्लेषण केवल सूचनात्मक और शैक्षिक उद्देश्यों के लिए प्रदान किया गया है। यह पेशेवर चिकित्सा सलाह का विकल्प नहीं है। केवल आपका डॉक्टर ही आपके समग्र स्वास्थ्य, चिकित्सा इतिहास और वर्तमान उपचारों के संदर्भ में इन परिणामों की सही व्याख्या कर सकता है।',
      inputPlaceholder: 'चिकित्सा परिणाम, नुस्खे, आदि',
    },
    navigation: {
      settings: 'सेटिंग्स',
    },
    settings: {
      title: 'सेटिंग्स',
      loginRequired: 'अपनी सेटिंग्स एक्सेस करने के लिए कृपया लॉगिन करें',
    },
  },

  // Spanish
  es: {
    common: {
      login: 'Iniciar sesión',
      logout: 'Cerrar sesión',
      register: 'Registrarse',
      pleaseLogin: 'Por favor inicia sesión',
      send: 'Enviar',
    },
    home: {
      title: '¡Bienvenido!',
      subtitle: '¡Es un placer tenerte aquí!',
      greeting: '¡Hola Anon!',
      greetingSubtitle: '¡Siéntate, relájate y crea algo genial!',
      welcomeMessage:
        'Copie y pegue aquí sus resultados médicos o recetas para que se los expliquen en palabras simples. Usamos Claude Sonnet 4.7 (de Anthropic), pero no sabemos quién es usted, así que ellos tampoco lo sabrán. Puede eliminar nombres, pero siéntase libre de especificar su género, edad y peso. Tenga en cuenta que este análisis se proporciona únicamente con fines informativos y educativos. No sustituye el consejo médico profesional. Solo su médico puede interpretar correctamente estos resultados en el contexto de su salud general, historial médico y tratamientos actuales.',
      inputPlaceholder: 'Resultados médicos, recetas, etc.',
    },
    navigation: {
      settings: 'Configuración',
    },
    settings: {
      title: 'Configuración',
      loginRequired: 'Por favor inicia sesión para acceder a tu configuración',
    },
  },

  // French
  fr: {
    common: {
      login: 'Connexion',
      logout: 'Déconnexion',
      register: "S'inscrire",
      pleaseLogin: 'Veuillez vous connecter',
      send: 'Envoyer',
    },
    home: {
      title: 'Bienvenue !',
      subtitle: "C'est un plaisir de vous avoir ici !",
      greeting: 'Bonjour Anon !',
      greetingSubtitle: 'Détendez-vous et créez quelque chose de cool !',
      welcomeMessage:
        "Copiez-collez ici vos résultats médicaux ou ordonnances pour les faire expliquer en termes simples. Nous utilisons Claude Sonnet 4.7 (par Anthropic), mais nous ne savons pas qui vous êtes, donc ils ne le sauront pas non plus. Vous pouvez supprimer les noms, mais n'hésitez pas à préciser votre sexe, âge et poids. Gardez à l'esprit que cette analyse est fournie à des fins informatives et éducatives uniquement. Elle ne remplace pas un avis médical professionnel. Seul votre médecin peut correctement interpréter ces résultats dans le contexte de votre santé globale, de vos antécédents médicaux et de vos traitements actuels.",
      inputPlaceholder: 'Résultats médicaux, ordonnances, etc.',
    },
    navigation: {
      settings: 'Paramètres',
    },
    settings: {
      title: 'Paramètres',
      loginRequired: 'Veuillez vous connecter pour accéder à vos paramètres',
    },
  },

  // Arabic
  ar: {
    common: {
      login: 'تسجيل الدخول',
      logout: 'تسجيل الخروج',
      register: 'التسجيل',
      pleaseLogin: 'الرجاء تسجيل الدخول',
      send: 'إرسال',
    },
    home: {
      title: 'مرحباً!',
      subtitle: 'يسعدنا وجودك هنا!',
      greeting: 'مرحبا أيها المجهول!',
      greetingSubtitle: 'استرخ وابنِ شيئاً رائعاً!',
      welcomeMessage:
        'انسخ والصق هنا نتائجك الطبية أو وصفاتك الطبية لشرحها بكلمات بسيطة. نستخدم Claude Sonnet 4.7 (من Anthropic)، لكننا لا نعرف من أنت لذا لن يعرفوا أيضاً. يمكنك إزالة الأسماء، لكن لا تتردد في تحديد جنسك وعمرك ووزنك. ضع في اعتبارك أن هذا التحليل مقدم لأغراض إعلامية وتعليمية فقط. إنه ليس بديلاً عن المشورة الطبية المهنية. طبيبك فقط هو من يمكنه تفسير هذه النتائج بشكل صحيح في سياق صحتك العامة وتاريخك الطبي وعلاجاتك الحالية.',
      inputPlaceholder: 'النتائج الطبية، الوصفات الطبية، إلخ',
    },
    navigation: {
      settings: 'الإعدادات',
    },
    settings: {
      title: 'الإعدادات',
      loginRequired: 'يرجى تسجيل الدخول للوصول إلى إعداداتك',
    },
  },

  // Bengali
  bn: {
    common: {
      login: 'লগ ইন',
      logout: 'লগ আউট',
      register: 'নিবন্ধন করুন',
      pleaseLogin: 'অনুগ্রহ করে লগইন করুন',
      send: 'পাঠান',
    },
    home: {
      title: 'স্বাগতম!',
      subtitle: 'আপনাকে এখানে পেয়ে আনন্দিত!',
      greeting: 'হ্যালো বন্ধু!',
      greetingSubtitle: 'বসুন, আরাম করুন এবং কিছু দুর্দান্ত তৈরি করুন!',
      welcomeMessage:
        'আপনার চিকিৎসা ফলাফল বা প্রেসক্রিপশন সহজ শব্দে ব্যাখ্যা করতে এখানে কপি-পেস্ট করুন। আমরা Claude Sonnet 4.7 (Anthropic দ্বারা) ব্যবহার করি, কিন্তু আমরা জানি না আপনি কে তাই তারাও জানবে না। আপনি নাম মুছে ফেলতে পারেন, তবে আপনার লিঙ্গ, বয়স এবং ওজন উল্লেখ করতে দ্বিধা করবেন না। মনে রাখবেন যে এই বিশ্লেষণ শুধুমাত্র তথ্যমূলক এবং শিক্ষামূলক উদ্দেশ্যে প্রদান করা হয়। এটি পেশাদার চিকিৎসা পরামর্শের বিকল্প নয়। শুধুমাত্র আপনার ডাক্তারই আপনার সামগ্রিক স্বাস্থ্য, চিকিৎসা ইতিহাস এবং বর্তমান চিকিৎসার প্রেক্ষাপটে এই ফলাফলগুলি সঠিকভাবে ব্যাখ্যা করতে পারেন।',
      inputPlaceholder: 'চিকিৎসা ফলাফল, প্রেসক্রিপশন ইত্যাদি',
    },
    navigation: {
      settings: 'সেটিংস',
    },
    settings: {
      title: 'সেটিংস',
      loginRequired: 'আপনার সেটিংস অ্যাক্সেস করতে অনুগ্রহ করে লগইন করুন',
    },
  },

  // Russian
  ru: {
    common: {
      login: 'Вход',
      logout: 'Выход',
      register: 'Регистрация',
      pleaseLogin: 'Пожалуйста, войдите',
      send: 'Отправить',
    },
    home: {
      title: 'Добро пожаловать!',
      subtitle: 'Рады видеть вас здесь!',
      greeting: 'Привет, незнакомец!',
      greetingSubtitle: 'Расслабьтесь и создайте что-нибудь крутое!',
      welcomeMessage:
        'Скопируйте и вставьте сюда свои медицинские результаты или рецепты, чтобы получить их объяснение простыми словами. Мы используем Claude Sonnet 4.7 (от Anthropic), но мы не знаем, кто вы, поэтому они тоже не будут знать. Вы можете удалить имена, но не стесняйтесь указать свой пол, возраст и вес. Имейте в виду, что этот анализ предоставляется только в информационных и образовательных целях. Он не заменяет профессиональную медицинскую консультацию. Только ваш врач может правильно интерпретировать эти результаты в контексте вашего общего здоровья, истории болезни и текущего лечения.',
      inputPlaceholder: 'Медицинские результаты, рецепты и т.д.',
    },
    navigation: {
      settings: 'Настройки',
    },
    settings: {
      title: 'Настройки',
      loginRequired: 'Пожалуйста, войдите, чтобы получить доступ к настройкам',
    },
  },

  // Portuguese
  pt: {
    common: {
      login: 'Entrar',
      logout: 'Sair',
      register: 'Registrar',
      pleaseLogin: 'Por favor faça login',
      send: 'Enviar',
    },
    home: {
      title: 'Bem-vindo!',
      subtitle: 'É um prazer tê-lo aqui!',
      greeting: 'Olá Anon!',
      greetingSubtitle: 'Sente-se, relaxe e construa algo legal!',
      welcomeMessage:
        'Copie e cole aqui seus resultados médicos ou receitas para que sejam explicados em palavras simples. Usamos o Claude Sonnet 4.7 (da Anthropic), mas não sabemos quem você é, então eles também não saberão. Você pode remover nomes, mas sinta-se à vontade para especificar seu gênero, idade e peso. Tenha em mente que esta análise é fornecida apenas para fins informativos e educacionais. Não substitui aconselhamento médico profissional. Apenas seu médico pode interpretar corretamente esses resultados no contexto de sua saúde geral, histórico médico e tratamentos atuais.',
      inputPlaceholder: 'Resultados médicos, receitas, etc.',
    },
    navigation: {
      settings: 'Configurações',
    },
    settings: {
      title: 'Configurações',
      loginRequired: 'Por favor faça login para acessar suas configurações',
    },
  },

  // Urdu
  ur: {
    common: {
      login: 'لاگ ان',
      logout: 'لاگ آؤٹ',
      register: 'رجسٹر کریں',
      pleaseLogin: 'براہ کرم لاگ ان کریں',
      send: 'بھیجیں',
    },
    home: {
      title: 'خوش آمدید!',
      subtitle: 'آپ کا یہاں ہونا خوشی کی بات ہے!',
      greeting: 'ہیلو دوست!',
      greetingSubtitle: 'آرام سے بیٹھیں اور کچھ شاندار بنائیں!',
      welcomeMessage:
        'اپنے طبی نتائج یا نسخے یہاں کاپی پیسٹ کریں تاکہ انہیں آسان الفاظ میں سمجھایا جا سکے۔ ہم Claude Sonnet 4.7 (Anthropic کی طرف سے) استعمال کرتے ہیں، لیکن ہمیں نہیں معلوم کہ آپ کون ہیں لہذا انہیں بھی معلوم نہیں ہوگا۔ آپ نام ہٹا سکتے ہیں، لیکن اپنی جنس، عمر اور وزن بتانے میں آزاد محسوس کریں۔ یاد رکھیں کہ یہ تجزیہ صرف معلوماتی اور تعلیمی مقاصد کے لیے فراہم کیا گیا ہے۔ یہ پیشہ ورانہ طبی مشورے کا متبادل نہیں ہے۔ صرف آپ کا ڈاکٹر ہی آپ کی مجموعی صحت، طبی تاریخ اور موجودہ علاج کے تناظر میں ان نتائج کی صحیح تشریح کر سکتا ہے۔',
      inputPlaceholder: 'طبی نتائج، نسخے وغیرہ',
    },
    navigation: {
      settings: 'ترتیبات',
    },
    settings: {
      title: 'ترتیبات',
      loginRequired: 'اپنی ترتیبات تک رسائی کے لیے براہ کرم لاگ ان کریں',
    },
  },
}

/**
 * Get translations for the current language
 * @param language Current language code
 * @returns Translation object for the specified language
 */
export function getTranslations(language: Language) {
  return translations[language]
}

/**
 * Hook to use translations in components
 * @param language Current language code
 * @returns Translation object for the specified language
 */
export function useTranslations(language: Language) {
  return translations[language]
}
