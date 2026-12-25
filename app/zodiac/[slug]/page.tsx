import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentPage } from "@/components/ContentPage";
import { getRelatedArticles } from "@/lib/articles";
import { createPageMetadata } from "@/lib/seo";
import { getRelatedZodiacSigns, getZodiacSign, zodiacSigns } from "@/lib/zodiac";

type ZodiacPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return zodiacSigns.map((sign) => ({ slug: sign.slug }));
}

export async function generateMetadata({ params }: ZodiacPageProps): Promise<Metadata> {
  const { slug } = await params;
  const sign = getZodiacSign(slug);
  if (!sign) return {};

  return createPageMetadata({
    title: `${sign.name} ${sign.english}｜12星座猫図鑑`,
    description: `${sign.name}の基本性格、猫星から見た特徴、強みと弱み、恋愛傾向、仕事傾向、人間関係、相性の見方、ラッキーアイテムを紹介します。`,
    path: `/zodiac/${sign.slug}`,
    image: sign.imageSrc,
  });
}

export default async function ZodiacDetailPage({ params }: ZodiacPageProps) {
  const { slug } = await params;
  const sign = getZodiacSign(slug);
  if (!sign) notFound();

  return (
    <ContentPage
      title={`${sign.name} ${sign.english}`}
      lead={`${sign.name}は、猫星ミラージュ占譜では「${sign.motif}」をまとった黒猫として読みます。星座の性質を未来の断定ではなく、日々の気分整理や行動のヒントとして受け取ってください。`}
      breadcrumbs={[
        { href: "/", label: "トップ" },
        { href: "/zodiac", label: "12星座猫図鑑" },
        { href: `/zodiac/${sign.slug}`, label: sign.name },
      ]}
      relatedLinks={[
        ...getRelatedZodiacSigns(sign.slug, 3),
        { href: "/zodiac", label: "12星座猫図鑑" },
        { href: "/articles/tarot-in-daily-life", label: "タロットを日常生活に活かす方法" },
        ...getRelatedArticles("", 2),
      ]}
      sections={[
        { title: "基本性格", body: sign.personality },
        { title: "猫星から見た特徴", body: sign.catFeature },
        { title: "強みと弱み", body: sign.strengthWeakness },
        { title: "恋愛傾向", body: sign.love },
        { title: "仕事傾向", body: sign.work },
        { title: "人間関係", body: sign.relationship },
        { title: "相性の見方", body: sign.compatibility },
        { title: "ラッキーアイテム", body: sign.luckyGuide },
      ]}
    />
  );
}
