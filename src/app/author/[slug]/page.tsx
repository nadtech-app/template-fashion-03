import { AuthorView } from "@/components/sites/gearbuff/views";

export const dynamicParams = false;
export const generateStaticParams = () => [{ slug: "gearbuff-90r.html" }];
export const metadata = { title: "GearBuff - Tác giả" };

export default function Author() {
  return <AuthorView />;
}
