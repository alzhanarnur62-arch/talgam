// ============================================================
// ПЕРЕВОДЫ (казахский, русский, английский)
// Модель всегда считает по казахским текстам, поэтому проценты
// и порядок рекомендаций не меняются при смене языка.
// ============================================================
const UI = {
  kk: {
    pageTitle: "Талғам: фильм, кітап және курс ұсынатын жүйе",
    tagline: "Қызығушылығыңызға сай фильм, кітап және оқу курсы",
    navLabel: "Бөлімдер", film: "Фильмдер", book: "Кітаптар", course: "Курстар",
    interestsTitle: "Сізге не қызық?",
    interestsHint: "Тақырыптарды таңдаңыз немесе каталогтағы туындыларға баға беріңіз",
    reset: "Бәрін тазалау", recTitle: "Сізге ұсынылады",
    search: "Атауы, авторы, тақырыбы", searchLabel: "Каталогтан іздеу",
    catalog: "Каталог", total: "Барлығы", found: "Табылғаны",
    catEmpty: "Ештеңе табылмады. Басқа сөзбен іздеп көріңіз",
    profile: (t, l, d) => `Тақырып: ${t}, ұнайды: ${l}, ұнамайды: ${d}`,
    recStart: "Әзірге ұсыныс жоқ. Жоғарыдан тақырып таңдаңыз немесе төмендегі каталогтан ұнайтынын белгілеңіз",
    recNone: "Бұл бөлімнен сәйкес ештеңе табылмады. Тағы бір тақырып таңдаңыз",
    like: "Ұнайды", dislike: "Ұнамайды", match: "сәйкес", more: "толығырақ", close: "Жабу",
    simSame: "Осы бөлімнен ұқсастары", simOther: "Басқа бөлімдерден", noSim: "Жақын туынды табылмады",
    whyTopic: list => `Таңдаған тақырыбыңыз: ${list}`,
    whyLiked: title => `Сізге ұнаған «${title}» туындысына ұқсас`,
    whyOther: "Бағаларыңызға жақын тақырыптар бар",
    howTitle: "Жүйе қалай ұсыныс береді?",
    how1: "<b>Токенизация.</b> Сипаттама мәтіні сөздерге бөлінеді, тыныс белгілері мен көмекші сөздер алынып тасталады.",
    how2: "<b>TF-IDF.</b> Каталогта сирек кездесетін сөздің салмағы жоғары болады.",
    how3: "<b>Туынды векторы.</b> 70% тақырыптар, 30% сипаттама сөздері.",
    how4: "<b>Пайдаланушы профилі</b> (Роккио әдісі): <code>профиль = тақырыптар + ұнағандар − 0,5 × ұнамағандар</code>",
    how5: "<b>Косинустық ұқсастық.</b> Профиль әр туындымен салыстырылады, ең жақындары жоғары шығады. Пайыз дәлдікті емес, ұқсастықты көрсетеді.",
    footer: "Оқу жобасы, «Жасанды интеллект технологиялары» пәні. Курстар тізімі көрсетуге арналған үлгі. Бағаларыңыз тек осы браузерде сақталады."
  },
  ru: {
    pageTitle: "Талғам: система подбора фильмов, книг и курсов",
    tagline: "Фильмы, книги и учебные курсы по вашим интересам",
    navLabel: "Разделы", film: "Фильмы", book: "Книги", course: "Курсы",
    interestsTitle: "Что вам интересно?",
    interestsHint: "Выберите темы или оцените то, что есть в каталоге",
    reset: "Очистить всё", recTitle: "Вам подойдёт",
    search: "Название, автор, тема", searchLabel: "Поиск по каталогу",
    catalog: "Каталог", total: "Всего", found: "Найдено",
    catEmpty: "Ничего не найдено. Попробуйте другое слово",
    profile: (t, l, d) => `Тем: ${t}, нравится: ${l}, не нравится: ${d}`,
    recStart: "Пока нет рекомендаций. Выберите тему выше или отметьте то, что нравится, в каталоге ниже",
    recNone: "В этом разделе нет подходящего. Выберите ещё одну тему",
    like: "Нравится", dislike: "Не нравится", match: "сходство", more: "подробнее", close: "Закрыть",
    simSame: "Похожее из этого раздела", simOther: "Из других разделов", noSim: "Похожего не нашлось",
    whyTopic: list => `Ваши темы: ${list}`,
    whyLiked: title => `Похоже на «${title}», что вам понравилось`,
    whyOther: "Темы близки к вашим оценкам",
    howTitle: "Как система подбирает рекомендации?",
    how1: "<b>Токенизация.</b> Описание делится на слова, знаки препинания и служебные слова убираются.",
    how2: "<b>TF-IDF.</b> Чем реже слово встречается в каталоге, тем больше его вес.",
    how3: "<b>Вектор объекта.</b> 70% темы, 30% слова описания.",
    how4: "<b>Профиль пользователя</b> (метод Роккио): <code>профиль = темы + понравившееся − 0,5 × не понравившееся</code>",
    how5: "<b>Косинусное сходство.</b> Профиль сравнивается с каждым объектом, самые близкие идут первыми. Процент показывает сходство, а не точность.",
    footer: "Учебный проект по предмету «Технологии искусственного интеллекта». Список курсов демонстрационный. Ваши оценки хранятся только в этом браузере."
  },
  en: {
    pageTitle: "Talgam: films, books and courses picked for you",
    tagline: "Films, books and courses that match your interests",
    navLabel: "Sections", film: "Films", book: "Books", course: "Courses",
    interestsTitle: "What are you into?",
    interestsHint: "Pick topics or rate items in the catalog",
    reset: "Clear all", recTitle: "Recommended for you",
    search: "Title, author, topic", searchLabel: "Search the catalog",
    catalog: "Catalog", total: "Total", found: "Found",
    catEmpty: "Nothing found. Try another word",
    profile: (t, l, d) => `Topics: ${t}, liked: ${l}, disliked: ${d}`,
    recStart: "No recommendations yet. Pick a topic above or like something in the catalog below",
    recNone: "Nothing in this section fits. Pick one more topic",
    like: "Like", dislike: "Dislike", match: "match", more: "details", close: "Close",
    simSame: "Similar in this section", simOther: "From other sections", noSim: "Nothing similar found",
    whyTopic: list => `Your topics: ${list}`,
    whyLiked: title => `Similar to “${title}”, which you liked`,
    whyOther: "Its topics are close to your ratings",
    howTitle: "How does it choose?",
    how1: "<b>Tokenization.</b> Each description is split into words; punctuation and stop words are removed.",
    how2: "<b>TF-IDF.</b> The rarer a word is in the catalog, the more it weighs.",
    how3: "<b>Item vector.</b> 70% topics, 30% description words.",
    how4: "<b>User profile</b> (Rocchio method): <code>profile = topics + liked − 0.5 × disliked</code>",
    how5: "<b>Cosine similarity.</b> The profile is compared with every item and the closest come first. The percentage shows similarity, not accuracy.",
    footer: "Student project for the Artificial Intelligence Technologies course. The courses are sample data. Your ratings are stored only in this browser."
  }
};

