
import "server-only";

import { Prisma } from "@/generated/prisma/client";

import { prisma } from "@/lib/prisma";

import { ProjectStatus } from "@/generated/prisma/enums";

import type { ProjectFormValues } from "@/lib/admin/projects/validation";

import { cloudinary } from "@/lib/cloudinary";

const projectRelations = {
  images: {
    orderBy: {
      sortOrder: "asc" as const,
    },
  },
  categories: {
    include: {
      category: true,
    },
  },
  skills: {
    include: {
      skill: {
        include: {
          category: true,
        },
      },
    },
  },
} satisfies Prisma.ProjectInclude;

export type ProjectWithRelations = Prisma.ProjectGetPayload<{
  include: typeof projectRelations;
}>;


type ProjectImageForVerification = Pick<
  ProjectFormValues["images"][number],
  "publicId" | "imageUrl"
>;

async function verifyCloudinaryProjectImages(
  images: ProjectImageForVerification[],
) {
  if (images.length === 0) {
    return;
  }

  const publicIds = images.map((image) => image.publicId);

  const expectedFolder = "quantum-developer/projects/";

  if (
    publicIds.some((publicId) => !publicId.startsWith(expectedFolder))
  ) {
    throw new Error("Invalid project image location.");
  }

  const response = await cloudinary.api.resources_by_ids(publicIds, {
    resource_type: "image",
    type: "upload",
  });

  const assets = response.resources;

  if (assets.length !== publicIds.length) {
    throw new Error("One or more project images could not be verified.");
  }

  const assetsByPublicId = new Map(
    assets.map((asset) => [asset.public_id, asset]),
  );

  for (const image of images) {
    const asset = assetsByPublicId.get(image.publicId);

    if (
      !asset ||
      asset.resource_type !== "image" ||
      asset.type !== "upload" ||
      asset.secure_url !== image.imageUrl
    ) {
      throw new Error("One or more project images could not be verified.");
    }
  }
}
export type ProjectListFilters = {
  search?: string;
  status?: "DRAFT" | "PUBLISHED" | "ARCHIVED" | "ALL";
  page?: number;
  pageSize?: number;
};


