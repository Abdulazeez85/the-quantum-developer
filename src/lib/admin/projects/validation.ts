
import { z } from "zod";

const optionalUrl = z
  .string()
  .trim()
  .refine(
    (value) => value === "" || /^https?:\/\/.+/i.test(value),
    "Enter a valid HTTP or HTTPS URL.",
  )
  .nullable()
  .optional();

const optionalText = z
  .string()
  .trim()
  .max(5000)
  .nullable()
  .optional();



const projectImageSchema = z.object({
  imageUrl: z.url().refine(
    (value) => value.startsWith("https://"),
    "Project images must use secure HTTPS URLs.",
  ),
  publicId: z
    .string()
    .trim()
    .min(1)
    .max(255)
    .startsWith("quantum-developer/projects/"),
  altText: z.string().trim().max(250).nullable().optional(),
  caption: z.string().trim().max(500).nullable().optional(),
  isCover: z.boolean(),
  sortOrder: z.number().int().min(0).max(100000),
});


export const projectSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(2, "Project title must contain at least 2 characters.")
      .max(120),

    slug: z
      .string()
      .trim()
      .min(2)
      .max(140)
      .regex(
        /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
        "Use lowercase letters, numbers and hyphens only.",
      ),

    summary: z.string().trim().min(10).max(320),

    description: z.string().trim().min(20),

    problem: optionalText,
    solution: optionalText,

    role: z.string().trim().max(120).nullable().optional(),
    clientName: z.string().trim().max(160).nullable().optional(),

    liveUrl: optionalUrl,
    repositoryUrl: optionalUrl,

    startDate: z.iso.date().nullable().optional(),
    completionDate: z.iso.date().nullable().optional(),

    status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]),

    featured: z.boolean(),

    categoryIds: z.array(z.cuid()).max(20),
    skillIds: z.array(z.cuid()).max(50),
    images: z.array(projectImageSchema).max(20),
  })
  .superRefine((data, ctx) => {
    if (
      data.startDate &&
      data.completionDate &&
      data.completionDate < data.startDate
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["completionDate"],
        message: "Completion date cannot precede the start date.",
      });
    }

    if (new Set(data.categoryIds).size !== data.categoryIds.length) {
      ctx.addIssue({
        code: "custom",
        path: ["categoryIds"],
        message: "Duplicate categories are not allowed.",
      });
    }

    if (new Set(data.skillIds).size !== data.skillIds.length) {
      ctx.addIssue({
        code: "custom",
        path: ["skillIds"],
        message: "Duplicate skills are not allowed.",
      });
    }
    const publicIds = data.images.map((image) => image.publicId);

if (new Set(publicIds).size !== publicIds.length) {
  ctx.addIssue({
    code: "custom",
    path: ["images"],
    message: "Duplicate project images are not allowed.",
  });
}

    const coverImages = data.images.filter((image) => image.isCover);

if (coverImages.length > 1) {
  ctx.addIssue({
    code: "custom",
    path: ["images"],
    message: "Only one cover image is allowed.",
  });
}

if (
  data.status === "PUBLISHED" &&
  coverImages.length !== 1
) {
  ctx.addIssue({
    code: "custom",
    path: ["images"],
    message: "A published project must have exactly one cover image.",
  });
}
  });

  

export type ProjectFormValues = z.infer<typeof projectSchema>;




export const projectIdSchema = z.object({
  id: z.cuid(),
});

export const projectStatusSchema = z.object({
  id: z.cuid(),
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]),
});

export const projectFeaturedSchema = z.object({
  id: z.cuid(),
  featured: z.boolean(),
});

export const projectOrderSchema = z.object({
  id: z.cuid(),
  sortOrder: z.number().int().min(0).max(100000),
});
