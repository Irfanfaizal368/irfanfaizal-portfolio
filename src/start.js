
import { createStart } from "@tanstack/react-start";
import {
  authMiddleware,
  supabaseRequestMiddleware,
} from "@/lib/auth-middleware";
import {
  errorCaptureFunctionMiddleware,
  errorCaptureRequestMiddleware,
} from "@/lib/error-capture";

export const startInstance = createStart(() => ({
  requestMiddleware: [
    errorCaptureRequestMiddleware,
    supabaseRequestMiddleware,
  ],
  functionMiddleware: [
    errorCaptureFunctionMiddleware,
    authMiddleware,
  ],
}));
