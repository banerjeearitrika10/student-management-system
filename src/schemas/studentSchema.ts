import {z} from "zod";

export const studentSchema = z.object({
    first_name: z.string()
    .min(1, "First Name is required")
    .regex(/^[A-Za-z]+$/, "First Name must contain only letters"),

    last_name : z.string()
    .min(1, "Last Name is required")
    .regex(/^[A-Za-z]+$/, "Last Name must contain only letters"),

    email : z.email({error:'Invalid email address'})
    .min(1, "Email is required"),

    date_of_birth : z.string().min(1, "Date of birth is required")
    .refine(
        (date) => !date || date <= new Date().toLocaleDateString('en-CA'),
        "Date of birth cannot be in the future"
      )
})

export type StudentFormData = z.infer<typeof studentSchema>;