// Названия тем: [русский, английский]
const TOPIC_TR = {
  "фантастика": ["Научная фантастика", "Science fiction"], "ғарыш": ["Космос", "Space"],
  "фэнтези": ["Фэнтези", "Fantasy"], "шытырман": ["Приключения", "Adventure"],
  "драма": ["Драма", "Drama"], "детектив": ["Детектив", "Detective"],
  "триллер": ["Триллер", "Thriller"], "қылмыс": ["Криминал", "Crime"],
  "комедия": ["Комедия", "Comedy"], "отбасы": ["Семья", "Family"],
  "достық": ["Дружба", "Friendship"], "тарих": ["История", "History"],
  "ғылым": ["Наука", "Science"], "технология": ["Технологии", "Technology"],
  "бағдарламалау": ["Программирование", "Programming"], "дизайн": ["Дизайн", "Design"],
  "психология": ["Психология", "Psychology"], "бизнес": ["Бизнес", "Business"]
};

// Переводы карточек: [название, автор или год или длительность, описание], порядок как в данных
const TR = {
  ru: {
    film: [
      ["Интерстеллар", "2014", "Астронавты проходят через червоточину в поисках новой планеты, чтобы спасти человечество."],
      ["Марсианин", "2015", "Астронавт остаётся один на Марсе и выживает благодаря научным знаниям."],
      ["Матрица", "1999", "Хакер узнаёт, что его мир создан машинами, и борется за свободу человечества."],
      ["Начало", "2010", "Вор проникает в чужие сны и должен внедрить человеку постороннюю идею."],
      ["Семь", "1995", "Два детектива расследуют убийства, связанные с семью смертными грехами."],
      ["Остров проклятых", "2010", "Следователь ищет пациентку, пропавшую из клиники на острове, и перестаёт отличать реальность от иллюзии."],
      ["Крёстный отец", "1972", "Младший сын мафиозной семьи постепенно занимает место отца во главе преступного клана."],
      ["Тёмный рыцарь", "2008", "Бэтмен выходит против Джокера, погрузившего город в хаос."],
      ["Властелин колец: Братство кольца", "2001", "Хоббит и его друзья идут в опасный поход, чтобы уничтожить кольцо и спасти мир от тьмы."],
      ["История игрушек", "1995", "Игрушки, оживающие без людей, попадают в приключения и учатся настоящей дружбе."],
      ["1+1", "2011", "Между богатым аристократом в коляске и парнем из бедного района рождается крепкая дружба."],
      ["Социальная сеть", "2010", "Студент-программист создаёт социальную сеть и добивается успеха, но теряет друга."],
      ["Игра в имитацию", "2014", "Математик Алан Тьюринг во время войны строит машину для взлома вражеского шифра."],
      ["Меня зовут Кожа", "1963", "Школьные приключения и взросление озорного, но доброго аульного мальчишки Кожи."]
    ],
    book: [
      ["Путь Абая", "Мухтар Ауэзов", "Жизнь великого поэта Абая от детства до мудрости и быт казахской степи."],
      ["Кочевники", "Ильяс Есенберлин", "Создание Казахского ханства и борьба ханов и батыров за свободу народа."],
      ["Наша семья", "Бауыржан Момышулы", "Воспоминания батыра о детстве и воспитании, полученном от бабушки и семьи."],
      ["Кровь и пот", "Абдижамил Нурпеисов", "Тяжёлый быт аральских рыбаков и их судьбы в годы революции."],
      ["Дюна", "Фрэнк Герберт", "На пустынной планете юный наследник мстит за семью и становится вождём народа."],
      ["Солярис", "Станислав Лем", "Учёные на космической станции изучают планету с живым океаном, влияющим на сознание."],
      ["Гарри Поттер и философский камень", "Дж. К. Роулинг", "Мальчик-сирота узнаёт, что он волшебник, и находит друзей в школе магии."],
      ["Хоббит", "Дж. Р. Р. Толкин", "Хоббит вместе с гномами идёт в опасный поход за сокровищами, захваченными драконом."],
      ["Собака Баскервилей", "Артур Конан Дойл", "Шерлок Холмс расследует тайну болотного пса и угрозу знатной семье."],
      ["Убийство в Восточном экспрессе", "Агата Кристи", "Пуаро расследует убийство в поезде, застрявшем в снегу."],
      ["Преступление и наказание", "Фёдор Достоевский", "Бедный студент совершает преступление и мучается совестью."],
      ["Sapiens", "Юваль Ной Харари", "История человечества от первых охотников до эпохи технологий."],
      ["Краткая история времени", "Стивен Хокинг", "Вселенная, чёрные дыры и природа времени простым языком."],
      ["Думай медленно... решай быстро", "Даниэль Канеман", "Как человек принимает решения и почему часто ошибается."],
      ["Богатый папа, бедный папа", "Роберт Кийосаки", "Управление деньгами, активы и пассивы, финансовая грамотность."]
    ],
    course: [
      ["Основы программирования на Python", "8 недель, начальный", "Переменные, циклы, функции и небольшие программы."],
      ["Введение в машинное обучение", "10 недель, средний", "Модели, обучающиеся на данных: классификация, регрессия и рекомендательные системы."],
      ["Веб-разработка: HTML, CSS, JavaScript", "12 недель, начальный", "Сайт, работающий в браузере: структура страницы и интерактив."],
      ["Анализ данных", "8 недель, средний", "Очистка таблиц, графики и выводы для принятия решений."],
      ["UX/UI дизайн", "6 недель, начальный", "Проектирование удобного интерфейса, прототипы и тестирование."],
      ["Введение в астрономию", "6 недель, начальный", "Планеты, звёзды, чёрные дыры и устройство Вселенной."],
      ["История Казахстана", "10 недель, начальный", "Эпоха кочевников, Казахское ханство и годы независимости."],
      ["Основы психологии", "8 недель, начальный", "Сознание, память, эмоции и то, как человек принимает решения."],
      ["Запуск стартапа", "5 недель, начальный", "Проверка идеи, поиск клиентов и первый доход."],
      ["Управление личными финансами", "4 недели, начальный", "Семейный бюджет, накопления, кредиты и финансовая грамотность."],
      ["Кибербезопасность", "8 недель, средний", "Хакерские атаки, шифрование и защита данных от преступников."],
      ["Мастерство сценария", "6 недель, начальный", "Персонажи, сюжетная линия и диалоги для фильма."]
    ]
  },
  en: {
    film: [
      ["Interstellar", "2014", "Astronauts travel through a wormhole to find a new planet and save humanity."],
      ["The Martian", "2015", "An astronaut stranded alone on Mars survives thanks to science."],
      ["The Matrix", "1999", "A hacker learns his world was built by machines and fights for human freedom."],
      ["Inception", "2010", "A thief enters people's dreams and has to plant an idea in someone's mind."],
      ["Se7en", "1995", "Two detectives investigate murders tied to the seven deadly sins."],
      ["Shutter Island", "2010", "A marshal searching for a missing patient at an island asylum loses track of what is real."],
      ["The Godfather", "1972", "The youngest son of a mafia family gradually takes his father's place at its head."],
      ["The Dark Knight", "2008", "Batman faces the Joker, who has thrown the city into chaos."],
      ["The Lord of the Rings: The Fellowship of the Ring", "2001", "A hobbit and his friends set out to destroy a ring and save the world from darkness."],
      ["Toy Story", "1995", "Toys that come alive when people are away learn what real friendship is."],
      ["The Intouchables", "2011", "A wealthy man in a wheelchair and a young man from a poor suburb become close friends."],
      ["The Social Network", "2010", "A student programmer builds a social network, succeeds and loses a friend."],
      ["The Imitation Game", "2014", "Mathematician Alan Turing builds a machine to break enemy codes during the war."],
      ["My Name Is Kozha", "1963", "The school adventures of Kozha, a mischievous but kind village boy."]
    ],
    book: [
      ["The Path of Abai", "Mukhtar Auezov", "The life of the great poet Abai and the world of the Kazakh steppe."],
      ["The Nomads", "Ilyas Yesenberlin", "The founding of the Kazakh Khanate and the fight for freedom."],
      ["Our Family", "Bauyrzhan Momyshuly", "A war hero remembers his childhood and the upbringing his grandmother gave him."],
      ["Blood and Sweat", "Abdizhamil Nurpeisov", "The hard lives of Aral Sea fishermen during the revolution."],
      ["Dune", "Frank Herbert", "On a desert planet a young heir avenges his family and leads a people."],
      ["Solaris", "Stanisław Lem", "Scientists study a planet whose living ocean reaches into their minds."],
      ["Harry Potter and the Philosopher's Stone", "J. K. Rowling", "An orphan learns he is a wizard and finds friends at a school of magic."],
      ["The Hobbit", "J. R. R. Tolkien", "A hobbit joins dwarves to win back a treasure held by a dragon."],
      ["The Hound of the Baskervilles", "Arthur Conan Doyle", "Sherlock Holmes investigates a ghostly hound on the moor."],
      ["Murder on the Orient Express", "Agatha Christie", "Poirot investigates a murder on a train stuck in the snow."],
      ["Crime and Punishment", "Fyodor Dostoevsky", "A poor student commits a crime and is torn apart by his conscience."],
      ["Sapiens", "Yuval Noah Harari", "The history of humankind from early hunters to the age of technology."],
      ["A Brief History of Time", "Stephen Hawking", "The universe, black holes and the nature of time in plain language."],
      ["Thinking, Fast and Slow", "Daniel Kahneman", "How people make decisions and why they often get them wrong."],
      ["Rich Dad Poor Dad", "Robert Kiyosaki", "Managing money, assets and liabilities, and financial literacy."]
    ],
    course: [
      ["Python programming basics", "8 weeks, beginner", "Variables, loops, functions and small programs."],
      ["Introduction to machine learning", "10 weeks, intermediate", "Models that learn from data: classification, regression and recommenders."],
      ["Web development: HTML, CSS, JavaScript", "12 weeks, beginner", "Build a website that runs in the browser."],
      ["Data analysis", "8 weeks, intermediate", "Clean tables, draw charts and turn them into decisions."],
      ["UX/UI design", "6 weeks, beginner", "Design usable interfaces, prototype and test them."],
      ["Introduction to astronomy", "6 weeks, beginner", "Planets, stars, black holes and the structure of the universe."],
      ["History of Kazakhstan", "10 weeks, beginner", "The nomadic era, the Kazakh Khanate and the years of independence."],
      ["Psychology basics", "8 weeks, beginner", "Mind, memory, emotion and how people decide."],
      ["Launching a startup", "5 weeks, beginner", "Test an idea, find customers and earn the first income."],
      ["Personal finance", "4 weeks, beginner", "Household budget, savings, loans and financial literacy."],
      ["Cybersecurity", "8 weeks, intermediate", "Hacker attacks, encryption and protecting data from criminals."],
      ["Screenwriting", "6 weeks, beginner", "Characters, plot and dialogue for film."]
    ]
  }
};
