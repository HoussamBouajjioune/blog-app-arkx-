import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const signUpSchema = z.object({
  username: z.string().min(3, { message: "Username must be at least 3 characters" }),
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }),
});

const SignUpForm = ({ setUser, toggleForm }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(signUpSchema),
  });

  const onSubmit = (data) => {
    // Simulate sign-up success
    setUser({ username: data.username, email: data.email });
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white shadow-lg rounded-2xl p-6 max-w-md w-full"
    >
      <h2 className="text-xl font-bold mb-4 text-center">Sign Up</h2>

      <input
        type="text"
        placeholder="Username"
        {...register("username")}
        className="border rounded-lg p-2 w-full mb-2"
      />
      {errors.username && <p className="text-red-500 mb-2">{errors.username.message}</p>}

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
        className="bg-green-500 text-white px-4 py-2 rounded-lg w-full hover:bg-green-600 transition"
      >
        Sign Up
      </button>

      <p className="text-center mt-3">
        Already have an account?{" "}
        <span className="text-blue-500 cursor-pointer" onClick={toggleForm}>
          Login
        </span>
      </p>
    </form>
  );
};

export default SignUpForm;
