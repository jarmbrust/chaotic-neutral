export default function Dnd() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <div className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <h1 className="text-5xl font-extrabold text-center sm:text-left">
          Welcome to the Realm of Oosular!
        </h1>
        <p className="text-2xl text-center sm:text-left max-w-[600px]">
          I am starting up a new campaign for Dungeons & Dragons 5th Edition!  I am tentatively planning to start 
          sometime around early November 2025 (depending on interest and scheduling).</p>
        <p className="text-2xl text-center sm:text-left max-w-[600px]">
          This campaign will be designed for the 5th edition Dungeons & Dragons 2024 ruleset and will take place in the world of Oosular,
          a homebrew setting that I originally created many years ago.
          ...Although I no longer have my original notes (such as they were), so I will be rebuilding it from scratch anyway.
        </p>
        <p className="text-2xl text-center sm:text-left max-w-[600px]">
          If you are interested in finding out more about this campaign and possibly joining, 
          please reach out to me via email at&nbsp;
          <a className="font-bold text-cyan-600" href="mailto:anonomus.stipend273@passmail.net">my email alias</a>.
          It will forward to my real email address, but it helps me filter out spam.
        </p>
      </div>
    </div>
  );
}