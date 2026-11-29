import { z } from "zod";

export const CONTACT_TOPICS = ["General enquiry", "Food-related online-order support"] as const;
export const FOOD_SUPPORT_ISSUES = ["Wrong or missing item", "Food quality", "Allergy or dietary concern", "Other food-related issue"] as const;
export const contactSchema = z.object({
  fullName: z.string().trim().min(1, "Full name is required.").max(100, "Name is too long."),
  email: z.string().trim().min(1, "Email address is required.").email("Please enter a valid email address."),
  phone: z.string().trim().max(25, "Phone number is too long.").optional(),
  subject: z.string().trim().min(1, "Subject is required.").max(140, "Subject is too long."),
  message: z.string().trim().min(1, "Message is required.").max(1000, "Message is too long."),
  topic: z.enum(CONTACT_TOPICS),
  supportIssue: z.string(),
  orderReference: z.string().trim().max(100, "Order reference is too long."),
}).superRefine((form, context) => {
  if (form.topic === CONTACT_TOPICS[1] && !FOOD_SUPPORT_ISSUES.some((issue) => issue === form.supportIssue)) {
    context.addIssue({ code: "custom", path: ["supportIssue"], message: "Choose a food-related issue." });
  }
});