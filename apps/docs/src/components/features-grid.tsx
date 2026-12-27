const features = [
  {
    title: '13 ways to export',
    desc: 'Markdown, HTML, JSON, YAML, XML, CSV, DOCX, PDF, SVG, PNG, Mermaid and PlantUML among them.',
    look: 'bg-primary text-primary-foreground sm:col-span-2 lg:row-span-2 min-h-[300px]',
    big: true,
  },
  {
    title: 'Eight tree styles',
    desc: 'VS Code, Material, Unicode, Nerd Font, ASCII, Markdown, JSON and Mermaid.',
    look: 'bg-[#ffd9bf] text-[#4a1c04]',
  },
  {
    title: 'Follows .gitignore',
    desc: 'Skips node_modules, ignored files and your own exclusions.',
    look: 'bg-card text-card-foreground border border-border',
  },
  {
    title: 'Short AI context',
    desc: 'Folds the repository structure into a compact prompt for an AI assistant.',
    look: 'bg-[#1f3a44] text-[#f2f8fa]',
  },
  {
    title: 'Works where you do',
    desc: 'From the terminal, the VS Code explorer menu or a GitHub Action.',
    look: 'bg-[#cfdfe4] text-[#14282f]',
  },
];

export function FeaturesGrid() {
  return (
    <section id="features" className="mx-auto max-w-[1400px] px-4 py-16 sm:px-8">
      <h2 className="max-w-[18ch] text-3xl font-bold tracking-[-0.03em] sm:text-5xl">
        One scan, every format your team needs
      </h2>
      <ul className="mt-10 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => (
          <li key={feature.title} className={`flex flex-col justify-end rounded-[20px] p-6 ${feature.look}`}>
            <h3 className={feature.big ? 'text-3xl font-bold tracking-tight sm:text-4xl' : 'mt-14 text-xl font-bold'}>
              {feature.title}
            </h3>
            <p className={feature.big ? 'mt-3 max-w-[40ch] text-lg' : 'mt-2 leading-relaxed'}>{feature.desc}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
