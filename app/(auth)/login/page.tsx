import { redirect } from "next/navigation";
import styles from "./page.module.css";

export const metadata = {
  title: "Login",
  description: "Login page for the application",
};

export default function LoginPage() {
  const handleLoginSubmit = async (formData: FormData) => {
    "use server";
    console.log("Form Data:", formData.get("email"), formData.get("password"));
    redirect("/signup");
  };
  return (
    <div
      className={`d-flex mb-3 p-4 border-1 rounded shadow-xl max-w-md mx-auto mt-50 ${styles.loginCard}`}
    >
      <h1 className="text-3xl font-bold mb-4">Login</h1>
      <form action={handleLoginSubmit}>
        <div className="mb-3">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            required
            className="p-2 border w-full mb-3"
          />
        </div>
        <div>
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            required
            className="p-2 border w-full"
          />
        </div>
        <button
          type="submit"
          className="border p-2 w-full mt-10 cursor-pointer bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Login
        </button>
      </form>
    </div>
  );
}
