// Homepage content. Facts only from veon/client.json (W-F101…W-F111, company.contacts).
// Object directions: confirmed by the title of the object card on the client's site (seo/data/crawl.json);
// where no card was found, no direction is set and the object is shown only under «Усі».
import type { ImageMetadata } from "astro";
import cityLake from "../assets/img/city-lake.jpg";
import lembergClinic from "../assets/img/lemberg-clinic.jpg";
import cityhotel from "../assets/img/cityhotel.jpg";
import school from "../assets/img/school.jpg";
import lutizh from "../assets/img/lutizh.jpg";
import lvivOffice from "../assets/img/lviv-residential-office.jpg";
import neonatal from "../assets/img/neonatal-lviv.jpg";
import dobrobut from "../assets/img/dobrobut.jpg";
import olimp from "../assets/img/olimp.jpg";
import unitb from "../assets/img/unitb.jpg";
import oneClub from "../assets/img/one-club-village.png";
import hidden from "../assets/img/hidden.jpg";
import hine from "../assets/img/hine-school.jpg";
import london from "../assets/img/london-kindergarten.jpg";
import budapest from "../assets/img/budapest-museum.jpg";

export const contacts = {
  phone: "+38 (044) 284-04-07",
  phoneHref: "tel:+380442840407",
  email: "info@moduscg.com",
  emailHref: "mailto:info@moduscg.com",
  address: "03118, Київ, просп. Лобановського, 150Д",
  mapHref: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Київ, проспект Лобановського, 150Д"),
};

export const socials = [
  { name: "Instagram", handle: "@moduscg", href: "https://www.instagram.com/moduscg" },
  { name: "Facebook", handle: "moduscg", href: "https://www.facebook.com/moduscg" },
  { name: "Facebook", handle: "modus.build.group", href: "https://www.facebook.com/modus.build.group" },
];

export const anchors = [
  { id: "directions", label: "Напрями" },
  { id: "objects", label: "Об'єкти" },
  { id: "cycle", label: "Як ми працюємо" },
  { id: "about", label: "Про групу" },
  { id: "contacts", label: "Контакти" },
];

export const brands = ["Архітектурне бюро МОДУС-Київ", "Проектна компанія МОДУС", "Будівельна група МОДУС"];

export interface HeroPhoto { img: ImageMetadata; type: string; name: string; alt: string; }
export const heroPhotos: HeroPhoto[] = [
  { img: cityLake, type: "Житловий комплекс", name: "ЖК «City Lake», Київська обл.", alt: "Житловий комплекс, ЖК «City Lake», Київська область — рендер" },
  { img: lembergClinic, type: "Медичний центр", name: "Lemberg Clinic", alt: "Медичний центр, Lemberg Clinic — рендер" },
  { img: cityhotel, type: "Готельний комплекс", name: "Cityhotel, Київ", alt: "Готельний комплекс, Cityhotel, Київ — рендер" },
  { img: school, type: "Освіта і культура", name: "Дитяча школа мистецтв", alt: "Освіта і культура, Дитяча школа мистецтв — рендер" },
];

// Directions matrix: rows — object types, columns — directions (W-F102 architecture, W-F103 construction, W-F105 interiors).
export const dirCols = [
  { key: "arch", label: "Архітектура", short: "Арх.", mob: "Архітектура" },
  { key: "build", label: "Будівництво", short: "Буд.", mob: "Будівництво" },
  { key: "int", label: "Дизайн інтер'єрів", short: "Інт.", mob: "Інтер'єри" },
] as const;
export type DirKey = (typeof dirCols)[number]["key"];
export const dirRows: { type: string; dirs: DirKey[] }[] = [
  { type: "Містобудування", dirs: ["arch"] },
  { type: "Багатоквартирні будинки", dirs: ["arch", "int"] },
  { type: "Котеджні комплекси", dirs: ["arch"] },
  { type: "Готельні комплекси", dirs: ["arch", "build", "int"] },
  { type: "Медичні комплекси", dirs: ["arch", "build"] },
  { type: "Офісні будівлі", dirs: ["arch", "int"] },
  { type: "Торговельні центри", dirs: ["arch", "int"] },
  { type: "Логістичні комплекси", dirs: ["arch", "build"] },
  { type: "Промислові об'єкти", dirs: ["arch", "build"] },
  { type: "Енергетичні об'єкти", dirs: ["build"] },
  { type: "Культурні установи", dirs: ["arch", "build"] },
  { type: "Ресторани і кафе", dirs: ["int"] },
  { type: "Приватні інтер'єри", dirs: ["int"] },
];
export const engineering = [
  "Управління проєктами будівництва",
  "Аудит будівництва та документації",
  "Технічний нагляд",
  "Обстеження будівель і споруд",
];

