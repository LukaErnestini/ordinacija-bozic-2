import client from "@/tina/__generated__/client";
import { notFound } from "next/navigation";
import ClientCategoryPage from "./client-page";
import FaqSection from "@/components/faq-section";
import { FAQ_BY_CATEGORY } from "../faq-data";
import { Metadata } from "next";

const BASE_URL = "https://ordinacijabozic.si";

/**
 * Search-result title/description overrides, keyed by category slug.
 *
 * The CMS `title` is written in capitals for the on-page heading, which reads
 * badly in search results. The visible <h1> is unaffected; it still renders
 * `sc.title`.
 *
 * TODO: move into the Tina schema as optional `seoTitle` / `seoDescription`.
 */
const SEO_OVERRIDES: Record<
  string,
  { title: string; description: string }
> = {
  ortodontija: {
    title: "Ortodont Sežana in Portorož – Invisalign in Spark",
    description:
      "Specialistična ortodontija za otroke in odrasle. Nevidni aparati Invisalign in Spark, fiksni in snemni aparati ter nebni ekspander za širjenje čeljusti.",
  },
  protetika: {
    title: "Zobni implantati in protetika – Sežana, Portorož",
    description:
      "Nadomeščanje izgubljenih zob z implantati, kronami, mostički in luskami. Specialist stomatološke protetike z 30-letnimi izkušnjami.",
  },
  "splosno-zobozdravstvo": {
    title: "Splošno zobozdravstvo – pregledi, plombe, beljenje zob",
    description:
      "Preventivni stomatološki pregledi, bele zalivke, parodontologija, koreninsko zdravljenje, beljenje zob in dentalna radiologija.",
  },
};

export async function generateMetadata(
  { params }: { params: Promise<{ category: string[] }> }
): Promise<Metadata> {
  const { category } = await params;
  const slug = String(category);
  const override = SEO_OVERRIDES[slug];
  try {
    const data = await client.queries.serviceCategory({
      relativePath: `${category}.mdx`,
    });
    const sc = data.data.serviceCategory;
    const title =
      override?.title ??
      (sc.title ? `${sc.title} | Ordinacija Božič` : "Storitve | Ordinacija Božič");
    const description =
      override?.description ??
      sc.shortDescription ??
      `${sc.title ?? "Storitve"} – zobozdravstvene storitve ordinacije Božič.`;
    const imageUrl = sc.icon
      ? (sc.icon.startsWith("http") ? sc.icon : `${BASE_URL}${sc.icon}`)
      : undefined;
    return {
      title,
      description,
      alternates: {
        canonical: `/${category}`,
      },
      openGraph: {
        title,
        description,
        url: `${BASE_URL}/${category}`,
        type: "website",
        ...(imageUrl
          ? {
              images: [
                {
                  url: imageUrl,
                  width: 1200,
                  height: 630,
                  alt: sc.title ?? "Storitve",
                },
              ],
            }
          : {}),
      },
    };
  } catch {
    // CMS unreachable at build time — still serve the curated metadata if we
    // have an override for this slug, rather than a generic fallback.
    return {
      title: override?.title ?? "Storitve | Ordinacija Božič",
      ...(override?.description ? { description: override.description } : {}),
      alternates: { canonical: `/${category}` },
    };
  }
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string[] }> }) {
  const { category } = await params;
  const slug = String(category);

  try {
    const serviceCategoryQuery = await client.queries.serviceCategory({
      relativePath: `${category}.mdx`
    });
    const servicesConnection = await client.queries.servicesConnection({
      filter: {
        category: {
          serviceCategory: {
            title: {
              eq: serviceCategoryQuery.data.serviceCategory.title
            }
          }
        }
      }
    });

    const sc = serviceCategoryQuery.data.serviceCategory;

    // Service schema for this category.
    const serviceLd = {
      "@context": "https://schema.org",
      "@type": "MedicalProcedure",
      "name": sc.title,
      "description": sc.shortDescription,
      "url": `${BASE_URL}/${category}`,
      "provider": {
        "@id": `${BASE_URL}/#clinic`,
      },
    };

    // BreadcrumbList: Home › <Category>
    const breadcrumbsLd = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Domov",
          "item": BASE_URL,
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": sc.title ?? "Storitve",
          "item": `${BASE_URL}/${category}`,
        },
      ],
    };

    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsLd) }}
        />
        <ClientCategoryPage
          serviceCategoryQuery={serviceCategoryQuery}
          servicesConnection={servicesConnection}
        ></ClientCategoryPage>
        <FaqSection items={FAQ_BY_CATEGORY[slug] ?? []} />
      </>
    );
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    notFound();
  }
}

// Generate static paths at build time
export async function generateStaticParams() {
  const categories = await client.queries.serviceCategoryConnection();

  const paths =
    categories.data?.serviceCategoryConnection.edges?.map((edge) => ({
      category: edge?.node?._sys.filename
    })) || [];

  return paths;
}
