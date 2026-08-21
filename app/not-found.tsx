import Link from "next/link";

export default function NotFound() {
  return (
    <section className="space-y-4 text-sm sm:text-base">
      <p className="text-muted">$ cd /this-page-does-not-exist</p>
      <pre className="whitespace-pre-wrap text-text/90">
        bash: cd: No such file or directory{`\n`}exit code: 1
      </pre>
      <Link
        href="/"
        className="text-cyan underline decoration-line underline-offset-4 hover:text-text focus-visible:text-text"
      >
        $ cd ~
      </Link>
    </section>
  );
}
