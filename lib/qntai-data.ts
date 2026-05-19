export type ContentKind = "places" | "foods" | "services";

export type ContentItem = {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string;
  price: string;
  badge: string;
  rating: number;
  highlights: string[];
  location: string;
  category: string;
  featured?: boolean;
};

export type ContentInput = Omit<ContentItem, "id" | "slug"> & {
  id?: string;
};

export type Booking = {
  id: string;
  itemType: ContentKind;
  itemName: string;
  people: number;
  note: string;
  status: "Chờ xác nhận" | "Đã xác nhận";
  createdAt: string;
};

export type BookingInput = {
  itemType: ContentKind;
  itemName: string;
  people?: number;
  note?: string;
  status?: Booking["status"];
};

export type SiteData = {
  places: ContentItem[];
  foods: ContentItem[];
  services: ContentItem[];
  bookings: Booking[];
};

export const STORAGE_KEY = "qntai-site-data-v6";

export function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function kindLabel(kind: ContentKind) {
  switch (kind) {
    case "places":
      return "Địa điểm";
    case "foods":
      return "Ẩm thực";
    case "services":
      return "Dịch vụ";
  }
}

export function contentLabel(kind: ContentKind) {
  return kindLabel(kind);
}

export function kindRoute(kind: ContentKind) {
  switch (kind) {
    case "places":
      return "/dia-diem";
    case "foods":
      return "/am-thuc";
    case "services":
      return "/dich-vu";
  }
}

export function kindPalette(kind: ContentKind) {
  switch (kind) {
    case "places":
      return {
        main: "bg-sky-500",
        mainHover: "hover:bg-sky-600",
        soft: "bg-sky-50",
        text: "text-sky-700",
        border: "border-sky-200",
        gradient: "from-sky-500 via-cyan-400 to-emerald-400",
      };
    case "foods":
      return {
        main: "bg-amber-500",
        mainHover: "hover:bg-amber-600",
        soft: "bg-amber-50",
        text: "text-amber-700",
        border: "border-amber-200",
        gradient: "from-amber-400 via-orange-300 to-rose-300",
      };
    case "services":
      return {
        main: "bg-emerald-500",
        mainHover: "hover:bg-emerald-600",
        soft: "bg-emerald-50",
        text: "text-emerald-700",
        border: "border-emerald-200",
        gradient: "from-emerald-500 via-sky-400 to-cyan-300",
      };
  }
}

export function sortContentItems(items: ContentItem[]) {
  return [...items].sort((a, b) => {
    const featuredDiff = Number(b.featured) - Number(a.featured);
    if (featuredDiff !== 0) return featuredDiff;

    const ratingDiff = b.rating - a.rating;
    if (ratingDiff !== 0) return ratingDiff;

    return a.name.localeCompare(b.name, "vi");
  });
}

