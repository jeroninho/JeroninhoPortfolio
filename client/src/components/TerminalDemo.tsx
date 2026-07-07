// @ts-ignore
import { Terminal } from "../../../components/ui/terminal";

export function TerminalDemo() {
  return (
    <section className="w-full py-10 md:py-20">
      <Terminal
        commands={[
          "cd social-meta-collector",
          "pnpm install",
          "pnpm --filter @workspace/db run push",
          "pnpm --filter @workspace/api-server run dev",
        ]}
        outputs={{
          0: [
            "✔ Changed directory to social-meta-collector",
          ],
          1: [
            "Packages: +584",
            "Done in 4.8s",
          ],
          2: [
            "✔ Database schema synchronized.",
          ],
          3: [
            "▲ API Server",
            "✓ Ready in 1.2s",
            "Listening on http://localhost:3001",
          ],
        }}
        typingSpeed={45}
        delayBetweenCommands={1000}
      />
    </section>
  );
}
