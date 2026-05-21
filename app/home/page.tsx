import { HomeScreen } from "@/features/home/components/HomeScreen";

interface HomeAliasPageProps {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}

export default async function HomeAliasPage({ searchParams }: HomeAliasPageProps) {
  const params = (await searchParams) ?? {};
  const templateParam = params.template;
  const initialTemplate = Array.isArray(templateParam) ? templateParam[0] : templateParam;
  return <HomeScreen initialTemplate={initialTemplate} />;
}
