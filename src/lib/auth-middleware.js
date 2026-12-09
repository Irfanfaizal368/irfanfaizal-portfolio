
import { createMiddleware } from "@tanstack/react-start";
import {
  getRequest,
  setResponseStatus,
} from "@tanstack/react-start/server";
import { supabase } from "@/lib/supabase";
import { verifySupabaseUser } from "@/lib/supabase.server";

const getUser = async (request) => {
  try {
    return await verifySupabaseUser(request);
  } catch {
    return null;
  }
};

// Pass the Supabase access token from the browser to server functions.
export const authMiddleware = createMiddleware({ type: "function" })
  .client(async ({ next }) => {
    const {
      data: { session },
    } = await supabase.auth.getSession();

    return next({
      headers: session?.access_token
        ? { Authorization: `Bearer ${session.access_token}` }
        : {},
    });
  })
  .server(async ({ next }) => {
    const user = await getUser(getRequest());
    return next({ context: { user } });
  });

// Authenticate page requests too.
export const supabaseRequestMiddleware = createMiddleware({ type: "request" })
  .server(async ({ next, request }) => {
    const user = await getUser(request);
    return next({ context: { user } });
  });

// Require a signed-in user for protected server functions.
export const requireUser = createMiddleware({ type: "function" })
  .server(async ({ next, context }) => {
    if (!context.user) {
      setResponseStatus(401);
      throw Object.assign(new Error("Unauthorized"), {
        status: 401,
        code: "UNAUTHORIZED",
      });
    }

    return next();
  });

// Require a signed-in user for protected server routes.
export const requireUserRoute = createMiddleware({ type: "request" })
  .server(async ({ next, context }) => {
    if (!context.user) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    return next();
  });
