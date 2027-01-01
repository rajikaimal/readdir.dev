const desktopScene = [
  "        *                    .                         *                 .",
  "                 .                                  .",
  "",
  "",
  "",
  "",
  "     /\\                                                                    /\\",
  "    /||\\                                                                  /||\\",
  "   /_||_\\                                                                /_||_\\",
  "  |      |                                                              |      |",
  "  |  ()  |                                                              |  ()  |",
  "   |____|                                                                |____|",
  "  /______\\                                                              /______\\",
  "     /\\                                                                    /\\",
  "    /  \\                                                                  /  \\",
  "  ______                                                                ______",
  ".'      '.                                                            .'      '.",
  "|  EARTH  |                                                            |  MARS  |",
  "'.______.'                                                            '.______.'",
  "==========                                                            ==========",
];

const desktopTrail = [
  "",
  "",
  "                      .----------------------------------.",
  "                _.-''                                   ''-._",
  "            _.-'                                               '-._",
  "            .'                                                   '.",
  "            /                                                       \\",
  "            |                                                       |",
  "            |                                                       |",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
];

const phoneScene = [
  "  *        .        *",
  "",
  "",
  "",
  " /\\                  /\\",
  "/||\\                /||\\",
  "|  |                |  |",
  "|__|                |__|",
  "/  \\                /  \\",
  "EARTH               MARS",
];

const phoneTrail = [
  "",
  "      .----------.",
  "   .-'            '-.",
  "     /            \\",
  "     |            |",
  "     |            |",
  "",
  "",
  "",
  "",
];

function AsciiLayer({
  lines,
  className,
}: {
  lines: string[];
  className: string;
}) {
  return (
    <pre
      aria-hidden="true"
      className={`m-0 font-mono leading-none ${className}`}
    >
      {lines.join("\n")}
    </pre>
  );
}

function TransferArt({
  scene,
  trail,
  className,
}: {
  scene: string[];
  trail: string[];
  className: string;
}) {
  return (
    <div className={`relative mx-auto w-fit ${className}`}>
      <AsciiLayer lines={scene} className="text-foreground" />
      <AsciiLayer
        lines={trail}
        className="absolute inset-0 text-black dark:text-white"
      />
    </div>
  );
}

export function MarsTransfer() {
  return (
    <figure className="w-full overflow-x-auto px-3 pb-4 pt-8">
      <figcaption className="sr-only">
        A rocket leaving Earth and landing on Mars, with the orbital path drawn
        as a trail.
      </figcaption>
      <TransferArt
        scene={phoneScene}
        trail={phoneTrail}
        className="text-[11px] md:hidden"
      />
      <TransferArt
        scene={desktopScene}
        trail={desktopTrail}
        className="hidden text-[11px] md:block lg:text-xs"
      />
    </figure>
  );
}
