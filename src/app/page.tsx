const selectedProjects = [
  "Placeholder project 1",
  "Placeholder project 2",
  "Placeholder project 3",
  "Placeholder project 4",
  "Placeholder project 5",
];

export default function Home() {
  return (
    <div className="container mx-auto flex min-h-screen max-w-4xl items-center px-4 py-16">
      <div className="grid w-full grid-cols-1 gap-12 md:grid-cols-2 md:items-stretch md:gap-16">
        <header className="flex flex-col items-center justify-center text-center">
          <h1 className="text-2xl font-bold tracking-tighter">readdir.dev</h1>
          <p className="mt-3 text-sm tracking-tight">by Rajika Imal</p>
          <p className="mt-1 text-sm tracking-tight text-muted-foreground">
            Software Engineer
          </p>
        </header>

        <section className="flex flex-col items-center justify-center">
          <h2 className="mb-4 text-sm font-medium tracking-tight text-muted-foreground">
            Selected projects
          </h2>
          <ul className="list-disc space-y-2 pl-5 text-left text-sm tracking-tight">
            {selectedProjects.map((project) => (
              <li key={project}>{project}</li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
