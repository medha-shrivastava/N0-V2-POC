import { APP_ROUTES } from "@/lib/constants";

export default function NotFound() {
  return (
    <div className="p-8">
      <h2 className="text-xl font-semibold">Not Found</h2>
      <p className="text-sm text-muted-foreground">Route does not exist. Try {APP_ROUTES.HOME}</p>
    </div>
  );
}
