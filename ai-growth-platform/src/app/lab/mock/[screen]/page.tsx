import Screen from "./screens";
export default async function Page({ params }: { params: Promise<{ screen: string }> }) {
  const { screen } = await params;
  return <Screen screen={screen} />;
}
