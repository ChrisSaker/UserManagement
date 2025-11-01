import { z } from "zod";

export const AddUserSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().optional(),
  email: z.string().email("Invalid email address"),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
  status: z.enum(["active", "inactive", "locked"]),
});

export type AddUserFormData = z.infer<typeof AddUserSchema>;

export interface AddUserFormProps {
  onSuccess?: () => void;
  onSubmit?: (data: AddUserFormData) => void;
  initialData?: AddUserFormData;
}
