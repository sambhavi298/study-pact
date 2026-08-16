import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate, Link } from "react-router-dom";
import { apiFetch, ApiError } from "../lib/api";
import { useAuth } from "../context/AuthContext";
import { Heading } from "../components/ui/Heading";
import { Text } from "../components/ui/Text";
import { Card } from "../components/ui/Card";
import { FormField } from "../components/ui/FormField";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1, "Password is required"),
});

type LoginForm = z.infer<typeof loginSchema>;

export function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const queryClient = useQueryClient();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({ resolver: zodResolver(loginSchema) });

  const mutation = useMutation({
    mutationFn: (data: LoginForm) =>
      apiFetch<{ token: string }>("/auth/login", { method: "POST", body: data }),
    onSuccess: (data) => {
      login(data.token);
      // Clear any stale cached user data from a previous session before navigating.
      queryClient.invalidateQueries({ queryKey: ["currentUser"] });
      navigate("/profile");
    },
  });

  return (
    <div className="max-w-sm mx-auto">
      <Heading level={1} className="mb-4">Log In</Heading>

      <Card>
        <form onSubmit={handleSubmit((data) => mutation.mutate(data))} className="space-y-4">
          <FormField label="Email" error={errors.email?.message} required>
            <Input type="email" {...register("email")} />
          </FormField>

          <FormField label="Password" error={errors.password?.message} required>
            <Input type="password" {...register("password")} />
          </FormField>

          {mutation.isError && (
            <Text size="small" className="text-error">
              {mutation.error instanceof ApiError ? mutation.error.message : "Something went wrong"}
            </Text>
          )}

          <Button type="submit" isLoading={mutation.isPending} className="w-full">
            {mutation.isPending ? "Logging in..." : "Log In"}
          </Button>
        </form>
      </Card>

      <Text variant="secondary" size="small" className="mt-4">
        Don't have an account? <Link to="/register" className="text-action-primary hover:underline">Sign up</Link>
      </Text>
    </div>
  );
}
