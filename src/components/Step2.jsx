import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";

const schema = z
  .object({
    email: z.string().email("Invalid email"),
    password: z.string().min(8, "Minimum 8 characters"),
    confirmPassword: z.string()
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords must match",
    path: ["confirmPassword"]
  });

function Step2({ next, back, defaultValues }) {
  const [show, setShow] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid }
  } = useForm({
    resolver: zodResolver(schema),
    mode: "onChange",
    defaultValues
  });

  return (
    <form onSubmit={handleSubmit(next)} className="form">
      <input placeholder="Email" {...register("email")} />
      <p className="error">{errors.email?.message}</p>

      <div className="password-box">
        <input
          type={show ? "text" : "password"}
          placeholder="Password"
          {...register("password")}
        />
        <span onClick={() => setShow(!show)}>👁</span>
      </div>
      <p className="error">{errors.password?.message}</p>

      <input
        type={show ? "text" : "password"}
        placeholder="Confirm Password"
        {...register("confirmPassword")}
      />
      <p className="error">{errors.confirmPassword?.message}</p>

      <div className="btn-row">
        <button type="button" onClick={back}>Back</button>
        <button disabled={!isValid}>Next</button>
      </div>
    </form>
  );
}

export default Step2;