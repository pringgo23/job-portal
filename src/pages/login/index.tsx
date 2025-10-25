import TextInput from "../../components/Atoms/TextInput/TextInput";
import TextInputPassword from "../../components/Atoms/TextInputPassword/TextInputPassword";
import Button from "../../components/Atoms/Button/Button";
import { useForm } from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import { z } from "zod";

interface FormData {
    username: string;
    password: string;
}

const Auth = () => {
  const schema = z.object({
    username: z.string().min(1, "Username is required"),
    password: z.string().min(6, "Password must be at least 6 characters"),
  })

  const {
    register,
    handleSubmit,
    formState: { errors},
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (e: FormData) => {
    // TODO: panggil API autentikasi di sini
    console.log(e, 'ini apa');
  };

  return (
    <div className="flex h-screen w-full items-center justify-center bg-neutral-100">
      <div className="relative mx-0 flex h-full w-full max-w-md items-center justify-center gap-12 rounded-none p-10 lg:mx-32 lg:h-2/3 lg:rounded-3xl 2xl:mx-64 2xl:my-64">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="w-full space-y-6 bg-white p-8 rounded-lg shadow-md"
        >
          <h2 className="text-2xl font-semibold text-center">Login</h2>
          <div>
            <TextInput
              placeholder="Username..."
              label="Username"
              className="mb-4"
              errors={errors.username?.message}
              {...register("username")}
            />
          </div>

          <div>
            <TextInputPassword
              placeholder="••••••••"
              label="Password"
              required
              className="w-full rounded px-3 py-2 "
              errors={errors.password?.message}
              {...register("password")}
            />
          </div>

          <Button type="submit" isFull className="mt-6">
            Sign in
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Auth;
