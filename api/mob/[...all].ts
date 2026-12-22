export const config = {
  runtime: "edge",
};

export default async function handler(request: Request): Promise<Response> {
  const incomingUrl = new URL(request.url);
  const upstreamPath = incomingUrl.pathname.replace(/^\/api/, "");
  const upstreamUrl = new URL(
    `${upstreamPath}${incomingUrl.search}`,
    "https://www.icourse163.org"
  );

  const headers = new Headers();
  headers.set("edu-app-type", request.headers.get("edu-app-type") ?? "android");
  const contentType = request.headers.get("content-type");
  if (contentType) {
    headers.set("content-type", contentType);
  }

  const upstreamResponse = await fetch(upstreamUrl.toString(), {
    method: request.method,
    headers,
    body:
      request.method !== "GET" && request.method !== "HEAD"
        ? await request.arrayBuffer()
        : undefined,
  });

  return new Response(upstreamResponse.body, {
    status: upstreamResponse.status,
    headers: {
      "content-type":
        upstreamResponse.headers.get("content-type") ??
        "application/json; charset=utf-8",
    },
  });
}
