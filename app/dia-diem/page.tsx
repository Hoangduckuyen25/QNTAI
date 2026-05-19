import TravelSectionPage from "@/components/TravelSectionPage";

export default function Page({
  searchParams,
}: {
  searchParams?: { slug?: string };
}) {
  const slug = typeof searchParams?.slug === "string" ? searchParams.slug : undefined;

  return (
    <TravelSectionPage
      kind="places"
      title="Địa điểm du lịch Quảng Ninh"
      subtitle="Khám phá • chụp ảnh • trải nghiệm"
      heroTag="Khám phá biển xanh Hạ Long"
      heroImage="https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=1600&auto=format&fit=crop"
      heroDescription="Từ Vịnh Hạ Long, Bãi Cháy đến Yên Tử và Cô Tô, mọi địa danh đều có thể được chỉnh sửa từ admin và mở chi tiết chỉ bằng một chạm."
      slug={slug}
    />
  );
}