export type ObjDir = "arch" | "eng";
export interface Obj { id: string; img: ImageMetadata; name: string; type: string; place?: string; motto?: string; dirs: ObjDir[]; }
export const objects: Obj[] = [
  { id: "lutizh", img: lutizh, name: "LUTIZH", type: "Багатофункціональний комплекс", place: "Лютіж, Київська обл.", motto: "Єднання з природою", dirs: ["arch"] },
  { id: "lviv-office", img: lvivOffice, name: "Житловий комплекс з офісною будівлею", type: "Житло й офіси", place: "Львів", motto: "Прозорий фасад з цегли", dirs: ["arch"] },
  { id: "lemberg", img: lembergClinic, name: "Lemberg Clinic", type: "Медичний центр", dirs: ["arch"] },
  { id: "neonatal", img: neonatal, name: "Неонатальний центр", type: "Медичний центр", place: "Львів", dirs: ["arch", "eng"] },
  { id: "dobrobut", img: dobrobut, name: "ЛДЦ «Добробут», 1-ша черга", type: "Лікувально-діагностичний центр", place: "Київ", dirs: ["arch"] },
  { id: "olimp", img: olimp, name: "БЦ «Олімп»", type: "Бізнес-центр", place: "Київ", dirs: ["arch"] },
  { id: "unitb", img: unitb, name: "UnitB", type: "Торговельно-складський комплекс", place: "Гатне", dirs: ["arch"] },
  { id: "one-club", img: oneClub, name: "КМ One Club Village", type: "Котеджний комплекс", dirs: [] },
  { id: "hidden", img: hidden, name: "КМ «Hidden»", type: "Котеджний комплекс", place: "Київська обл.", dirs: ["arch"] },
  { id: "hine", img: hine, name: "Нова школа Хіне", type: "Школа", place: "Хіне, Чехія", dirs: ["arch"] },
  { id: "london", img: london, name: "Дитячий садок", type: "Дитячий садок", place: "Лондон", dirs: [] },
  { id: "budapest", img: budapest, name: "Етнографічний музей", type: "Музей", place: "Будапешт, Угорщина", dirs: ["arch"] },
];
export const objFilters: { key: "all" | ObjDir; label: string }[] = [
  { key: "all", label: "Усі" },
  { key: "arch", label: "Архітектура" },
  { key: "eng", label: "Інжиніринг" },
];

export const cycle = [
  { title: "Ідея", text: "Задум замовника і ділянка: містобудівні рішення і концепція об'єкта." },
  { title: "Проєкт", text: "Архітектурне проєктування: житло, офіси, торговельні, готельні, медичні, логістичні, промислові й культурні об'єкти." },
  { title: "Будівництво", text: "Генеральний підряд: готельні й медичні комплекси, промислові, енергетичні, логістичні об'єкти, культурні установи." },
  { title: "Інжиніринг і нагляд", text: "Управління проєктами, аудит будівництва й документації, технічний нагляд, обстеження будівель." },
  { title: "Інтер'єр", text: "Дизайн інтер'єрів готелів, офісів, торговельних центрів, ресторанів, житлових комплексів і приватних просторів." },
];

export const history = [
  { year: "2008", text: "Невелика проєктна компанія" },
  { year: "2009", text: "Будівельний департамент" },
  { year: "2010", text: "Інженерно-консалтинговий напрям" },
  { year: "2011", text: "Філії в Києві та Криму" },
  { year: "2014", text: "Участь у відновленні Слов'янської ТЕС, перехід до Києва і реформування в будівельну групу" },
  { year: "2015–2017", text: "Розширення географії" },
];
