import { useState } from "react";
import { Link } from "react-router-dom";
import { Lock, Mail, SquareKanban, User } from "lucide-react";
import Input from "@/components/common/Input";
import Button from "@/components/common/Button";
import AuthLayout from "@/components/layout/AuthLayout";
import { useAuth } from "@/hooks/useAuth";
import { ROUTE_PATHS } from "@/constants/routePaths";

/* ════ ▶ REGISTER PAGE ════ */

const Register = () => {
  const { register, isRegistering, registerError } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleSubmit = (event) => {
    event.preventDefault();
    register(form);
  };

  const updateField = (field) => (event) =>
    setForm((prev) => ({ ...prev, [field]: event.target.value }));

  return (
    <AuthLayout>
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="mb-4 flex size-11 items-center justify-center rounded-xl bg-(--color-accent-soft) text-(--color-accent) lg:hidden">
            <SquareKanban className="size-5" strokeWidth={2.25} />
          </div>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-(--color-text)">
            Create your board
          </h1>
          <p className="mt-1.5 text-sm text-(--color-text-muted) lg:hidden">
            One account, one board — start organizing your tasks in under a minute.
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
            label="Name"
            name="name"
            icon={User}
            placeholder="Koushik Mondal"
            value={form.name}
            onChange={updateField("name")}
            required
          />
          <Input
            label="Email"
            type="email"
            name="email"
            icon={Mail}
            placeholder="you@example.com"
            value={form.email}
            onChange={updateField("email")}
            required
          />
          <Input
            label="Password"
            type="password"
            name="password"
            icon={Lock}
            placeholder="At least 6 characters"
            value={form.password}
            onChange={updateField("password")}
            minLength={6}
            required
          />

          {registerError && <p className="text-xs text-(--color-danger)">{registerError}</p>}

          <Button type="submit" isLoading={isRegistering} className="mt-1 w-full">
            Create account
          </Button>

          <p className="text-center text-[11px] leading-relaxed text-(--color-text-faint)">
            You'll land straight on your board — nothing else to set up first.
          </p>
        </form>

        <p className="mt-5 text-center text-sm text-(--color-text-muted)">
          Already have an account?{" "}
          <Link to={ROUTE_PATHS.LOGIN} className="font-medium text-(--color-accent) hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
};

export default Register;
