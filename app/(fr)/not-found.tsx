import Link from "next/link";
import { fr } from "@/content/fr";

export default function NotFound() {
  const { title, text, back } = fr.ui.notFound;
  return (
    <div className="wrap page-head">
      <h1>{title}</h1>
      <p className="lede">{text}</p>
      <Link href="/" className="button">{back}</Link>
    </div>
  );
}
