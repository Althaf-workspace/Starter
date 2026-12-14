import { useCallback, useEffect, useRef, useState } from "react";
import BlurText from "@/components/BlurText";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getHello } from "@/lib/api";

export default function App() {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const requestController = useRef<AbortController | null>(null);

  const loadGreeting = useCallback(async () => {
    requestController.current?.abort();
    const controller = new AbortController();
    requestController.current = controller;
    setIsLoading(true);
    setError("");

    try {
      const result = await getHello(controller.signal);
      if (!controller.signal.aborted) setMessage(result.message);
    } catch (cause: unknown) {
      if (!controller.signal.aborted) {
        setError(cause instanceof Error ? cause.message : "The API request failed.");
      }
    } finally {
      if (!controller.signal.aborted) setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadGreeting();
    return () => requestController.current?.abort();
  }, [loadGreeting]);

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,#dbeafe,transparent_45%)] dark:bg-[radial-gradient(circle_at_top_left,#172554,transparent_45%)]">
      <main className="mx-auto flex min-h-screen max-w-4xl flex-col justify-center gap-8 px-6 py-16">
        <div className="w-fit rounded-full border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
          Single deployment starter
        </div>

        <header className="space-y-4">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            One container. Full stack.
          </h1>
          <BlurText
            text="Async FastAPI, React Bits, shadcn/ui, and Tailwind CSS."
            className="text-lg text-muted-foreground"
            delay={80}
          />
        </header>

        <Card className="w-full max-w-xl">
          <CardHeader>
            <CardTitle>Async API example</CardTitle>
            <CardDescription>
              The browser requests the FastAPI route at <code>/api/hello</code>.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-lg border bg-muted/40 p-4" role="status" aria-live="polite">
              {isLoading ? "Loading..." : error || message}
            </div>
          </CardContent>
          <CardFooter className="justify-between gap-4">
            <Button onClick={() => void loadGreeting()} disabled={isLoading}>
              Refresh response
            </Button>
            <span className="text-xs text-muted-foreground">GET /api/hello</span>
          </CardFooter>
        </Card>
      </main>
    </div>
  );
}
