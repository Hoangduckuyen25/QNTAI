import TravelSectionPage from "@/components/TravelSectionPage";
import HalongMap from "@/components/HalongMap";
import WeatherPanel from "@/components/WeatherPanel";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ slug?: string }>;
}) {
  const params = await searchParams;
  const slug = typeof params?.slug === "string" ? params.slug : undefined;

  return (
    <>
      <TravelSectionPage
        kind="places"
        title="Địa điểm du lịch Quảng Ninh"
        subtitle="Khám phá • chụp ảnh • trải nghiệm"
        heroTag="Khám phá biển xanh Hạ Long"
        heroImage="https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=1600&auto=format&fit=crop"
        heroDescription="Từ Vịnh Hạ Long, Bãi Cháy đến Yên Tử và Cô Tô, mọi địa danh đều có thể được chỉnh sửa từ admin và mở chi tiết chỉ bằng một chạm."
        slug={slug}
      />

      {!slug ? (
        <section className="mx-auto max-w-7xl px-6 pb-24 md:px-12">
          <div className="grid gap-8 xl:grid-cols-[1.15fr_0.85fr]">
            <HalongMap />
            <WeatherPanel />
          </div>
        </section>
      ) : null}
    </>
  );
}