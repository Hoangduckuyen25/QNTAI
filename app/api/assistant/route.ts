import {
  buildCatalogSummary,
  defaultSiteData,
  localAssistantReply,
  SiteData,
} from "@/lib/qntai-data";

export async function POST(req: Request) {
  let body: any = {};
  try {
    body = await req.json();
  } catch {
    body = {};
  }

  const message = String(body?.message ?? "");
  const catalogSnapshot = (body?.catalogSnapshot as SiteData | undefined) ?? defaultSiteData;

  return Response.json({
    answer: localAssistantReply(message, catalogSnapshot),
    summary: buildCatalogSummary(catalogSnapshot),
  });
}