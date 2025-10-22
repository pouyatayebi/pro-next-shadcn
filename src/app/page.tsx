// Example home page showcasing shadcn/ui components.
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-3xl p-6">
      <Card>
        <CardHeader>
          <CardTitle>Starter Ready</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            You are running a professional Next.js starter with TypeScript, Tailwind, and shadcn/ui.
          </p>
          <Button>Primary Action</Button>
        </CardContent>
      </Card>
    </main>
  );
}
