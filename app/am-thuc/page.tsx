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
      kind="foods"
      title="Ẩm thực Quảng Ninh"
      subtitle="Món ngon • đặc sản • đặt nhanh"
      heroTag="Ẩm thực biển Hạ Long"
      heroImage="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1600&auto=format&fit=crop"
      heroDescription="Khám phá chả mực, bún bề bề, sam biển và các món đặc sản nổi tiếng. Tất cả nội dung được quản lý từ admin để bạn chỉnh sửa cực nhanh."
      slug={slug}
    />
  );
}