export const defaultSiteData: SiteData = {
  places: sortContentItems([
    {
      id: "place-halong",
      slug: "vinh-ha-long",
      name: "Vịnh Hạ Long",
      description:
        "Di sản thiên nhiên thế giới với cảnh biển, đảo đá vôi và tour du thuyền cực đẹp.",
      image:
        "https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=1600&auto=format&fit=crop",
      price: "Từ 290.000đ",
      badge: "UNESCO",
      rating: 5,
      highlights: ["Du thuyền", "Check-in hoàng hôn", "Tour biển"],
      location: "Hạ Long",
      category: "Biển xanh",
      featured: true,
    },
    {
      id: "place-bachay",
      slug: "bai-chay",
      name: "Bãi Cháy",
      description:
        "Khu du lịch sôi động, phù hợp dạo biển, ăn uống, chụp ảnh và vui chơi buổi tối.",
      image:
        "https://images.unsplash.com/photo-1493558103817-58b2924bce98?q=80&w=1600&auto=format&fit=crop",
      price: "Miễn phí",
      badge: "Sôi động",
      rating: 4.8,
      highlights: ["Biển đẹp", "Chợ đêm", "Ăn uống"],
      location: "Hạ Long",
      category: "Du lịch biển",
      featured: true,
    },
    {
      id: "place-yentu",
      slug: "yen-tu",
      name: "Yên Tử",
      description:
        "Không gian tâm linh, thiên nhiên và văn hóa đặc sắc, rất phù hợp cho hành trình chậm rãi.",
      image:
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1600&auto=format&fit=crop",
      price: "Từ 60.000đ",
      badge: "Tâm linh",
      rating: 4.9,
      highlights: ["Cáp treo", "Chùa cổ", "Leo núi"],
      location: "Uông Bí",
      category: "Tâm linh",
      featured: true,
    },
    {
      id: "place-coto",
      slug: "dao-co-to",
      name: "Đảo Cô Tô",
      description:
        "Biển xanh, cát trắng, không khí trong lành và nhiều điểm chụp ảnh đẹp cho giới trẻ.",
      image:
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1600&auto=format&fit=crop",
      price: "Từ 1.200.000đ",
      badge: "Biển đẹp",
      rating: 4.9,
      highlights: ["Biển xanh", "Cắm trại", "Check-in"],
      location: "Cô Tô",
      category: "Đảo",
    },
    {
      id: "place-museum",
      slug: "bao-tang-quang-ninh",
      name: "Bảo tàng Quảng Ninh",
      description:
        "Kiến trúc đen trắng nổi bật, phù hợp chụp hình, tìm hiểu lịch sử và văn hóa địa phương.",
      image:
        "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?q=80&w=1600&auto=format&fit=crop",
      price: "Từ 40.000đ",
      badge: "Hiện đại",
      rating: 4.8,
      highlights: ["Kiến trúc đẹp", "Lịch sử", "Triển lãm"],
      location: "Hạ Long",
      category: "Văn hóa",
    },
    {
      id: "place-baitho",
      slug: "nui-bai-tho",
      name: "Núi Bài Thơ",
      description:
        "Điểm ngắm toàn cảnh thành phố và vịnh biển, rất hợp cho người thích leo nhẹ và chụp ảnh.",
      image:
        "https://images.unsplash.com/photo-1470770903676-69b98201ea1c?q=80&w=1600&auto=format&fit=crop",
      price: "Miễn phí",
      badge: "Check-in",
      rating: 4.7,
      highlights: ["Toàn cảnh", "Hoàng hôn", "Chụp hình"],
      location: "Hạ Long",
      category: "Ngắm cảnh",
    },
  ]),
  foods: sortContentItems([
    {
      id: "food-chamuc",
      slug: "cha-muc-ha-long",
      name: "Chả mực Hạ Long",
      description: "Đặc sản số một của Quảng Ninh, giòn thơm và rất hợp làm quà.",
      image:
        "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?q=80&w=1600&auto=format&fit=crop",
      price: "250.000đ",
      badge: "Best seller",
      rating: 5,
      highlights: ["Đặc sản", "Món quà", "Dễ mua"],
      location: "Hạ Long",
      category: "Đặc sản",
      featured: true,
    },
    {
      id: "food-bunbebee",
      slug: "bun-be-be",
      name: "Bún bề bề",
      description: "Món bún đậm chất biển, nước dùng ngọt và topping rất hấp dẫn.",
      image:
        "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?q=80&w=1600&auto=format&fit=crop",
      price: "80.000đ",
      badge: "Phổ biến",
      rating: 4.8,
      highlights: ["Ngon", "Rẻ", "Đậm vị biển"],
      location: "Quảng Ninh",
      category: "Món bún",
      featured: true,
    },
    {
      id: "food-sambien",
      slug: "sam-bien",
      name: "Sam biển",
      description: "Món hải sản đặc trưng, chế biến đa dạng và rất được du khách yêu thích.",
      image:
        "https://images.unsplash.com/photo-1559847844-5315695dadae?q=80&w=1600&auto=format&fit=crop",
      price: "350.000đ",
      badge: "Hải sản",
      rating: 4.7,
      highlights: ["Đậm vị", "Hải sản", "Đặt theo bàn"],
      location: "Vùng biển Hạ Long",
      category: "Hải sản",
    },
    {
      id: "food-sasung",
      slug: "sa-sung",
      name: "Sá sùng",
      description: "Đặc sản cao cấp, hợp để thưởng thức hoặc mua làm quà biếu.",
      image:
        "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1600&auto=format&fit=crop",
      price: "500.000đ",
      badge: "Cao cấp",
      rating: 4.9,
      highlights: ["Quà biếu", "Hiếm", "Cao cấp"],
      location: "Quảng Ninh",
      category: "Đặc sản",
    },
    {
      id: "food-haunuong",
      slug: "hau-nuong",
      name: "Hàu nướng mỡ hành",
      description: "Món ăn tươi ngon, thơm béo, rất hợp với không khí biển buổi tối.",
      image:
        "https://images.unsplash.com/photo-1559847844-d721426d6edc?q=80&w=1600&auto=format&fit=crop",
      price: "120.000đ",
      badge: "Tươi ngon",
      rating: 4.7,
      highlights: ["Tươi", "Nóng hổi", "Hợp nhóm"],
      location: "Quảng Ninh",
      category: "Hải sản",
    },
    {
      id: "food-nemquangyen",
      slug: "nem-chua-quang-yen",
      name: "Nem chua Quảng Yên",
      description: "Món ăn dân dã, dễ ăn, hợp mua về và rất được lòng du khách trẻ.",
      image:
        "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1600&auto=format&fit=crop",
      price: "60.000đ",
      badge: "Dễ mua",
      rating: 4.6,
      highlights: ["Dân dã", "Giá tốt", "Mang về"],
      location: "Quảng Yên",
      category: "Quà mang về",
    },
  ]),
  services: sortContentItems([
    {
      id: "service-du-thuyen",
      slug: "du-thuyen-vinh-ha-long",
      name: "Du thuyền Vịnh Hạ Long",
      description:
        "Tour du thuyền ngắm vịnh, ăn uống, chụp ảnh và trải nghiệm biển cao cấp.",
      image:
        "https://images.unsplash.com/photo-1512100356356-de1b84283e18?q=80&w=1600&auto=format&fit=crop",
      price: "Từ 650.000đ",
      badge: "Phổ biến",
      rating: 5,
      highlights: ["Ngắm vịnh", "Ăn uống", "Check-in"],
      location: "Hạ Long",
      category: "Di chuyển biển",
      featured: true,
    },
    {
      id: "service-xedien",
      slug: "xe-dien-tham-quan",
      name: "Xe điện tham quan",
      description:
        "Di chuyển nhanh giữa các điểm du lịch, phù hợp gia đình và nhóm bạn.",
      image:
        "https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1600&auto=format&fit=crop",
      price: "Từ 50.000đ",
      badge: "Tiện lợi",
      rating: 4.8,
      highlights: ["Nhanh", "Tiện", "Phù hợp gia đình"],
      location: "Hạ Long",
      category: "Di chuyển",
      featured: true,
    },
    {
      id: "service-kayak",
      slug: "kayak-kham-pha-vinh",
      name: "Kayak khám phá vịnh",
      description:
        "Tự chèo kayak, len qua những khu vực đẹp và chụp ảnh cực chill.",
      image:
        "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?q=80&w=1600&auto=format&fit=crop",
      price: "Từ 200.000đ",
      badge: "Trải nghiệm",
      rating: 4.9,
      highlights: ["Vui", "Đẹp", "Thử ngay"],
      location: "Hạ Long",
      category: "Trải nghiệm biển",
    },
    {
      id: "service-tourco-to",
      slug: "tour-dao-co-to",
      name: "Tour đảo Cô Tô",
      description:
        "Lịch trình gọn, biển xanh, cát trắng và nhiều điểm check-in đẹp.",
      image:
        "https://images.unsplash.com/photo-1493558103817-58b2924bce98?q=80&w=1600&auto=format&fit=crop",
      price: "Từ 1.200.000đ",
      badge: "Cao cấp",
      rating: 4.8,
      highlights: ["Đảo đẹp", "Chụp ảnh", "Lịch trình gọn"],
      location: "Cô Tô",
      category: "Tour đảo",
    },
    {
      id: "service-ao-phao",
      slug: "thue-ao-phao-va-tien-ich",
      name: "Thuê áo phao & tiện ích",
      description:
        "Áo phao, dù che, tủ đồ, nước uống và các vật dụng cơ bản tại điểm du lịch.",
      image:
        "https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1600&auto=format&fit=crop",
      price: "Từ 20.000đ",
      badge: "Nhanh gọn",
      rating: 4.6,
      highlights: ["Áo phao", "Tiện ích", "Giá tốt"],
      location: "Hạ Long",
      category: "Tiện ích",
    },
    {
      id: "service-chupanh",
      slug: "chup-anh-check-in",
      name: "Chụp ảnh check-in",
      description:
        "Dịch vụ chụp ảnh du lịch, gợi ý góc đẹp và lưu lại khoảnh khắc tuyệt nhất.",
      image:
        "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1600&auto=format&fit=crop",
      price: "Từ 150.000đ",
      badge: "Hot",
      rating: 4.7,
      highlights: ["Góc đẹp", "Nhanh", "Có thợ chụp"],
      location: "Hạ Long",
      category: "Trải nghiệm",
    },
    {
      id: "service-ai",
      slug: "ai-tu-van-lich-trinh",
      name: "AI tư vấn lịch trình",
      description:
        "AI gợi ý dịch vụ phù hợp theo thời tiết, ngân sách và số người đi cùng.",
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1600&auto=format&fit=crop",
      price: "Miễn phí",
      badge: "Thông minh",
      rating: 5,
      highlights: ["Theo thời tiết", "Theo ngân sách", "Theo nhóm"],
      location: "Online",
      category: "AI hỗ trợ",
      featured: true,
    },
    {
      id: "service-tournhanh",
      slug: "dat-tour-nhanh",
      name: "Đặt tour nhanh",
      description:
        "Chọn dịch vụ, đặt nhanh, đổi lịch linh hoạt và nhận xác nhận ngay.",
      image:
        "https://images.unsplash.com/photo-1501612780327-45045538702b?q=80&w=1600&auto=format&fit=crop",
      price: "Từ 100.000đ",
      badge: "Đặt ngay",
      rating: 4.7,
      highlights: ["Nhanh", "Dễ", "Xác nhận liền"],
      location: "Hạ Long",
      category: "Đặt tour",
    },
  ]),
  bookings: [
    {
      id: "booking-sample-1",
      itemType: "services",
      itemName: "Du thuyền Vịnh Hạ Long",
      people: 2,
      note: "Gia đình nhỏ",
      status: "Đã xác nhận",
      createdAt: new Date().toISOString(),
    },
  ],
};

