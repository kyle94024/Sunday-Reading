import { Archivo_Black, Space_Grotesk } from "next/font/google";
import { getDraftData } from "../data";
import { DraftBar } from "../DraftBar";
import { NewsFam } from "../fam-news/NewsFam";
import "../zf/zf.css";
import "../fam-news/newsfam.css";

const archivo = Archivo_Black({ weight: "400", subsets: ["latin"], variable: "--font-archivo" });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk" });

export const revalidate = 86400; // daily — drafts are reference pages; admin edits revalidate on demand
export const metadata = { title: "Draft · Evening Edition" };

export default async function TabloidPage() {
  const data = await getDraftData();
  return (
    <div className={`${archivo.variable} ${grotesk.variable}`}>
      <NewsFam theme="evening" {...data} />
      <DraftBar />
    </div>
  );
}
