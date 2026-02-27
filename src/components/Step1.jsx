import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const schema = z.object({
  firstName: z.string().min(2, "Required"),
  lastName: z.string().min(2, "Required"),
  dob: z.string().min(1, "Required")
});

function Step1({ next, defaultValues }) {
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
      <input placeholder="First Name" {...register("firstName")} />
      <p className="error">{errors.firstName?.message}</p>

      <input placeholder="Last Name" {...register("lastName")} />
      <p className="error">{errors.lastName?.message}</p>

      <input type="date" {...register("dob")} />
      <p className="error">{errors.dob?.message}</p>

      <button disabled={!isValid}>Next</button>
    </form>
  );
}

export default Step1;