import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import * as projectsDb from "./projectsDb";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  // Projects router
  projects: router({
    list: publicProcedure.query(async () => {
      return projectsDb.getAllProjects(true);
    }),
    
    listAll: protectedProcedure.query(async () => {
      return projectsDb.getAllProjects(false);
    }),
    
    getById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        return projectsDb.getProjectById(input.id);
      }),
    
    getByCode: publicProcedure
      .input(z.object({ code: z.string() }))
      .query(async ({ input }) => {
        return projectsDb.getProjectByCode(input.code);
      }),
    
    create: protectedProcedure
      .input(z.object({
        code: z.string(),
        titleAr: z.string(),
        titleEn: z.string(),
        descriptionAr: z.string().optional(),
        descriptionEn: z.string().optional(),
        locationAr: z.string().optional(),
        locationEn: z.string().optional(),
        clientAr: z.string().optional(),
        clientEn: z.string().optional(),
        category: z.enum(["residential", "commercial", "mixed-use", "industrial", "hospitality"]).optional(),
        constructionArea: z.string().optional(),
        floorArea: z.string().optional(),
        floors: z.string().optional(),
        imageUrl: z.string().optional(),
        featured: z.boolean().optional(),
        sortOrder: z.number().optional(),
        isActive: z.boolean().optional(),
      }))
      .mutation(async ({ input }) => {
        return projectsDb.createProject(input);
      }),
    
    update: protectedProcedure
      .input(z.object({
        id: z.number(),
        code: z.string().optional(),
        titleAr: z.string().optional(),
        titleEn: z.string().optional(),
        descriptionAr: z.string().optional(),
        descriptionEn: z.string().optional(),
        locationAr: z.string().optional(),
        locationEn: z.string().optional(),
        clientAr: z.string().optional(),
        clientEn: z.string().optional(),
        category: z.enum(["residential", "commercial", "mixed-use", "industrial", "hospitality"]).optional(),
        constructionArea: z.string().optional(),
        floorArea: z.string().optional(),
        floors: z.string().optional(),
        imageUrl: z.string().optional(),
        featured: z.boolean().optional(),
        sortOrder: z.number().optional(),
        isActive: z.boolean().optional(),
      }))
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        return projectsDb.updateProject(id, data);
      }),
    
    delete: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        return projectsDb.deleteProject(input.id);
      }),
    
    getImages: publicProcedure
      .input(z.object({ projectId: z.number() }))
      .query(async ({ input }) => {
        return projectsDb.getProjectImages(input.projectId);
      }),
    
    addImage: protectedProcedure
      .input(z.object({
        projectId: z.number(),
        imageUrl: z.string(),
        caption: z.string().optional(),
        sortOrder: z.number().optional(),
      }))
      .mutation(async ({ input }) => {
        return projectsDb.addProjectImage(input);
      }),
    
    deleteImage: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        return projectsDb.deleteProjectImage(input.id);
      }),
  }),
});

export type AppRouter = typeof appRouter;
