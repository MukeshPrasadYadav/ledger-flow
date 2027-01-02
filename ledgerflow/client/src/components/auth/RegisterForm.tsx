
import { useState } from "react";
import { useFormik } from "formik";
import { z } from "zod";

import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  User,
  Phone,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { AuthService } from "../../app/services/AuthService";

// ===============================
// VALIDATION SCHEMA
// ===============================

const registerSchema = z
  .object({
    firstName: z
      .string()
      .trim()
      .min(1, "First name is required"),

    middleName: z
      .string()
      .trim()
      .optional()
      .or(z.literal("")),

    lastName: z
      .string()
      .trim()
      .min(1, "Last name is required"),

    email: z
      .string()
      .trim()
      .email("Enter a valid email address"),

    phone: z
      .string()
      .regex(/^\+?[0-9]{10,15}$/, "Enter a valid phone number"),

    password: z
      .string()
      .min(8, "Password must be at least 8 characters"),

    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

// ===============================
// TYPES
// ===============================

export interface RegisterFormValues {
      firstName: string;
      middleName:  string;
      lastName: string;
      email: string;
      phone: string;
      password: string;
      confirmPassword: string;
}

interface RegisterFormProps {
  onSubmit: (values: RegisterFormValues) => Promise<void> | void;
  onLoginClick?: () => void;
}

// ===============================
// REGISTER COMPONENT
// ===============================

const RegisterForm = ({
  onSubmit,
  onLoginClick,
}: RegisterFormProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitError, setSubmitError] = useState("");

    const navigate = useNavigate();

  // ===============================
  // FORMIK
  // ===============================

  const formik = useFormik<RegisterFormValues>({
    initialValues: {
      firstName: "",
      middleName: "",
      lastName: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
    },

    validate: (values) => {
      const result = registerSchema.safeParse(values);

      if (result.success) return {};

      const errors: Record<string, string> = {};

      result.error.issues.forEach((issue) => {
        const field = issue.path[0];
        if (typeof field === "string" && !errors[field]) {
          errors[field] = issue.message;
        }
      });

      return errors;
    },
    

    onSubmit: async (values, { setSubmitting }) => {
      setSubmitError("");

      try {
        const payload: RegisterFormValues = {
          ...values,
          firstName: values.firstName.trim(),
          middleName: values.middleName.trim(),
          lastName: values.lastName.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
        };


       // const res  = await api.post("/users/user/register",payload)
        // const res = await axios.post("http://localhost:8080/users/user/register",payload)

        const res = await AuthService.registerUser(payload);
        if (!res.success) {
          setSubmitError(res.error?.message || res.message || "Registration failed.");
          return;
        }

        await onSubmit(payload);
        navigate("/login");
      } catch (error: unknown) {
        console.error("Registration failed:", error);
        if (axios.isAxiosError<{ message?: string }>(error)) {
          setSubmitError(
            error.response?.data?.message ||
              error.message ||
              "Registration failed. Please try again."
          );
        } else {
          setSubmitError(
            error instanceof Error
              ? error.message
              : "Registration failed. Please try again."
          );
        }
      } finally {
        setSubmitting(false);
      }
    },
  });

  // ===============================
  // INPUT STYLING
  // ===============================

  const inputClass = (field: keyof RegisterFormValues) =>
    `w-full rounded-lg border bg-white py-3 pl-11 pr-4 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-primary focus:ring-4 focus:ring-blue-100 ${
      formik.touched[field] && formik.errors[field]
        ? "border-red-400"
        : "border-slate-200"
    }`;

  // ===============================
  // ERROR MESSAGE
  // ===============================

  const fieldError = (field: keyof RegisterFormValues) => {
    const error = formik.touched[field] && formik.errors[field];

    if (!error) return null;

    return (
      <p className="mt-1 text-xs text-red-500">
        {error}
      </p>
    );
  };



  // ===============================
  // UI
  // ===============================

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">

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
              Take control of your financial future.
            </h1>

            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
              Manage your accounts, track transactions and
              experience transparent financial management
              with LedgerFlow.
            </p>

          </div>

          <div className="relative z-10 border-t border-slate-700 pt-6">

            <p className="text-xs text-slate-500">
              © 2026 LedgerFlow. All rights reserved.
            </p>

          </div>

        </div>

        {/* RIGHT REGISTER FORM */}

        <div className="flex items-center justify-center px-6 py-10 sm:px-10">

          <div className="w-full max-w-md">

            {/* HEADER */}

            <div className="mb-8">

              <div className="mb-5 flex items-center gap-2 md:hidden">

                <Wallet className="text-primary" size={28} />

                <span className="text-xl font-bold text-text-primary">
                  LedgerFlow
                </span>

              </div>

              <p className="mb-2 text-sm font-semibold text-primary">
                GET STARTED
              </p>

              <h2 className="text-3xl font-bold tracking-tight text-text-primary">
                Create your account
              </h2>

              <p className="mt-2 text-sm text-text-secondary">
                Start managing your finances with confidence.
              </p>

            </div>

            {/* FORM */}

            <form
              onSubmit={formik.handleSubmit}
              noValidate
              className="space-y-4"
            >

              {/* FIRST NAME */}

              <div>

                <label className="mb-2 block text-sm font-medium text-text-primary">
                  First name <span className="text-red-500">*</span>
                </label>

                <div className="relative">

                  <User className="absolute left-3.5 top-3.5 text-slate-400" size={18} />

                  <input
                    name="firstName"
                    placeholder="John"
                    autoComplete="given-name"
                    className={inputClass("firstName")}
                    value={formik.values.firstName}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />

                </div>

                {fieldError("firstName")}

              </div>

              {/* MIDDLE NAME */}

              <div>

                <label className="mb-2 block text-sm font-medium text-text-primary">
                  Middle name <span className="text-text-muted">(Optional)</span>
                </label>

                <div className="relative">

                  <User className="absolute left-3.5 top-3.5 text-slate-400" size={18} />

                  <input
                    name="middleName"
                    placeholder="Michael"
                    autoComplete="additional-name"
                    className={inputClass("middleName")}
                    value={formik.values.middleName}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />

                </div>

                {fieldError("middleName")}

              </div>

              {/* LAST NAME */}

              <div>

                <label className="mb-2 block text-sm font-medium text-text-primary">
                  Last name <span className="text-red-500">*</span>
                </label>

                <div className="relative">

                  <User className="absolute left-3.5 top-3.5 text-slate-400" size={18} />

                  <input
                    name="lastName"
                    placeholder="Doe"
                    autoComplete="family-name"
                    className={inputClass("lastName")}
                    value={formik.values.lastName}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />

                </div>

                {fieldError("lastName")}

              </div>

              {/* EMAIL */}

              <div>

                <label className="mb-2 block text-sm font-medium text-text-primary">
                  Email address
                </label>

                <div className="relative">

                  <Mail className="absolute left-3.5 top-3.5 text-slate-400" size={18} />

                  <input
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    className={inputClass("email")}
                    value={formik.values.email}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />

                </div>

                {fieldError("email")}

              </div>

              {/* PHONE */}

              <div>

                <label className="mb-2 block text-sm font-medium text-text-primary">
                  Phone number
                </label>

                <div className="relative">

                  <Phone className="absolute left-3.5 top-3.5 text-slate-400" size={18} />

                  <input
                    name="phone"
                    type="tel"
                    placeholder="9876543210"
                    autoComplete="tel"
                    className={inputClass("phone")}
                    value={formik.values.phone}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />

                </div>

                {fieldError("phone")}

              </div>

              {/* PASSWORD */}

              <div>

                <label className="mb-2 block text-sm font-medium text-text-primary">
                  Password
                </label>

                <div className="relative">

                  <LockKeyhole className="absolute left-3.5 top-3.5 text-slate-400" size={18} />

                  <input
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Minimum 8 characters"
                    autoComplete="new-password"
                    className={`${inputClass("password")} pr-12`}
                    value={formik.values.password}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-700"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>

                </div>

                {fieldError("password")}

              </div>

              {/* CONFIRM PASSWORD */}

              <div>

                <label className="mb-2 block text-sm font-medium text-text-primary">
                  Confirm password
                </label>

                <div className="relative">

                  <LockKeyhole className="absolute left-3.5 top-3.5 text-slate-400" size={18} />

                  <input
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Re-enter your password"
                    autoComplete="new-password"
                    className={`${inputClass("confirmPassword")} pr-12`}
                    value={formik.values.confirmPassword}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-700"
                    aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                  >
                    {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>

                </div>

                {fieldError("confirmPassword")}

              </div>

              {/* SUBMIT ERROR */}

              {submitError && (
                <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600">
                  {submitError}
                </div>
              )}

              {/* CREATE ACCOUNT BUTTON */}

              <button
                type="submit"
                disabled={formik.isSubmitting}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-3.5 text-sm font-semibold text-white transition-all hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60"
              >

                {formik.isSubmitting
                  ? "Creating account..."
                  : "Create Account"}

                {!formik.isSubmitting && <ArrowRight size={18} />}

              </button>

            </form>

            {/* LOGIN LINK */}

            <div className="mt-7 text-center text-sm text-text-secondary">

              Already have an account?{" "}

              <button
                type="button"
                onClick={onLoginClick}
                className="font-semibold text-primary hover:text-primary-dark"
              >
                Sign in
              </button>

            </div>

            {/* SECURITY MESSAGE */}

            <div className="mt-8 flex items-center justify-center gap-2 text-xs text-text-muted">

              <ShieldCheck size={15} />

              Your information is protected.

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default RegisterForm;
