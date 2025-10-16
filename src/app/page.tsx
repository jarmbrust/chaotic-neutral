export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] gap-8">
      <div className="flex flex-col gap-16 row-start-2 items-center sm:items-start">
        <h1 className="text-5xl font-extrabold text-center sm:text-left">
          Welcome to my gaming portal!
        </h1>
        <p className="text-2xl text-center sm:text-left max-w-[600px]">
          My name is James, and I have played or GMed tabletop RPGs off and on since the late 1980s.  This site is the
          personal portal for my gaming interests.
        </p>
        <p className="text-2xl text-center sm:text-left max-w-[600px]">
          I am currently planning a Dungeons & Dragons 5th edition campaign with the intent to start sometime around
          early November 2025 (depending on interest and scheduling).
          See the <a className="font-bold text-cyan-600" href="/dnd">DnD Campaign</a> page for more details.
        </p>
      </div>
      {/* <footer className="row-start-3 flex gap-[24px] flex-wrap items-left justify-start">
        <p className="text-lg">
          &copy; {new Date().getFullYear()} Oosular. All rights reserved.
        </p>
      </footer> */}
    </div>
  );
}
