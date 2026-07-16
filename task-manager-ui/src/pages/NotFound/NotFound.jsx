import { Link } from "react-router-dom";
import { Compass } from "lucide-react";
import Button from "@/components/common/Button";
import { ROUTE_PATHS } from "@/constants/routePaths";

/* ════ ▶ NOT FOUND PAGE ════ */

const NotFound = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <div className="flex size-14 items-center justify-center rounded-2xl bg-(--color-accent-soft) text-(--color-accent)">
        <Compass className="size-6" />
      </div>
      <div>
        <h1 className="font-display text-2xl font-semibold text-(--color-text)">
          Nothing here
        </h1>
        <p className="mt-1 text-sm text-(--color-text-muted)">
          This page doesn't exist, or was moved.
        </p>
      </div>
      <Link to={ROUTE_PATHS.HOME}>
        <Button variant="secondary">Back to safety</Button>
      </Link>
    </div>
  );
};

export default NotFound;
