import { useState } from "react";
import { useFormik } from "formik";
import { z } from "zod";
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const loginSchema = z.object({
  identifier: z
    .string()
    .trim()
    .min(1, "Email or phone number is required")
    .refine(
      (value) => {
        const isEmail = z.string().email().safeParse(value).success;
        const isPhone = /^[6-9]\d{9}$/.test(value);
        return isEmail || isPhone;
      },
      "Enter a valid email address or 10-digit phone number"
    ),
  password: z.string().min(1, "Password is required"),
});

export interface LoginPayload {
  email: string;
  password: string;
}

interface LoginFormValues {
  identifier: string;
  password: string;
}

interface LoginFormProps {
  onSubmit?: (values: LoginPayload) => Promise<void> | void;
  onRegisterClick?: () => void;
  onForgotPassword?: () => void;
}

const LoginForm = ({
  onSubmit,
  onRegisterClick,
  onForgotPassword,
}: LoginFormProps) => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const formik = useFormik<LoginFormValues>({
    initialValues: {
      identifier: "",
      password: "",
    },
    validate: (values) => {
      const result = loginSchema.safeParse(values);
      if (result.success) return {};

      const errors: Record<string, string> = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0];
        if (field && !errors[field as string]) {
          errors[field as string] = issue.message;
        }
      }
      return errors;
    },
    onSubmit: async (values, { setSubmitting, setTouched }) => {
      setSubmitError(null);
      setTouched({ identifier: true, password: true });

      const trimmed = values.identifier.trim();
      const isEmail = z.string().email().safeParse(trimmed).success;

      if (!isEmail) {
        setSubmitError("Please sign in with your email address.");
        setSubmitting(false);
        return;
      }

      const payload: LoginPayload = {
        email: trimmed,
        password: values.password,
      };

      try {
        const res = await axios.post(
          "http://localhost:8080/users/user/login",
          payload
        );

        if (res.status === 200) {
          await onSubmit?.(payload);
          navigate("/");
        }
      } catch (error) {
        if (axios.isAxiosError(error)) {
          const serverMessage =
            (error.response?.data as { message?: string } | undefined)?.message;
          setSubmitError(serverMessage || "Invalid email or password.");
        } else {
          setSubmitError("Login failed. Please try again.");
        }
      } finally {
        setSubmitting(false);
      }
    },
  });

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errors = await formik.validateForm();
    if (Object.keys(errors).length > 0) {
      formik.setTouched({ identifier: true, password: true });
      return;
    }
    formik.handleSubmit(e);
  };

  const inputClass = (field: "identifier" | "password") =>
    `w-full rounded-lg border bg-white py-3 pl-11 pr-4 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-primary focus:ring-4 focus:ring-blue-100 ${
      formik.touched[field] && formik.errors[field]
        ? "border-red-400"
        : "border-slate-200"
    }`;

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-2xl border border-border bg-white shadow-xl md:grid-cols-2">
        {/* LEFT BRANDING PANEL */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-sidebar p-10 text-white md:flex">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />

          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-primary p-2.5">
                <Wallet size={25} />
              </div>
              <span className="text-2xl font-bold tracking-tight">
                LedgerFlow
              </span>
            </div>
            <p className="mt-2 text-sm text-slate-400">
              Smarter. Safer. Transparent.
            </p>
          </div>

          <div className="relative z-10 my-12">
            <div className="mb-6 inline-flex rounded-xl bg-blue-500/10 p-4 text-blue-400">
              <ShieldCheck size={38} />
            </div>
            <h1 className="max-w-sm text-4xl font-bold leading-tight">
              Your finances, all in one place.
            </h1>
            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
              Experience smarter financial management. Track your accounts, monitor
              transactions and stay in control of your money.
            </p>
          </div>

          <div className="relative z-10 border-t border-slate-700 pt-6">
            <p className="text-xs text-slate-500">
              © 2026 LedgerFlow. All rights reserved.
            </p>
          </div>
        </div>

        {/* RIGHT LOGIN FORM */}
        <div className="flex items-center justify-center px-6 py-14 sm:px-10">
          <div className="w-full max-w-md">
            <div className="mb-10">
              <div className="mb-5 flex items-center gap-2 md:hidden">
                <Wallet className="text-primary" size={28} />
                <span className="text-xl font-bold text-text-primary">
                  LedgerFlow
                </span>
              </div>

              <p className="mb-2 text-sm font-semibold text-primary">
                WELCOME BACK
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-text-primary">
                Sign in to LedgerFlow
              </h2>
              <p className="mt-2 text-sm text-text-secondary">
                Enter your credentials to access your account.
              </p>
            </div>

            <form onSubmit={handleFormSubmit} noValidate className="space-y-5">
              {submitError && (
                <div
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                >
                  {submitError}
                </div>
              )}

              {/* EMAIL */}
              <div>
                <label
                  htmlFor="identifier"
                  className="mb-2 block text-sm font-medium text-text-primary"
                >
                  Email address
                </label>
                <div className="relative">
                  <Mail
                    className="absolute left-3.5 top-3.5 text-slate-400"
                    size={18}
                  />
                  <input
                    id="identifier"
                    name="identifier"
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="username"
                    className={inputClass("identifier")}
                    value={formik.values.identifier}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />
                </div>
                {formik.touched.identifier && formik.errors.identifier && (
                  <p className="mt-1 text-xs text-red-500">
                    {formik.errors.identifier}
                  </p>
                )}
              </div>

              {/* PASSWORD */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-medium text-text-primary"
                >
                  Password
                </label>
                <div className="relative">
                  <LockKeyhole
                    className="absolute left-3.5 top-3.5 text-slate-400"
                    size={18}
                  />
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    className={`${inputClass("password")} pr-12`}
                    value={formik.values.password}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-700"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {formik.touched.password && formik.errors.password && (
                  <p className="mt-1 text-xs text-red-500">
                    {formik.errors.password}
                  </p>
                )}
              </div>

              {/* FORGOT PASSWORD */}
              <div className="flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onForgotPassword}
                  className="text-sm font-medium text-primary hover:text-primary-dark"
                >
                  Forgot password?
                </button>
              </div>

              {/* SUBMIT */}
              <button
                type="submit"
                disabled={formik.isSubmitting}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-3.5 text-sm font-semibold text-white transition-all hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60"
              >
                {formik.isSubmitting ? (
                  "Signing in..."
                ) : (
                  <>
                    Sign In
                    <ArrowRight size={18} />
                  </>
                )}
              </button>
            </form>

            {/* REGISTER LINK */}
            <div className="mt-8 text-center text-sm text-text-secondary">
              Don&apos;t have an account?{" "}
              <button
                type="button"
                onClick={onRegisterClick}
                className="font-semibold text-primary hover:text-primary-dark"
              >
                Create account
              </button>
            </div>

            <div className="mt-10 flex items-center justify-center gap-2 text-xs text-text-muted">
              <ShieldCheck size={15} />
              Secure access to your financial dashboard.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
