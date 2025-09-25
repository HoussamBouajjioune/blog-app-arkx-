import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const loginSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }),
});

const LoginForm = ({ setUser, toggleForm }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (data) => {
    // Simulate login success
    setUser({ email: data.email, username: data.email.split("@")[0] });
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white shadow-lg rounded-2xl p-6 max-w-md w-full"
    >
      <h2 className="text-xl font-bold mb-4 text-center">Login</h2>

      <input
        type="email"
        placeholder="Email"
        {...register("email")}
        className="border rounded-lg p-2 w-full mb-2"
      />
      {errors.email && <p className="text-red-500 mb-2">{errors.email.message}</p>}

      <input
        type="password"
        placeholder="Password"
        {...register("password")}
        className="border rounded-lg p-2 w-full mb-2"
      />
      {errors.password && <p className="text-red-500 mb-2">{errors.password.message}</p>}

      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded-lg w-full hover:bg-blue-600 transition"
      >
        Login
      </button>

      <p className="text-center mt-3">
        Don't have an account?{" "}
        <span className="text-blue-500 cursor-pointer" onClick={toggleForm}>
          Sign Up
        </span>
      </p>
    </form>
  );
};

export default LoginForm;
