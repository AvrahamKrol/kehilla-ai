import type { SiteLanguage } from '../cmps/AppHeader'

export const homePageCopy = {
  ru: {
    shortcutsLabel: 'Разделы сайта',
    shortcuts: [
      'Новости и события',
      'Памятные даты',
      'О нашей общине',
      'Связаться с нами',
    ],
    heroOverline: 'Тверия · Израиль',
    heroTitle: 'Община в Тверии',
    heroDescription: 'Место, где мы рядом, помним важное и делимся новостями.',
    aboutLink: 'О нашей общине',
    heroImageCaption: 'Берег Кинерета',
    updateOverline: 'Что нового',
    updateTitle: 'Новости и события',
    updateIntro: 'Важные сообщения и анонсы общины будут собраны здесь.',
    sampleUpdates: [
      {
        kind: 'Пример · новость',
        title: 'Здесь появится новость общины',
        description:
          'Текст будет добавлен после получения и подтверждения информации.',
        date: 'Дата будет указана после подтверждения',
      },
      {
        kind: 'Пример · событие',
        title: 'Здесь появится анонс встречи',
        description:
          'Описание, время и место будут опубликованы после согласования.',
        date: 'Дата будет указана после подтверждения',
      },
    ],
    memorialLabel: 'Для участников общины',
    memorialTitle: 'Памятные даты',
    memorialText:
      'Список будет организован по еврейским месяцам после утверждения календарного соглашения.',
    memorialLink: 'Перейти к списку',
    welcomeOverline: 'Добро пожаловать',
    welcomeTitle: 'Рады вам!',
    welcomeText:
      'Мы — небольшая община выходцев из Украины, недавно переехавшая в Тверию. Здесь постепенно появится полезная информация о жизни общины.',
    pendingName: 'Название и описание общины ожидают подтверждения',
    contactLink: 'Связаться',
    newsImageAlt:
      'Страница книги с текстом на иврите, примерное изображение новости',
    eventImageAlt:
      'Историческая фотография учителя с учениками, не фото общины',
    memorialImageAlt:
      'Свечи памяти и звезда Давида, иллюстрация памятного раздела',
  },
  he: {
    shortcutsLabel: 'ניווט באתר',
    shortcuts: [
      'חדשות ואירועים',
      'תאריכי זיכרון',
      'על הקהילה שלנו',
      'יצירת קשר',
    ],
    heroOverline: 'טבריה · ישראל',
    heroTitle: 'קהילה בטבריה',
    heroDescription: 'מקום שבו אנחנו קרובים, זוכרים את החשוב ומשתפים חדשות.',
    aboutLink: 'על הקהילה שלנו',
    heroImageCaption: 'חוף הכנרת',
    updateOverline: 'מה חדש',
    updateTitle: 'חדשות ואירועים',
    updateIntro: 'הודעות חשובות ועדכונים על אירועים קהילתיים יופיעו כאן.',
    sampleUpdates: [
      {
        kind: 'דוגמה · חדשות',
        title: 'כאן תופיע הודעה מהקהילה',
        description: 'הטקסט יתווסף לאחר קבלת המידע ואישורו.',
        date: 'התאריך יפורסם לאחר אישור',
      },
      {
        kind: 'דוגמה · אירוע',
        title: 'כאן יופיע עדכון על מפגש',
        description: 'הפרטים, השעה והמקום יפורסמו לאחר אישור.',
        date: 'התאריך יפורסם לאחר אישור',
      },
    ],
    memorialLabel: 'לחברי הקהילה',
    memorialTitle: 'תאריכי זיכרון',
    memorialText: 'הרשימה תחולק לפי חודשי הלוח העברי לאחר אישור שיטת הלוח.',
    memorialLink: 'לרשימה המלאה',
    welcomeOverline: 'ברוכים הבאים',
    welcomeTitle: 'שמחים שבאתם!',
    welcomeText:
      'אנחנו קהילה קטנה שמקורה באוקראינה ולאחרונה עברה לטבריה. כאן יופיע בהדרגה מידע שימושי על חיי הקהילה.',
    pendingName: 'השם והתיאור הרשמיים ממתינים לאישור',
    contactLink: 'יצירת קשר',
    newsImageAlt: 'עמוד ספר עם טקסט בעברית, תמונת דוגמה לחדשות',
    eventImageAlt: 'צילום היסטורי של מורה ותלמידים, לא צילום של הקהילה',
    memorialImageAlt: 'נרות זיכרון ומגן דוד, תמונה להמחשה',
  },
} satisfies Record<
  SiteLanguage,
  {
    shortcutsLabel: string
    shortcuts: string[]
    heroOverline: string
    heroTitle: string
    heroDescription: string
    aboutLink: string
    heroImageCaption: string
    updateOverline: string
    updateTitle: string
    updateIntro: string
    sampleUpdates: {
      kind: string
      title: string
      description: string
      date: string
    }[]
    memorialLabel: string
    memorialTitle: string
    memorialText: string
    memorialLink: string
    welcomeOverline: string
    welcomeTitle: string
    welcomeText: string
    pendingName: string
    contactLink: string
    newsImageAlt: string
    eventImageAlt: string
    memorialImageAlt: string
  }
>

export type HomePageCopy = (typeof homePageCopy)[SiteLanguage]
