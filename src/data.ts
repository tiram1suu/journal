export type Color = { name: string; hex: string; note: string };
export type Year = { year: number; colors: Color[]; mood: string; story: string };
export const years: Year[] = [
{year:2006,colors:[{name:'Sand Dollar',hex:'#DECDBE',note:'Тёплый нейтральный оттенок'}],mood:'Тихая устойчивость',story:'Время ценить простоту, естественные материалы и спокойствие дома.'},
{year:2007,colors:[{name:'Chili Pepper',hex:'#9B1B30',note:'Глубокий пряный красный'}],mood:'Энергия и характер',story:'Насыщенный красный добавил моде уверенности, драматизма и чувственности.'},
{year:2008,colors:[{name:'Blue Iris',hex:'#5A5B9F',note:'Сине-фиолетовый баланс'}],mood:'Интуиция и глубина',story:'Сложный сине-фиолетовый оттенок соединил стабильность синего и мистику фиолетового.'},
{year:2009,colors:[{name:'Mimosa',hex:'#EFC050',note:'Солнечный золотистый жёлтый'}],mood:'Оптимизм',story:'Жёлтый стал символом надежды и света в период экономической неопределённости.'},
{year:2010,colors:[{name:'Turquoise',hex:'#45B5AA',note:'Освежающий сине-зелёный'}],mood:'Побег к природе',story:'Тропический оттенок напоминал о воде, путешествиях и эмоциональном обновлении.'},
{year:2011,colors:[{name:'Honeysuckle',hex:'#D94F70',note:'Живой розово-красный'}],mood:'Смелость',story:'Яркий розовый призывал встречать перемены с энергией и уверенностью.'},
{year:2012,colors:[{name:'Tangerine Tango',hex:'#DD4124',note:'Динамичный красно-оранжевый'}],mood:'Движение',story:'Сочный цитрусовый тон принёс в палитру тепло, импульс и спонтанность.'},
{year:2013,colors:[{name:'Emerald',hex:'#009B77',note:'Драгоценный зелёный'}],mood:'Рост и обновление',story:'Изумрудный ассоциировался с гармонией, благополучием и новой жизненной силой.'},
{year:2014,colors:[{name:'Radiant Orchid',hex:'#B565A7',note:'Цветочная орхидея'}],mood:'Творчество',story:'Необычный фиолетовый оттенок вдохновлял на оригинальность и эксперименты.'},
{year:2015,colors:[{name:'Marsala',hex:'#955251',note:'Приглушённый винный терракотовый'}],mood:'Земная элегантность',story:'Тёплый винный оттенок привнёс ощущение уюта, глубины и естественной роскоши.'},
{year:2016,colors:[{name:'Rose Quartz',hex:'#F7CAC9',note:'Мягкий розовый'},{name:'Serenity',hex:'#92A8D1',note:'Воздушный голубой'}],mood:'Баланс и принятие',story:'Впервые в этой подборке два цвета были представлены как единая история: нежность и спокойствие вне привычных гендерных границ.'},
{year:2017,colors:[{name:'Greenery',hex:'#88B04B',note:'Свежий жёлто-зелёный'}],mood:'Перезагрузка',story:'Жизнерадостная зелень символизировала начало нового цикла и возвращение к природе.'},
{year:2018,colors:[{name:'Ultra Violet',hex:'#5F4B8B',note:'Космический фиолетовый'}],mood:'Воображение',story:'Драматичный оттенок говорил об индивидуальности, эксперименте и взгляде за пределы привычного.'},
{year:2019,colors:[{name:'Living Coral',hex:'#FF6F61',note:'Живой коралловый'}],mood:'Связь и тепло',story:'Оптимистичный коралл напоминал о человеческом общении и хрупкости природных экосистем.'},
{year:2020,colors:[{name:'Classic Blue',hex:'#0F4C81',note:'Надёжный глубокий синий'}],mood:'Опора',story:'Вневременной синий стал образом стабильности, уверенности и спокойствия.'},
{year:2021,colors:[{name:'Ultimate Gray',hex:'#939597',note:'Устойчивый серый'},{name:'Illuminating',hex:'#F5DF4D',note:'Солнечный жёлтый'}],mood:'Сила и надежда',story:'Два независимых цвета объединились в послание стойкости и оптимизма.'},
{year:2022,colors:[{name:'Very Peri',hex:'#6667AB',note:'Сине-фиолетовый с красным подтоном'}],mood:'Новые возможности',story:'Созданный для момента оттенок отражал цифровой мир и смелость перемен.'},
{year:2023,colors:[{name:'Viva Magenta',hex:'#BB2649',note:'Живой карминовый'}],mood:'Жизненная сила',story:'Смелый малиново-красный оттенок выражал энергию, оптимизм и радость жизни.'},
{year:2024,colors:[{name:'Peach Fuzz',hex:'#FFBE98',note:'Нежный персиковый'}],mood:'Забота и близость',story:'Бархатистый персиковый оттенок подчеркнул важность мягкости, эмпатии и человеческого контакта.'},
{year:2025,colors:[{name:'Mocha Mousse',hex:'#A47764',note:'Тёплый кофейно-шоколадный'}],mood:'Простые удовольствия',story:'Обволакивающий коричневый оттенок приглашает замедлиться и насладиться маленькими радостями.'},
{year:2026,colors:[{name:'Cloud Dancer',hex:'#F0EEE9',note:'Воздушный естественный белый'}],mood:'Чистый лист',story:'Мягкий белый оттенок предлагает паузу, ясность и пространство для нового начала.'}
];
export const sources = [
{label:'Swatches.page — таблица цветов и кодов',url:'https://swatches.page/pantone-color-of-the-year'},
{label:'Pantone Colors — справочник оттенков',url:'https://pantonecolors.net/fr/pantone-color-of-the-year/'},
{label:'ColorFYI — цвета по десятилетиям',url:'https://colorfyi.com/blog/pantone-colors-by-decade/'},
{label:'Lifestyle Asia — Pantone 2026',url:'https://www.lifestyleasia.com/sg/living/design/pantone-color-of-the-year-2026/'},
{label:'Bonnie & Slide — история цветов года',url:'https://bonnieandslide.com/blog/vse-cveta-goda-pantone'}
];