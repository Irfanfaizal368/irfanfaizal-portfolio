
import {
  getRequest,
  getResponseStatus,
} from "@tanstack/react-start/server";

export const recordFunctionError = (error, serverFnMeta) => {
  console.error("[Server Function Error]", {
    function: serverFnMeta?.name ?? serverFnMeta?.id,
    status: getResponseStatus(),
    message: error?.message ?? String(error),
  });
};

export const recordRequestError = (request, error) => {
  console.error("[Request Error]", {
    url: request?.url,
    status: error?.status ?? error?.statusCode ?? 500,
    message: error?.message ?? String(error),
  });
};

export const recordRouteError = (request, error, route) => {
  console.error("[Route Error]", {
    url: request?.url,
    route,
    message: error?.message ?? String(error),
  });
};

export const recordErrorResponse = (request, result) => {
  const status = result?.response?.status;

  if (status >= 500) {
    console.error("[Server Response Error]", {
      url: request?.url,
      status,
    });
  }
};
