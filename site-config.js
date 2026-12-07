window.atomySiteConfig = {
  phone: "77011456111",
  whatsappMessage: "Здравствуйте, Ольга! Хочу узнать подробнее о продукции Atomy и возможностях бизнеса",
  instagram: "https://www.instagram.com/kimolga331/",
  tiktok: "https://www.tiktok.com/@user1368774507142",
  youtube: "https://www.youtube.com/@ОльгаКим-озэ",
  officeAddress: "г. Астана, Алматы район, ул. Габидена Мустафина, 21/2, ВП 2, ЖК Достар 1 Z00X8H3",
  officeHours: "Пн–Вс, 11:00–19:00",
  ownerName: "Ольга Ким",
  ownerPosition: "Бизнес и красота 40+",
  ownerPhoto: "",
  banners: [],
  bestsellerIdsVersion: 2,
  bestsellerIds: ["f00101", "f60105", "f00829", "f02309", "f00523", "f00301", "f00505", "f00351"]
};

window.migrateAtomyAdminConfig = saved => {
  const defaults = window.atomySiteConfig;
  if (!Array.isArray(saved.bestsellerIds) || saved.bestsellerIdsVersion === defaults.bestsellerIdsVersion) return saved;

  const migrated = {
    ...saved,
    bestsellerIds: [...new Set([...saved.bestsellerIds, ...defaults.bestsellerIds])],
    bestsellerIdsVersion: defaults.bestsellerIdsVersion
  };
  localStorage.setItem("atomyAdminConfig", JSON.stringify(migrated));
  return migrated;
};
