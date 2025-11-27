import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { uploadCVToGoogleDrive, generateCVFileName } from "./googleDriveService";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  cv: router({
    upload: publicProcedure
      .input(
        z.object({
          fileData: z.string(),
          fileName: z.string(),
          mimeType: z.string(),
          candidateName: z.string(),
          jobTitle: z.string(),
        })
      )
      .mutation(async ({ input }) => {
        try {
          const fileBuffer = Buffer.from(input.fileData, 'base64');
          const uniqueFileName = generateCVFileName(
            input.candidateName,
            input.jobTitle,
            input.fileName
          );
          const { fileId, fileLink } = await uploadCVToGoogleDrive(
            fileBuffer,
            uniqueFileName,
            input.mimeType
          );
          return {
            success: true,
            fileId,
            fileLink,
          };
        } catch (error) {
          console.error('CV upload error:', error);
          return {
            success: false,
            error: error instanceof Error ? error.message : 'Failed to upload CV',
          };
        }
      }),
  }),
});

export type AppRouter = typeof appRouter;
