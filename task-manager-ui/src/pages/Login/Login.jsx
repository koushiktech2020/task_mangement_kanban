import { useState } from "react";
import { Link } from "react-router-dom";
import { Lock, Mail, SquareKanban } from "lucide-react";
import Input from "@/components/common/Input";
import Button from "@/components/common/Button";
import AuthLayout from "@/components/layout/AuthLayout";
import { useAuth } from "@/hooks/useAuth";
import { ROUTE_PATHS } from "@/constants/routePaths";

/* ════ ▶ LOGIN PAGE ════ */

const Login = () => {
  const { login, isLoggingIn, loginError } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleSubmit = (event) => {
    event.preventDefault();
    login(form);
  };

  return (
    <AuthLayout>
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="mb-4 flex size-11 items-center justify-center rounded-xl bg-(--color-accent-soft) text-(--color-accent) lg:hidden">
            <SquareKanban className="size-5" strokeWidth={2.25} />
          </div>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-(--color-text)">
            Welcome back
          </h1>
          <p className="mt-1.5 text-sm text-(--color-text-muted) lg:hidden">
            Sign in to get back to your board — your tasks are right where you left them.
          </p>
          <p className="mt-1.5 hidden font-mono text-xs text-(--color-text-faint) lg:block">
            {"// plan · drag · ship"}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4 rounded-2xl border border-(--color-border) bg-(--color-surface) p-6 shadow-panel"
        >
          <Input
            label="Email"
            type="email"
            name="email"
            icon={Mail}
            placeholder="you@example.com"
            value={form.email}
            onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
            required
          />
          <Input
            label="Password"
            type="password"
            name="password"
            icon={Lock}
            placeholder="••••••••"
            value={form.password}
            onChange={(event) => setForm((prev) => ({ ...prev, password: event.target.value }))}
            required
          />

          {loginError && <p className="text-xs text-(--color-danger)">{loginError}</p>}

          <Button type="submit" isLoading={isLoggingIn} className="mt-1 w-full">
            Sign in
          </Button>
        </form>

        <p className="mt-5 text-center text-sm text-(--color-text-muted)">
          New here?{" "}
          <Link to={ROUTE_PATHS.REGISTER} className="font-medium text-(--color-accent) hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
};

export default Login;
