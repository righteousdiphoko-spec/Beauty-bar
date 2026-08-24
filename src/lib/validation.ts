import { z } from "zod";

export const bookingSchema = z.object({
  name: z.string().trim().min(2, "Name is required."),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(8, "Phone number is required.")
    .regex(/^[+]?[-\d\s()]+$/, "Please enter a valid phone number."),
  serviceId: z.string().min(1, "Please choose a service."),
  appointmentDate: z.string().min(1, "Please choose a date."),
  startTime: z.string().min(1, "Please choose a time."),
  message: z.string().trim().max(500).optional().or(z.literal("")),
});

export const loginSchema = z.object({
  email: z.string().trim().email("Please use a valid admin email."),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

export const serviceSchema = z.object({
  name: z.string().trim().min(2, "Service name is required."),
  description: z.string().trim().min(8, "Description is too short."),
  category: z.string().trim().min(2, "Category is required."),
  price: z.coerce.number().min(0, "Price must be greater than or equal to zero."),
  duration: z.coerce.number().int().min(15, "Duration must be at least 15 minutes."),
  image: z.string().url("Please use a valid image URL."),
  active: z.boolean().optional(),
});

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Name is required."),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z.string().trim().min(8, "Phone is required."),
  message: z.string().trim().min(10, "Message must be at least 10 characters."),
});