export function parsePriceToNumber(value: string) {
  const raw = value.toLowerCase().replace(/\s/g, "").replace(/đ/g, "");

  if (raw.includes("miễnphí") || raw.includes("free")) return 0;

  const multiplierMatch = raw.match(/(\d+(?:[.,]\d+)?)\s*(triệu|tr|k|nghìn|ngan|ngàn)/);
  if (multiplierMatch) {
    let number = parseFloat(multiplierMatch[1].replace(",", "."));
    const unit = multiplierMatch[2];

    if (unit === "triệu" || unit === "tr") number *= 1_000_000;
    if (unit === "k" || unit === "nghìn" || unit === "ngan" || unit === "ngàn") {
      number *= 1_000;
    }
    return Math.round(number);
  }

  const plainMatch = raw.match(/(\d[\d.]*)/);
  if (!plainMatch) return null;

  return parseInt(plainMatch[1].replace(/\./g, ""), 10);
}

export function parseBudget(text: string) {
  const raw = text.toLowerCase();

  if (raw.includes("miễn phí")) return 0;

  const millionMatch = raw.match(/(\d+(?:[.,]\d+)?)\s*(triệu|tr)/);
  if (millionMatch) {
    return Math.round(parseFloat(millionMatch[1].replace(",", ".")) * 1_000_000);
  }

  const kMatch = raw.match(/(\d+(?:[.,]\d+)?)\s*(k|nghìn|ngàn)/);
  if (kMatch) {
    return Math.round(parseFloat(kMatch[1].replace(",", ".")) * 1_000);
  }

  const numberMatch = raw.match(/(\d[\d.]*)\s*đ/);
  if (numberMatch) {
    return parseInt(numberMatch[1].replace(/\./g, ""), 10);
  }

  return null;
}

