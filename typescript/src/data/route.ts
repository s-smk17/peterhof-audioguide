/**
 * Куда смотреть из окна у этой остановки — для поездки к метро «Проспект
 * Ветеранов». На обратном пути лево и право меняются местами.
 * null — смотреть особенно не на что (или сторону не удалось определить).
 */
export type LookSide = 'left' | 'right' | 'ahead' | null;

export type RoutePoint = {
  id: string;
  order: number;

  name: string;
  nameEn: string;

  description: string;
  descriptionEn: string;

  image: any;
  /** Автор и лицензия фото (Wikimedia Commons) */
  photoCredit: {
    author: string;
    license: string;
    url: string;
  };

  // Координаты остановки (OpenStreetMap)
  latitude: number | null;
  longitude: number | null;

  /** Куда смотреть из окна (см. LookSide) */
  lookSide: LookSide;

  // Аудиозаписи рассказов об остановке
  audioRu: any | null;
  /** Короткое объявление в сторону метро для рассказов, записанных к Ломоносову. */
  audioRuTowardVeteranov?: number;
  audioEn: any | null;
};

export const routePoints: RoutePoint[] = [
  {
    id: "01-lomonosov-vokzal",
    order: 1,
    name: "Ломоносов — Вокзал",
    nameEn: "Lomonosov — Railway Station",
    description:
      "Железнодорожный вокзал Ломоносова на Привокзальной площади.",
    descriptionEn:
      "Lomonosov railway station on Station Square.",
    image: require("../../assets/images/stops/01.jpg"),
    photoCredit: {
      author: "Sergey A. Demidov",
      license: "CC BY 4.0",
      url: "https://commons.wikimedia.org/wiki/File:20250529_ES104_in_Oranienbaum_01.jpg",
    },
    latitude: 59.9174888,
    longitude: 29.7699554,
    lookSide: "left",
    audioRu: require("../../assets/audio/point-01.mp3"),
    audioEn: null,
  },

  {
    id: "02-eleninskaya",
    order: 2,
    name: "Еленинская улица",
    nameEn: "Eleninskaya Street",
    description:
      "Еленинская улица в исторической части Ломоносова. Её назвали в честь великой княгини Елены Павловны, которая владела Ораниенбаумом. В советское время улица носила другое имя, а в тысяча девятьсот девяносто восьмом году ей вернули историческое название.",
    descriptionEn:
      "Eleninskaya Street, in historic Lomonosov, was named after Grand Duchess Elena Pavlovna, who owned Oranienbaum. It had a different name during the Soviet era and regained its historic name in 1998.",
    image: require("../../assets/images/stops/02.jpg"),
    photoCredit: {
      author: "Anastasiya Lvova",
      license: "CC BY-SA 4.0",
      url: "https://commons.wikimedia.org/wiki/File:%D0%9C%D0%B0%D0%BD%D0%B5%D0%B6%D0%BD%D0%B0%D1%8F_8%D0%B0,_%D0%9B%D0%BE%D0%BC%D0%BE%D0%BD%D0%BE%D1%81%D0%BE%D0%B2_02.jpg",
    },
    latitude: 59.9141728,
    longitude: 29.768976,
    lookSide: "left",
    audioRu: require("../../assets/audio/point-02.mp3"),
    audioEn: null,
  },

  {
    id: "03-vladimirskaya",
    order: 3,
    name: "Владимирская улица",
    nameEn: "Vladimirskaya Street",
    description:
      "Остановка на Владимирской улице.",
    descriptionEn:
      "A stop on Vladimirskaya Street.",
    image: require("../../assets/images/stops/03.jpg"),
    photoCredit: {
      author: "MBH",
      license: "CC BY-SA 4.0",
      url: "https://commons.wikimedia.org/wiki/File:Lomonosov_town_04.jpg",
    },
    latitude: 59.9106014,
    longitude: 29.7699403,
    lookSide: null,
    audioRu: require("../../assets/audio/point-03.mp3"),
    audioEn: null,
  },

  {
    id: "04-pobedy",
    order: 4,
    name: "Улица Победы",
    nameEn: "Pobedy Street",
    description:
      "Улица Победы в Ломоносове входит в число городских названий, связанных с памятью о Великой Отечественной войне. Здесь важно помнить об Ораниенбаумском плацдарме. Он оставался под контролем советских войск в годы блокады, а в январе тысяча девятьсот сорок четвёртого года отсюда началось наступление, которое помогло снять блокаду Ленинграда.",
    descriptionEn:
      "Pobedy Street is one of Lomonosov’s names commemorating the Second World War. The Oranienbaum Bridgehead held out during the siege, and in January 1944 Soviet troops launched an offensive from here that helped lift the Siege of Leningrad.",
    image: require("../../assets/images/stops/04.jpg"),
    photoCredit: {
      author: "MBH",
      license: "CC BY-SA 4.0",
      url: "https://commons.wikimedia.org/wiki/File:Lomonosov_town_05.jpg",
    },
    latitude: 59.9101993,
    longitude: 29.7736318,
    lookSide: null,
    audioRu: require("../../assets/audio/point-04.mp3"),
    audioEn: null,
  },

  {
    id: "05-krasnoarmeyskaya",
    order: 5,
    name: "Красноармейская улица",
    nameEn: "Krasnoarmeyskaya Street",
    description:
      "Остановка на Красноармейской улице.",
    descriptionEn:
      "A stop on Krasnoarmeyskaya Street.",
    image: require("../../assets/images/stops/05.jpg"),
    photoCredit: {
      author: "Alexey Ivanov",
      license: "CC BY-SA 2.0",
      url: "https://commons.wikimedia.org/wiki/File:%D0%93%D0%B8%D0%BC%D0%BD%D0%B0%D0%B7%D0%B8%D1%8F_%E2%84%96_426_%D0%B2_%D0%9B%D0%BE%D0%BC%D0%BE%D0%BD%D0%BE%D1%81%D0%BE%D0%B2%D0%B5_2015-03-13.jpg",
    },
    latitude: 59.9078377,
    longitude: 29.7738684,
    lookSide: null,
    audioRu: require("../../assets/audio/point-05.mp3"),
    audioRuTowardVeteranov: require("../../assets/audio/point-05-toward-veteranov.mp3"),
    audioEn: null,
  },

  {
    id: "06-shveycarskaya",
    order: 6,
    name: "Швейцарская улица",
    nameEn: "Shveytsarskaya Street",
    description:
      "Остановка на улице Победы в районе Швейцарской улицы.",
    descriptionEn:
      "A stop on Pobedy Street near Shveytsarskaya Street.",
    image: require("../../assets/images/stops/06.jpg"),
    photoCredit: {
      author: "Anastasiya Lvova",
      license: "CC BY-SA 4.0",
      url: "https://commons.wikimedia.org/wiki/File:%D0%A3%D0%BB%D0%B8%D1%86%D0%B0_%D0%A1%D0%B2%D1%8F%D0%B7%D0%B8,_%D0%9B%D0%BE%D0%BC%D0%BE%D0%BD%D0%BE%D1%81%D0%BE%D0%B2_02.jpg",
    },
    latitude: 59.9055105,
    longitude: 29.7719634,
    lookSide: null,
    audioRu: require("../../assets/audio/point-06.mp3"),
    audioRuTowardVeteranov: require("../../assets/audio/point-06-toward-veteranov.mp3"),
    audioEn: null,
  },

  {
    id: "07-fedyuninskogo-pobedy",
    order: 7,
    name: "Федюнинского — улица Победы",
    nameEn: "Fedyuninskogo — Pobedy Street",
    description:
      "Остановка на пересечении улицы Федюнинского и улицы Победы.",
    descriptionEn:
      "A stop at the intersection of Fedyuninskogo and Pobedy Streets.",
    image: require("../../assets/images/stops/07.jpg"),
    photoCredit: {
      author: "Anastasiya Lvova",
      license: "CC BY-SA 4.0",
      url: "https://commons.wikimedia.org/wiki/File:%D0%A3%D0%BB%D0%B8%D1%86%D0%B0_%D0%A1%D0%B2%D1%8F%D0%B7%D0%B8,_%D0%9B%D0%BE%D0%BC%D0%BE%D0%BD%D0%BE%D1%81%D0%BE%D0%B2_03.jpg",
    },
    latitude: 59.9024319,
    longitude: 29.7701314,
    lookSide: "right",
    audioRu: require("../../assets/audio/point-07.mp3"),
    audioRuTowardVeteranov: require("../../assets/audio/point-07-toward-veteranov.mp3"),
    audioEn: null,
  },

  {
    id: "08-fedyuninskogo-16",
    order: 8,
    name: "Улица Федюнинского, 16",
    nameEn: "Fedyuninskogo Street, 16",
    description:
      "Улица Федюнинского, дом шестнадцать. У этой остановки в названии есть номер дома, чтобы отличать её от других остановок на той же улице. Улица носит имя генерала Ивана Федюнинского. В январе тысяча девятьсот сорок четвёртого года его Вторая ударная армия начала наступление с Ораниенбаумского плацдарма.",
    descriptionEn:
      "Fedyuninskogo Street, number 16. The house number distinguishes this stop from others on the same street. The street honours General Ivan Fedyuninsky, whose Second Shock Army advanced from the Oranienbaum Bridgehead in January 1944.",
    image: require("../../assets/images/stops/08.jpg"),
    photoCredit: {
      author: "Anastasiya Lvova",
      license: "CC BY-SA 4.0",
      url: "https://commons.wikimedia.org/wiki/File:%D0%A3%D0%BB%D0%B8%D1%86%D0%B0_%D0%9F%D0%BE%D0%B1%D0%B5%D0%B4%D1%8B,_24,_%D0%9B%D0%BE%D0%BC%D0%BE%D0%BD%D0%BE%D1%81%D0%BE%D0%B2.jpg",
    },
    latitude: 59.9005528,
    longitude: 29.7746038,
    lookSide: null,
    audioRu: require("../../assets/audio/point-08.mp3"),
    audioEn: null,
  },

  {
    id: "09-oranienbaumsky",
    order: 9,
    name: "Ораниенбаумский проспект",
    nameEn: "Oranienbaum Avenue",
    description:
      "Остановка на Ораниенбаумском проспекте.",
    descriptionEn:
      "A stop on Oranienbaum Avenue.",
    image: require("../../assets/images/stops/09.jpg"),
    photoCredit: {
      author: "Alexey Ivanov",
      license: "CC BY-SA 2.0",
      url: "https://commons.wikimedia.org/wiki/File:%D0%A8%D0%BA%D0%BE%D0%BB%D0%B0_%E2%84%96_430_%D0%B2_%D0%9B%D0%BE%D0%BC%D0%BE%D0%BD%D0%BE%D1%81%D0%BE%D0%B2%D0%B5_2015-03-21.jpg",
    },
    latitude: 59.8995622,
    longitude: 29.7786999,
    lookSide: null,
    audioRu: require("../../assets/audio/point-09.mp3"),
    audioRuTowardVeteranov: require("../../assets/audio/point-09-toward-veteranov.mp3"),
    audioEn: null,
  },

  {
    id: "10-fedyuninskogo",
    order: 10,
    name: "Улица Федюнинского",
    nameEn: "Fedyuninskogo Street",
    description:
      "Остановка на улице Федюнинского.",
    descriptionEn:
      "A stop on Fedyuninskogo Street.",
    image: require("../../assets/images/stops/10.jpg"),
    photoCredit: {
      author: "Anastasiya Lvova",
      license: "CC BY-SA 4.0",
      url: "https://commons.wikimedia.org/wiki/File:%D0%9A%D1%80%D0%B0%D1%81%D0%BD%D0%B0%D1%8F_%D1%83%D0%BB%D0%B8%D1%86%D0%B0,_%D0%9B%D0%BE%D0%BC%D0%BE%D0%BD%D0%BE%D1%81%D0%BE%D0%B2,_%D0%B2%D0%B8%D0%B4_%D1%81_%D1%80%D0%B5%D0%BC%D0%BE%D0%BD%D1%82%D0%BE%D0%BC.jpg",
    },
    latitude: 59.8946252,
    longitude: 29.7963898,
    lookSide: null,
    audioRu: require("../../assets/audio/point-10.mp3"),
    audioEn: null,
  },

  {
    id: "11-svyazi",
    order: 11,
    name: "Улица Связи",
    nameEn: "Svyazi Street",
    description:
      "Остановка на улице Связи.",
    descriptionEn:
      "A stop on Svyazi Street.",
    image: require("../../assets/images/stops/11.jpg"),
    photoCredit: {
      author: "Anastasiya Lvova",
      license: "CC BY-SA 4.0",
      url: "https://commons.wikimedia.org/wiki/File:%D0%9F%D0%B0%D0%B2%D0%BB%D0%BE%D0%B2%D1%81%D0%BA%D0%B8%D0%B9_%D0%BF%D1%80%D0%BE%D1%81%D0%BF%D0%B5%D0%BA%D1%82_(%D0%9B%D0%BE%D0%BC%D0%BE%D0%BD%D0%BE%D1%81%D0%BE%D0%B2)_01.jpg",
    },
    latitude: 59.897666,
    longitude: 29.8070411,
    lookSide: null,
    audioRu: require("../../assets/audio/point-11.mp3"),
    audioEn: null,
  },

  {
    id: "12-novogorskaya",
    order: 12,
    name: "Новогорская улица",
    nameEn: "Novogorskaya Street",
    description:
      "Новогорская улица находится в Мартышкине, историческом районе Ломоносова.",
    descriptionEn:
      "Novogorskaya Street is in Martyshkino, a historic part of Lomonosov.",
    image: require("../../assets/images/stops/12.jpg"),
    photoCredit: {
      author: "Anastasiya Lvova",
      license: "CC BY-SA 4.0",
      url: "https://commons.wikimedia.org/wiki/File:ORANEL_bridge_pedestrial_part.jpg",
    },
    latitude: 59.8997982,
    longitude: 29.81431,
    lookSide: null,
    audioRu: require("../../assets/audio/point-12.mp3"),
    audioRuTowardVeteranov: require("../../assets/audio/point-12-toward-veteranov.mp3"),
    audioEn: null,
  },

  {
    id: "13-zhory-antonenko",
    order: 13,
    name: "Улица Жоры Антоненко",
    nameEn: "Zhory Antonenko Street",
    description:
      "Улица Жоры Антоненко находится в Мартышкине, историческом районе Ломоносова. Её назвали в память о юном разведчике Жоре Антоненко. Между домами восемь и двенадцать сохранилось место бывшей усадьбы Дондуковых-Корсаковых. Усадебные названия здесь соседствуют с памятью о военных годах.",
    descriptionEn:
      "Zhory Antonenko Street is in Martyshkino, a historic part of Lomonosov. It commemorates the young scout Zhora Antonenko. The grounds of the former Dondukov-Korsakov estate lie between numbers 8 and 12.",
    image: require("../../assets/images/stops/13.jpg"),
    photoCredit: {
      author: "Anastasiya Lvova",
      license: "CC BY-SA 4.0",
      url: "https://commons.wikimedia.org/wiki/File:%D0%A4%D0%B8%D0%BD%D1%81%D0%BA%D0%B0%D1%8F_%D0%BA%D0%B8%D1%80%D1%85%D0%B0_%D1%81%D0%B2._%D0%98%D0%BE%D0%B0%D0%BD%D0%BD%D0%B0_03.jpg",
    },
    latitude: 59.9020926,
    longitude: 29.8177905,
    lookSide: null,
    audioRu: require("../../assets/audio/point-13.mp3"),
    audioEn: null,
  },

  {
    id: "14-mordvinovka",
    order: 14,
    name: "Мордвиновка",
    nameEn: "Mordvinovka",
    description:
      "Остановка в районе Мордвиновки.",
    descriptionEn:
      "A stop in the Mordvinovka area.",
    image: require("../../assets/images/stops/14.jpg"),
    photoCredit: {
      author: "Книжная пыль",
      license: "CC BY-SA 4.0",
      url: "https://commons.wikimedia.org/wiki/File:%D0%A1%D0%B5%D1%80%D0%B3%D0%B5%D0%B5%D0%B2%D0%BA%D0%B0_%D0%9C%D0%BE%D1%81%D1%82-%D0%BF%D0%BB%D0%BE%D1%82%D0%B8%D0%BD%D0%B0_%D0%98%D1%8E%D0%BB%D1%8C_2025-_03.jpg",
    },
    latitude: 59.8988884,
    longitude: 29.8290334,
    lookSide: null,
    audioRu: require("../../assets/audio/point-14.mp3"),
    audioRuTowardVeteranov: require("../../assets/audio/point-14-toward-veteranov.mp3"),
    audioEn: null,
  },

  {
    id: "15-fabrichnaya",
    order: 15,
    name: "Фабричная улица",
    nameEn: "Fabrichnaya Street",
    description:
      "Рядом с остановкой находятся Петродворцовый часовой завод и Приморский мемориал.",
    descriptionEn:
      "The Petrodvorets Watch Factory and the Primorsky Memorial are near this stop.",
    image: require("../../assets/images/stops/15.jpg"),
    photoCredit: {
      author: "MaryannaNesina",
      license: "CC BY-SA 4.0",
      url: "https://commons.wikimedia.org/wiki/File:%D0%91%D0%BB%D0%B0%D0%BD-%D0%9C%D0%B5%D0%BD%D0%B8%D0%BB%D1%8C%D1%81%D0%BA%D0%B0%D1%8F_%D1%83%D0%BB%D0%B8%D1%86%D0%B0_%D0%B8_%D0%9F%D0%B5%D1%82%D1%80%D0%BE%D0%B4%D0%B2%D0%BE%D1%80%D1%86%D0%BE%D0%B2%D1%8B%D0%B9_%D1%87%D0%B0%D1%81%D0%BE%D0%B2%D0%BE%D0%B9_%D0%B7%D0%B0%D0%B2%D0%BE%D0%B4.jpg",
    },
    latitude: 59.8827654,
    longitude: 29.8900683,
    lookSide: null,
    audioRu: require("../../assets/audio/point-15.mp3"),
    audioRuTowardVeteranov: require("../../assets/audio/point-15-toward-veteranov.mp3"),
    audioEn: null,
  },

  {
    id: "16-razvodnaya",
    order: 16,
    name: "Разводная улица",
    nameEn: "Razvodnaya Street",
    description:
      "У Верхнего сада. Запись по пути к Ломоносову рассказывает о часовом заводе перед Фабричной улицей.",
    descriptionEn:
      "Near Peterhof’s Upper Garden. The Lomonosov-bound recording introduces the watch factory before Fabrichnaya Street.",
    image: require("../../assets/images/stops/16.jpg"),
    photoCredit: {
      author: "Anastasiya Lvova",
      license: "CC BY-SA 4.0",
      url: "https://commons.wikimedia.org/wiki/File:%D0%A1%D0%B0%D0%BC%D1%81%D0%BE%D0%BD%D0%B8%D0%B5%D0%B2%D1%81%D0%BA%D0%B0%D1%8F_%D1%83%D0%BB%D0%B8%D1%86%D0%B0_%D0%9F%D0%B5%D1%82%D0%B5%D1%80%D0%B3%D0%BE%D1%84_01.jpg",
    },
    latitude: 59.8807609,
    longitude: 29.9038791,
    lookSide: null,
    audioRu: require("../../assets/audio/point-16.mp3"),
    audioRuTowardVeteranov: require("../../assets/audio/point-16-toward-veteranov.mp3"),
    audioEn: null,
  },

  {
    id: "17-nikolaevskaya",
    order: 17,
    name: "Николаевская больница",
    nameEn: "Nikolaevskaya Hospital",
    description:
      "Остановка у Николаевской больницы на Константиновской улице.",
    descriptionEn:
      "A stop near Nikolaevskaya Hospital on Konstantinovskaya Street.",
    image: require("../../assets/images/stops/17.jpg"),
    photoCredit: {
      author: "Никонико962",
      license: "CC BY-SA 4.0",
      url: "https://commons.wikimedia.org/wiki/File:%D0%96%D0%B8%D0%BB%D0%BE%D0%B9_%D0%B4%D0%BE%D0%BC_%D0%A1%D0%B0%D0%BD%D0%BA%D1%82-%D0%9F%D0%B5%D1%82%D0%B5%D1%80%D0%B1%D1%83%D1%80%D0%B3%D1%81%D0%BA%D0%B8%D0%B9_%D0%BF%D1%80%D0%BE%D1%81%D0%BF%D0%B5%D0%BA%D1%82_25_%D0%9F%D0%B5%D1%82%D0%B5%D1%80%D0%B3%D0%BE%D1%84_2026_02.jpg",
    },
    latitude: 59.878824,
    longitude: 29.9171965,
    lookSide: null,
    audioRu: require("../../assets/audio/point-17.mp3"),
    audioRuTowardVeteranov: require("../../assets/audio/point-17-toward-veteranov.mp3"),
    audioEn: null,
  },

  {
    id: "18-avrova",
    order: 18,
    name: "Улица Аврова",
    nameEn: "Avrova Street",
    description:
      "Улица Аврова в Новом Петергофе. Рядом находятся Императорские конюшни, построенные по проекту Николая Бенуа. Из-за зубчатых башен и готических окон они напоминают замок. От этой остановки можно дойти и до парка Александрия, бывшей летней резиденции семьи Романовых.",
    descriptionEn:
      "Avrova Street is in New Peterhof. Nearby are the Imperial Stables, designed by Nikolai Benois. Their crenellated towers and Gothic windows make them look like a castle. Alexandria Park, once a summer residence of the Romanov family, is also within walking distance.",
    image: require("../../assets/images/stops/18.jpg"),
    photoCredit: {
      author: "Никонико962",
      license: "CC BY-SA 4.0",
      url: "https://commons.wikimedia.org/wiki/File:%D0%94%D0%BE%D0%BC_%D0%BA%D0%BE%D0%BC%D0%B0%D0%BD%D0%B4%D0%B8%D1%80%D0%B0_%D0%A3%D0%BB%D0%B0%D0%BD%D1%81%D0%BA%D0%BE%D0%B3%D0%BE_%D0%BF%D0%BE%D0%BB%D0%BA%D0%B0_%D1%83%D0%BB%D0%B8%D1%86%D0%B0_%D0%90%D0%B2%D1%80%D0%BE%D0%B2%D0%B0_7_%D0%9F%D0%B5%D1%82%D0%B5%D1%80%D0%B3%D0%BE%D1%84_2026_01.jpg",
    },
    latitude: 59.8778959,
    longitude: 29.9237411,
    lookSide: null,
    audioRu: require("../../assets/audio/point-18.mp3"),
    audioEn: null,
  },

  {
    id: "19-krylova",
    order: 19,
    name: "Улица Крылова",
    nameEn: "Krylova Street",
    description:
      "Рассказ об усадьбе Михайловка и других местах вдоль Петергофской дороги.",
    descriptionEn:
      "A story about the Mikhailovka estate and other places along the Peterhof Road.",
    image: require("../../assets/images/stops/19.jpg"),
    photoCredit: {
      author: "Юлианна",
      license: "CC BY-SA 3.0",
      url: "https://commons.wikimedia.org/wiki/File:%D0%9C%D1%83%D0%B7%D0%B5%D0%B9_%22%D0%9A%D0%BE%D1%82%D1%82%D0%B5%D0%B4%D0%B6%22.JPG",
    },
    latitude: 59.8572924,
    longitude: 30.0082318,
    lookSide: null,
    audioRu: require("../../assets/audio/point-19.mp3"),
    audioRuTowardVeteranov: require("../../assets/audio/point-19-toward-veteranov.mp3"),
    audioEn: null,
  },

  {
    id: "20-kropotkinskaya",
    order: 20,
    name: "Кропоткинская улица",
    nameEn: "Kropotkinskaya Street",
    description:
      "Кропоткинская улица находится в Стрельне. Когда-то она называлась Верингской, а в двадцатом веке получила имя Петра Кропоткина, географа и исследователя. Посёлок Стрельна расположен на южном берегу Финского залива. Среди его исторических усадеб — Константиновский дворец.",
    descriptionEn:
      "Kropotkinskaya Street is in Strelna, on the southern shore of the Gulf of Finland. Once called Veringskaya, the street was renamed after the geographer and explorer Peter Kropotkin in the twentieth century. One of Strelna’s best-known landmarks is Konstantinovsky Palace.",
    image: require("../../assets/images/stops/20.jpg"),
    photoCredit: {
      author: "Дмитрий Cкляренко",
      license: "CC BY 3.0",
      url: "https://commons.wikimedia.org/wiki/File:Strelna,_Saint_Petersburg,_Russia,_198515_-_panoramio_(12).jpg",
    },
    latitude: 59.8544647,
    longitude: 30.0220265,
    lookSide: null,
    audioRu: require("../../assets/audio/point-20.mp3"),
    audioEn: null,
  },

  {
    id: "21-frontovaya",
    order: 21,
    name: "Фронтовая улица",
    nameEn: "Frontovaya Street",
    description:
      "Остановка на Фронтовой улице.",
    descriptionEn:
      "A stop on Frontovaya Street.",
    image: require("../../assets/images/stops/21.jpg"),
    photoCredit: {
      author: "Lion10~commonswiki",
      license: "CC BY-SA 4.0",
      url: "https://commons.wikimedia.org/wiki/File:%D0%94%D0%BE%D0%BC_%D0%BF%D1%80%D0%B8%D0%B2%D1%80%D0%B0%D1%82%D0%BD%D0%B8%D0%BA%D0%B0_%D0%B2_%D0%A1%D1%82%D1%80%D0%B5%D0%BB%D1%8C%D0%BD%D0%B5.jpg",
    },
    latitude: 59.8525966,
    longitude: 30.0378304,
    lookSide: "left",
    audioRu: require("../../assets/audio/point-21.mp3"),
    audioRuTowardVeteranov: require("../../assets/audio/point-21-toward-veteranov.mp3"),
    audioEn: null,
  },

  {
    id: "22-budennogo",
    order: 22,
    name: "Проспект Будённого",
    nameEn: "Budyonny Avenue",
    description:
      "Остановка на проспекте Будённого.",
    descriptionEn:
      "A stop on Budyonny Avenue.",
    image: require("../../assets/images/stops/22.jpg"),
    photoCredit: {
      author: "MBH",
      license: "CC BY-SA 4.0",
      url: "https://commons.wikimedia.org/wiki/File:Holy_Trinity_St._Sergius_Primorskaya_Pustyn_01.jpg",
    },
    latitude: 59.8529746,
    longitude: 30.0914135,
    lookSide: null,
    audioRu: require("../../assets/audio/point-22.mp3"),
    audioRuTowardVeteranov: require("../../assets/audio/point-22-toward-veteranov.mp3"),
    audioEn: null,
  },

  {
    id: "23-rogachevsky",
    order: 23,
    name: "Рогачёвский переулок",
    nameEn: "Rogachevsky Lane",
    description:
      "Рогачёвский переулок в Сосновой Поляне получил название в две тысячи втором году по белорусскому городу Рогачёву. В том же районе есть Добрушская и Новобелицкая улицы. Их названия тоже связаны с географией Беларуси, поэтому на карте Петербурга здесь можно найти сразу несколько белорусских топонимов.",
    descriptionEn:
      "Rogachyovsky Lane in Sosnovaya Polyana was named in 2002 after the Belarusian town of Rogachyov. Nearby Dobrushskaya and Novobelitskaya streets also take their names from Belarusian places.",
    image: require("../../assets/images/stops/23.jpg"),
    photoCredit: {
      author: "Anna Esh",
      license: "CC BY-SA 3.0",
      url: "https://commons.wikimedia.org/wiki/File:%D0%94%D0%B0%D1%87%D0%B0_%D0%92%D0%BE%D1%80%D0%BE%D0%BD%D1%86%D0%BE%D0%B2%D0%B0_%C2%AB%D0%9D%D0%BE%D0%B2%D0%BE%D0%B7%D0%BD%D0%B0%D0%BC%D0%B5%D0%BD%D0%BA%D0%B0%C2%BB_(%D0%A1%D0%B0%D0%BD%D0%BA%D1%82-%D0%9F%D0%B5%D1%82%D0%B5%D1%80%D0%B1%D1%83%D1%80%D0%B3_%D0%B8_%D0%9B%D0%B5%D0%BD.%D0%BE%D0%B1%D0%BB%D0%B0%D1%81%D1%82%D1%8C,_%D0%A7%D0%B5%D0%BA%D0%B8%D1%81%D1%82%D0%BE%D0%B2_%D1%83%D0%BB%D0%B8%D1%86%D0%B0,_13).JPG",
    },
    latitude: 59.8408196,
    longitude: 30.1301119,
    lookSide: null,
    audioRu: require("../../assets/audio/point-23.mp3"),
    audioEn: null,
  },

  {
    id: "24-pionerstroya",
    order: 24,
    name: "Улица Пионерстроя",
    nameEn: "Pionerstroya Street",
    description:
      "Улица Пионерстроя. В тысяча девятьсот шестьдесят четвёртом году её назвали улицей Переднего Края. Рядом проходила линия обороны Ленинграда. Семь лет спустя улицу переименовали по просьбе пионеров, и появилось нынешнее название, связанное с движением пионерстроевцев.",
    descriptionEn:
      "Pionerstroya Street was named Perednego Kraya in 1964, recalling the nearby Leningrad defence line. Seven years later it was renamed at the request of the Pioneers, after their youth movement.",
    image: require("../../assets/images/stops/24.jpg"),
    photoCredit: {
      author: "Spb.Terminator",
      license: "CC BY-SA 4.0",
      url: "https://commons.wikimedia.org/wiki/File:%D0%9F%D0%B0%D1%80%D0%BA_%D0%A1%D0%BE%D1%81%D0%BD%D0%BE%D0%B2%D0%B0%D1%8F_%D0%9F%D0%BE%D0%BB%D1%8F%D0%BD%D0%B0_8.jpg",
    },
    latitude: 59.8353881,
    longitude: 30.1279068,
    lookSide: null,
    audioRu: require("../../assets/audio/point-24.mp3"),
    audioEn: null,
  },

  {
    id: "25-pogranichnika",
    order: 25,
    name: "Пограничника Гарькавого",
    nameEn: "Pogranichnika Garkavogo",
    description:
      "Улица Пограничника Гарькавого названа в память об Алексее Гарькавом, офицере пограничных войск. Он погиб осенью тысяча девятьсот сорок первого года у Невской Дубровки. Улицы его имени есть в Петербурге, Светогорске и Невской Дубровке.",
    descriptionEn:
      "Pogranichnika Garkavogo Street honours Alexei Garkavy, a border guard officer who died near Nevskaya Dubrovka in autumn 1941. Streets in Svetogorsk and Nevskaya Dubrovka also bear his name.",
    image: require("../../assets/images/stops/25.jpg"),
    photoCredit: {
      author: "Artyom Svetlov",
      license: "CC BY 4.0",
      url: "https://commons.wikimedia.org/wiki/File:Saint_Petersburg_tram_7402_2015-07_1436033557_Prospekt_Veteranov_71-631.JPG",
    },
    latitude: 59.8353814,
    longitude: 30.1478406,
    lookSide: null,
    audioRu: require("../../assets/audio/point-25.mp3"),
    audioEn: null,
  },

  {
    id: "26-avangardnaya",
    order: 26,
    name: "Авангардная улица",
    nameEn: "Avangardnaya Street",
    description:
      "Авангардная улица получила своё название в январе тысяча девятьсот шестьдесят четвёртого года. Тогда же на юго-западе города появились проспекты Ветеранов и Народного Ополчения. Эти названия образуют один районный ряд, посвящённый памяти об обороне Ленинграда. Авангардом называют передовую часть войск.",
    descriptionEn:
      "Avangardnaya Street was named in January 1964, at the same time as Prospekt Veteranov and Prospekt Narodnogo Opolcheniya. These names in south-western Saint Petersburg commemorate the defence of Leningrad.",
    image: require("../../assets/images/stops/26.jpg"),
    photoCredit: {
      author: "Spb.Terminator",
      license: "CC BY-SA 4.0",
      url: "https://commons.wikimedia.org/wiki/File:%D0%90%D0%BB%D0%BB%D0%B5%D1%8F_%D0%A1%D0%BB%D0%B0%D0%B2%D1%8B_%D0%9F%D0%BE%D0%BB%D0%B5%D0%B6%D0%B0%D0%B5%D0%B2%D1%81%D0%BA%D0%B8%D0%B9_%D0%BF%D0%B0%D1%80%D0%BA_9.jpg",
    },
    latitude: 59.83301,
    longitude: 30.182955,
    lookSide: "right",
    audioRu: require("../../assets/audio/point-26.mp3"),
    audioEn: null,
  },

  {
    id: "27-marshal-zhukov",
    order: 27,
    name: "Проспект Маршала Жукова",
    nameEn: "Marshal Zhukov Avenue",
    description:
      "Проспект Маршала Жукова пересекает проспект Ветеранов. Это одна из улиц юго-запада Петербурга, чьи названия напоминают о Великой Отечественной войне. Проспект носит имя Георгия Жукова, который в сентябре тысяча девятьсот сорок первого года командовал Ленинградским фронтом.",
    descriptionEn:
      "Marshal Zhukov Avenue crosses Prospekt Veteranov. Its name is one of several in south-western Saint Petersburg recalling the Second World War. It honours Georgy Zhukov, who commanded the Leningrad Front in September 1941.",
    image: require("../../assets/images/stops/27.jpg"),
    photoCredit: {
      author: "Spb.Terminator",
      license: "CC BY-SA 4.0",
      url: "https://commons.wikimedia.org/wiki/File:%D0%9F%D1%80._%D0%9C%D0%B0%D1%80%D1%88%D0%B0%D0%BB%D0%B0_%D0%96%D1%83%D0%BA%D0%BE%D0%B2%D0%B0_9.jpg",
    },
    latitude: 59.832987,
    longitude: 30.1958451,
    lookSide: null,
    audioRu: require("../../assets/audio/point-27.mp3"),
    audioEn: null,
  },

  {
    id: "28-soldat-korzun",
    order: 28,
    name: "Улица Солдата Корзуна",
    nameEn: "Soldat Korzun Street",
    description:
      "Улица Солдата Корзуна названа в честь артиллериста Андрея Корзуна, Героя Советского Союза. Улица проходит рядом с парком Александрино. Здесь жилые кварталы Ульянки граничат с большим зелёным массивом на юго-западе Петербурга.",
    descriptionEn:
      "Soldata Korzuna Street honours the artilleryman Andrei Korzun, a Hero of the Soviet Union. It runs near Alexandrino Park, where the residential blocks of Ulyanka meet a large green space in south-western Saint Petersburg.",
    image: require("../../assets/images/stops/28.jpg"),
    photoCredit: {
      author: "Artyom Svetlov",
      license: "CC BY 4.0",
      url: "https://commons.wikimedia.org/wiki/File:Saint_Petersburg_trolleybus_1338_2015-07_1436038621_Prospekt_Veteranov_Trolza-5265.JPG",
    },
    latitude: 59.8338203,
    longitude: 30.2189469,
    lookSide: null,
    audioRu: require("../../assets/audio/point-28.mp3"),
    audioEn: null,
  },

  {
    id: "29-prospekt-veteranov",
    order: 29,
    name: "Метро «Проспект Ветеранов»",
    nameEn: "Prospekt Veteranov Metro",
    description:
      "Метро «Проспект Ветеранов». У станции два вестибюля: один выходит к Дачному проспекту, другой к проспекту Ветеранов. Здесь можно пересесть с Кировско-Выборгской линии метро на автобус триста сорок три э, который связывает юго-запад Петербурга с Петергофом и Ломоносовом.",
    descriptionEn:
      "Prospekt Veteranov has two station entrances, one at Dachny Prospekt and the other at Prospekt Veteranov. Here passengers can transfer from the Kirovsko-Vyborgskaya metro line to bus 343E for Peterhof and Lomonosov.",
    image: require("../../assets/images/stops/29.jpg"),
    photoCredit: {
      author: "Artyom Svetlov",
      license: "CC BY 4.0",
      url: "https://commons.wikimedia.org/wiki/File:Saint_Petersburg_Prospekt_Veteranov_2025-03_1099.JPG",
    },
    latitude: 59.8426879,
    longitude: 30.2454073,
    lookSide: null,
    audioRu: require("../../assets/audio/point-29.mp3"),
    audioEn: null,
  },
];

export const MAIN_DIRECTION = -1;
export const MAIN_START_INDEX = routePoints.length - 1;

export function routeStopNumber(index: number, direction: 1 | -1) {
  return direction === -1 ? routePoints.length - index : index + 1;
}

export function routeDirectionLabel(direction: 1 | -1) {
  return direction === -1 ? 'Метро «Проспект Ветеранов» → Ломоносов' : 'Ломоносов → метро «Проспект Ветеранов»';
}

export default routePoints;
