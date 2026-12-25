import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentPage } from "@/components/ContentPage";
import { getRelatedArticles } from "@/lib/articles";
import { createPageMetadata } from "@/lib/seo";
import { getRelatedTarotCards, getTarotDetail, tarotDetails } from "@/lib/tarotDetails";

type TarotPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return tarotDetails.map((card) => ({ slug: card.slug }));
}

export async function generateMetadata({ params }: TarotPageProps): Promise<Metadata> {
  const { slug } = await params;
  const card = getTarotDetail(slug);
  if (!card) return {};

  return createPageMetadata({
    title: `${card.arcana} ${card.english}｜猫タロット大アルカナ`,
    description: `猫タロット大アルカナ「${card.arcana}」の意味、正位置、逆位置、恋愛、仕事、人間関係、自己成長での読み方を解説します。`,
    path: `/tarot/${card.slug}`,
    image: card.imageSrc,
  });
}

export default async function TarotDetailPage({ params }: TarotPageProps) {
  const { slug } = await params;
  const card = getTarotDetail(slug);
  if (!card) notFound();

  const relatedLinks = [
    ...getRelatedTarotCards(card.slug, 3),
    ...getRelatedArticles("", 3),
  ];

  return (
    <ContentPage
      title={`${card.arcana} ${card.english}`}
      lead={`${card.summary.split("。")[0]}。猫星ミラージュ占譜では、このカードを未来の断定ではなく、今日の気分や行動を整えるための象徴として読みます。`}
      breadcrumbs={[
        { href: "/", label: "トップ" },
        { href: "/tarot", label: "猫タロット図鑑" },
        { href: `/tarot/${card.slug}`, label: card.arcana },
      ]}
      sections={[
        { title: "カード概要", body: card.summary },
        { title: "絵柄の象徴", body: card.imagery },
        { title: "正位置", body: card.upright },
        { title: "逆位置", body: card.reversed },
        { title: "恋愛", body: card.love },
        { title: "仕事", body: card.work },
        { title: "人間関係", body: card.relationship },
        { title: "自己成長", body: card.growth },
        { title: "今日の一枚で出たら", body: card.daily },
        { title: "よくある誤解", body: card.misconception },
        { title: "猫星ミラージュ独自解釈", body: card.mirage },
      ]}
      relatedLinks={relatedLinks}
    />
  );
}