export function buildCatalogSummary(data: SiteData) {
  const summarize = (items: ContentItem[]) =>
    items
      .slice(0, 5)
      .map((item) => `${item.name} | ${item.price} | ${item.badge} | ${item.description}`)
      .join("\n");

  return `
ĐỊA ĐIỂM:
${summarize(data.places)}

ẨM THỰC:
${summarize(data.foods)}

DỊCH VỤ:
${summarize(data.services)}
`.trim();
}

export function localAssistantReply(message: string, data: SiteData) {
  const q = message.toLowerCase();

  const placeNames = data.places.slice(0, 3).map((i) => i.name).join(", ");
  const foodNames = data.foods.slice(0, 3).map((i) => i.name).join(", ");
  const serviceNames = data.services.slice(0, 3).map((i) => i.name).join(", ");

  const budget = parseBudget(message);

  if (q.includes("ảnh") || q.includes("chụp")) {
    return `Mình đang chạy ở chế độ nhẹ để không lỗi hệ thống. Nếu là ảnh, bạn có thể đối chiếu nhanh với các điểm nổi bật như: ${placeNames}.`;
  }

  if (q.includes("đặc sản") || q.includes("món") || q.includes("ăn")) {
    return `Gợi ý từ dữ liệu admin: ${foodNames}.`;
  }

  if (q.includes("dịch vụ") || q.includes("đặt") || q.includes("tour") || q.includes("kayak")) {
    return `Bạn có thể chọn: ${serviceNames}.`;
  }

  if (
    q.includes("lịch trình") ||
    q.includes("1 ngày") ||
    q.includes("2 ngày") ||
    q.includes("đi đâu")
  ) {
    return `Lịch trình gợi ý: sáng đi ${placeNames}, trưa ăn ${foodNames}, chiều trải nghiệm ${serviceNames}.`;
  }

  if (budget !== null) {
    const affordableFoods = data.foods
      .filter((i) => {
        const price = parsePriceToNumber(i.price);
        return price === null ? false : price <= budget;
      })
      .slice(0, 3);

    const affordableServices = data.services
      .filter((i) => {
        const price = parsePriceToNumber(i.price);
        return price === null ? true : price <= budget;
      })
      .slice(0, 3);

    const foodText =
      affordableFoods.length > 0
        ? affordableFoods.map((i) => i.name).join(", ")
        : foodNames;

    const serviceText =
      affordableServices.length > 0
        ? affordableServices.map((i) => i.name).join(", ")
        : serviceNames;

    return `Với ngân sách khoảng ${budget.toLocaleString("vi-VN")}đ, mình gợi ý: ${foodText} và ${serviceText}.`;
  }

  return `Mình có thể giúp bạn khám phá ${placeNames}, gợi ý ${foodNames}, chọn ${serviceNames} và lên lịch trình hợp lý.`;
}