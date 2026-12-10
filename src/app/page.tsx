import { DashBoard } from "@/components/Home/DashBoard/DashBoard";
import { getPortfolioData } from "@/lib/portfolio-store";

export default async function HomePage() {
  const data = await getPortfolioData();
  return <DashBoard data={data} />;
}
