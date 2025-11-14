export default function Detect() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        {/*}
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        */}
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="w-full text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50 text-center sm:text-left">
          Paste your email or link below to analyze for phishing threats.
        </h1>
        <textarea
          className="mt-8 w-full h-48 p-4 border rounded-lg border-zinc-300 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-900 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Paste contents here..."
        />
          
        </div>
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          <a
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
            href=""
            target="_blank"
            rel="noopener noreferrer"
          >
            
            Enter
          </a>
        </div>
      </main>
    </div>
  );
}
