import TravelSectionPage from "@/components/TravelSectionPage";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ slug?: string }>;
}) {
  const params = await searchParams;

  const slug = typeof params?.slug === "string" ? params.slug : undefined;

  return (
    <TravelSectionPage
      kind="services"
      title="Dịch vụ du lịch Hạ Long"
      subtitle="Di chuyển • trải nghiệm • tiện ích"
      heroTag="Dịch vụ biển xanh"
      heroImage="https://images.unsplash.com/photo-1512100356356-de1b84283e18?q=80&w=1600&auto=format&fit=crop"
      heroDescription="Du thuyền, kayak, xe điện, tour đảo và AI tư vấn lịch trình. Mọi dịch vụ đều có thể quản lý từ admin để cập nhật rất tiện."
      slug={slug}
    />
  );
}