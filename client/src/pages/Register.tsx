import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { useNavigate, Link } from "react-router-dom";
import { apiFetch, ApiError } from "../lib/api";
import { Heading } from "../components/ui/Heading";
import { Text } from "../components/ui/Text";
import { Card } from "../components/ui/Card";
import { FormField } from "../components/ui/FormField";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";

const registerSchema = z.object({
  email: z.string().email(),
  name: z.string().min(1, "Name is required"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

type RegisterForm = z.infer<typeof registerSchema>;

export function Register() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterForm>({ resolver: zodResolver(registerSchema) });

  const mutation = useMutation({
    mutationFn: (data: RegisterForm) => apiFetch("/auth/register", { method: "POST", body: data }),
    onSuccess: () => navigate("/login"),
  });

  return (
    <div className="max-w-sm mx-auto">
      <Heading level={1} className="mb-4">Sign Up</Heading>

      <Card>
        <form onSubmit={handleSubmit((data) => mutation.mutate(data))} className="space-y-4">
          <FormField label="Name" error={errors.name?.message} required>
            <Input {...register("name")} />
          </FormField>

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
            {mutation.isPending ? "Creating account..." : "Sign Up"}
          </Button>
        </form>
      </Card>

      <Text variant="secondary" size="small" className="mt-4">
        Already have an account? <Link to="/login" className="text-action-primary hover:underline">Log in</Link>
      </Text>
    </div>
  );
}
