import { z } from "zod";

export const organizationSchema = z.object({
  name: z.string().trim().min(2, "Enter an organization name."),
  type: z.enum(["Agency", "Company", "Direct client"]),
  contact: z.string().trim().min(1, "Enter a primary contact."),
  email: z.email(),
  region: z.string().trim().min(1),
  focus: z.enum(["Leisure", "M.I.C.E", "Both", "Unknown"]),
  source: z.string().trim().min(1),
  owner: z.string().trim().min(1),
});