export async function getProjects(
  filters: ProjectListFilters = {},
) {
  const page = Math.max(1, filters.page ?? 1);
  const pageSize = Math.min(
    50,
    Math.max(1, filters.pageSize ?? 10),
  );

  const search = filters.search?.trim();

  const where: Prisma.ProjectWhereInput = {
    ...(filters.status && filters.status !== "ALL"
      ? { status: filters.status }
      : {}),
    ...(search
      ? {
          OR: [
            {
              title: {
                contains: search,
                mode: "insensitive",
              },
            },
            {
              slug: {
                contains: search,
                mode: "insensitive",
              },
            },
            {
              summary: {
                contains: search,
                mode: "insensitive",
              },
            },
          ],
        }
      : {}),
  };

  const [projects, total] = await Promise.all([
    prisma.project.findMany({
      where,
      include: projectRelations,
      orderBy: [
        { sortOrder: "asc" },
        { createdAt: "desc" },
      ],
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.project.count({ where }),
  ]);

  return {
    projects,
    total,
    page,
    pageSize,
    totalPages: Math.ceil(total / pageSize),
  };
}


export async function getProjectById(
  id: string,
): Promise<ProjectWithRelations | null> {
  return prisma.project.findUnique({
    where: { id },
    include: projectRelations,
  });
}


export async function getProjectFormOptions() {
  const [categories, skills] = await Promise.all([
    prisma.projectCategory.findMany({
      select: {
        id: true,
        name: true,
        slug: true,
      },
      orderBy: [
        { sortOrder: "asc" },
        { name: "asc" },
      ],
    }),

    prisma.skill.findMany({
      select: {
        id: true,
        name: true,
        category: {
          select: {
            id: true,
            name: true,
          },
        },
      },
      orderBy: [
        { sortOrder: "asc" },
        { name: "asc" },
      ],
    }),
  ]);

  return {
    categories,
    skills,
  };
}


export async function createProject(
  values: ProjectFormValues,
) {
  await verifyCloudinaryProjectImages(values.images);
  return prisma.$transaction(async (tx) => {
    const [categories, skills] = await Promise.all([
      tx.projectCategory.findMany({
        where: { id: { in: values.categoryIds } },
        select: { id: true },
      }),
      tx.skill.findMany({
        where: { id: { in: values.skillIds } },
        select: { id: true },
      }),
    ]);

    if (categories.length !== values.categoryIds.length) {
      throw new Error("One or more selected categories do not exist.");
    }

    if (skills.length !== values.skillIds.length) {
      throw new Error("One or more selected skills do not exist.");
    }

    return tx.project.create({
      data: {
        title: values.title,
        slug: values.slug,
        summary: values.summary,
        description: values.description,
        problem: values.problem || null,
        solution: values.solution || null,
        role: values.role || null,
        clientName: values.clientName || null,
        liveUrl: values.liveUrl || null,
        repositoryUrl: values.repositoryUrl || null,
        startDate: values.startDate
          ? new Date(`${values.startDate}T00:00:00.000Z`)
          : null,
        completionDate: values.completionDate
          ? new Date(`${values.completionDate}T00:00:00.000Z`)
          : null,
        status: values.status,
        featured: values.featured,
        publishedAt:
          values.status === ProjectStatus.PUBLISHED
            ? new Date()
            : null,
        categories: {
          create: values.categoryIds.map((categoryId) => ({
            category: { connect: { id: categoryId } },
          })),
        },
        skills: {
  create: values.skillIds.map((skillId) => ({
    skill: { connect: { id: skillId } },
  })),
},
images: {
  create: values.images.map((image) => ({
    imageUrl: image.imageUrl,
    publicId: image.publicId,
    altText: image.altText || null,
    caption: image.caption || null,
    isCover: image.isCover,
    sortOrder: image.sortOrder,
  })),
},
      },
      include: projectRelations,
    });
  });
}



export async function updateProject(
  id: string,
  values: ProjectFormValues,
) {
  const existingImages = await prisma.projectImage.findMany({
    where: { projectId: id },
    select: {
      publicId: true,
      imageUrl: true,
    },
  });

  const existingImageUrls = new Map(
    existingImages.map((image) => [image.publicId, image.imageUrl]),
  );

  const imagesToVerify = values.images.filter(
    (image) => existingImageUrls.get(image.publicId) !== image.imageUrl,
  );

  await verifyCloudinaryProjectImages(imagesToVerify);

  return prisma.$transaction(async (tx) => {
    const existingProject = await tx.project.findUnique({
      where: { id },
      select: {
        id: true,
        slug: true,
        status: true,
        publishedAt: true,
        images: {
  select: {
    publicId: true,
  },
},
      },
    });

    if (!existingProject) {
      throw new Error("Project not found.");
    }

    const slugConflict = await tx.project.findFirst({
      where: {
        slug: values.slug,
        NOT: { id },
      },
      select: { id: true },
    });

    if (slugConflict) {
      throw new Error("A project with this slug already exists.");
    }

    const [categories, skills] = await Promise.all([
      tx.projectCategory.findMany({
        where: { id: { in: values.categoryIds } },
        select: { id: true },
      }),
      tx.skill.findMany({
        where: { id: { in: values.skillIds } },
        select: { id: true },
      }),
    ]);

    if (categories.length !== values.categoryIds.length) {
      throw new Error("One or more selected categories do not exist.");
    }

    if (skills.length !== values.skillIds.length) {
      throw new Error("One or more selected skills do not exist.");
    }

    await tx.projectCategoryAssignment.deleteMany({
      where: { projectId: id },
    });

    await tx.projectSkill.deleteMany({
      where: { projectId: id },
    });

    await tx.projectImage.deleteMany({
      where: { projectId: id },
    });

    const updatedProject = await tx.project.update({
      where: { id },
      data: {
        title: values.title,
        slug: values.slug,
        summary: values.summary,
        description: values.description,
        problem: values.problem || null,
        solution: values.solution || null,
        role: values.role || null,
        clientName: values.clientName || null,
        liveUrl: values.liveUrl || null,
        repositoryUrl: values.repositoryUrl || null,
        startDate: values.startDate
          ? new Date(`${values.startDate}T00:00:00.000Z`)
          : null,
        completionDate: values.completionDate
          ? new Date(`${values.completionDate}T00:00:00.000Z`)
          : null,
        status: values.status,
        featured: values.featured,
        publishedAt:
          values.status === ProjectStatus.PUBLISHED
            ? existingProject.publishedAt ?? new Date()
            : null,
        categories: {
          create: values.categoryIds.map((categoryId) => ({
            category: { connect: { id: categoryId } },
          })),
        },
        skills: {
          create: values.skillIds.map((skillId) => ({
            skill: { connect: { id: skillId } },
          })),
        },
        images: {
          create: values.images.map((image) => ({
            imageUrl: image.imageUrl,
            publicId: image.publicId,
            altText: image.altText || null,
            caption: image.caption || null,
            isCover: image.isCover,
            sortOrder: image.sortOrder,
          })),
        },
      },
      include: projectRelations,
    });

    return {
      project: updatedProject,
      previousImagePublicIds: existingProject.images.map(
        (image) => image.publicId,
      ),
    };
  });
}


export async function deleteProject(id: string) {
  return prisma.$transaction(async (tx) => {
    const existingProject = await tx.project.findUnique({
      where: { id },
      select: {
        id: true,
        images: {
          select: {
            publicId: true,
          },
        },
      },
    });

    if (!existingProject) {
      throw new Error("Project not found.");
    }

    await tx.project.delete({
      where: { id },
    });

    return {
      previousImagePublicIds: existingProject.images.map(
        (image) => image.publicId,
      ),
    };
  });
}




export async function updateProjectStatus(
  id: string,
  status: ProjectStatus,
) {
  const existingProject = await prisma.project.findUnique({
    where: { id },
    select: {
  id: true,
  status: true,
  publishedAt: true,
  images: {
    where: {
      isCover: true,
    },
    select: {
      id: true,
    },
  },
},
  });

  if (!existingProject) {
    throw new Error("Project not found.");
  }

  if (
  status === ProjectStatus.PUBLISHED &&
  existingProject.images.length !== 1
) {
  throw new Error(
    "A project must have exactly one cover image before publishing.",
  );
}

  return prisma.project.update({
    where: { id },
    data: {
      status,
      publishedAt:
        status === ProjectStatus.PUBLISHED
          ? existingProject.publishedAt ?? new Date()
          : null,
    },
  });
}

export async function updateProjectFeatured(
  id: string,
  featured: boolean,
) {
  return prisma.project.update({
    where: { id },
    data: { featured },
  });
}



export async function updateProjectOrder(
  projectId: string,
  sortOrder: number,
) {
  if (!Number.isSafeInteger(sortOrder) || sortOrder < 0) {
    throw new Error("Invalid project order.");
  }

  const existingProject = await prisma.project.findUnique({
    where: { id: projectId },
    select: { id: true },
  });

  if (!existingProject) {
    throw new Error("Project not found.");
  }

  return prisma.project.update({
    where: { id: projectId },
    data: { sortOrder },
  });
}

export async function cleanupUnusedProjectImages(
  publicIds: string[],
) {
  const uniquePublicIds = [...new Set(publicIds)];

  const results = await Promise.allSettled(
    uniquePublicIds.map(async (publicId) => {
      if (!publicId.startsWith("quantum-developer/projects/")) {
        return;
      }

      const imageReferenceCount = await prisma.projectImage.count({
        where: { publicId },
      });

      if (imageReferenceCount > 0) {
        return;
      }

      await cloudinary.uploader.destroy(publicId, {
        resource_type: "image",
        invalidate: true,
      });
    }),
  );

  const failedCleanups = results.filter(
    (result) => result.status === "rejected",
  );

  if (failedCleanups.length > 0) {
    console.error(
      `${failedCleanups.length} Cloudinary image cleanup operation(s) failed.`,
    );
  }
}

