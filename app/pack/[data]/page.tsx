import Link from "next/link";
import PackView from "@/components/PackView";
import { decodePack } from "@/lib/share";

/**
 * Read-only shared pack. The pack travels inside the URL (compressed,
 * see lib/share.ts) so sharing needs no database and no account.
 */
export default async function SharedPackPage({
  params,
}: {
  params: Promise<{ data: string }>;
}) {
  const { data } = await params;
  const pack = decodePack(decodeURIComponent(data));

  return (
    <main className="wrap share-page">
      <header className="site-header screen-only">
        <Link className="logo" href="/">
          Board<em>Ready</em>
        </Link>
        <p className="header-note">A shared lesson pack — free to print and teach</p>
      </header>

      {pack ? (
        <>
          <p className="section-sub screen-only">
            Someone shared this lesson pack with you. Flip the boards, print the
            worksheet + quiz, or <Link href="/">make your own pack</Link> for
            tomorrow&apos;s class.
          </p>
          <PackView initialPack={pack} editable={false} />
        </>
      ) : (
        <div className="not-found screen-only">
          <h1>This chalk got smudged</h1>
          <p>
            The share link looks incomplete or damaged. Ask the sender to copy it
            again, or <Link href="/">make a fresh lesson pack</Link> in under a
            minute.
          </p>
        </div>
      )}
    </main>
  );
}
