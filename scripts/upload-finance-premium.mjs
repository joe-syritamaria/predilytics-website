import { put, get } from "@vercel/blob";
import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";

const filePath =
  process.argv[2] ||
  "private/gemla-finance/premium.html";

const pathname = "premium.html";

if (!process.env.BLOB_STORE_ID) {
  throw new Error("BLOB_STORE_ID is missing.");
}

if (!process.env.VERCEL_OIDC_TOKEN) {
  throw new Error("VERCEL_OIDC_TOKEN is missing.");
}

const html = await readFile(filePath);

if (html.length < 1000) {
  throw new Error("HTML file is unexpectedly small.");
}

if (!/<html[\s>]/i.test(html.toString("utf8"))) {
  throw new Error("The supplied file is not valid HTML.");
}

const sha256 = (data) =>
  createHash("sha256").update(data).digest("hex");

const localHash = sha256(html);

console.log("Uploading premium forecast file...");
console.log("File:", filePath);
console.log("Size:", html.length, "bytes");

const uploaded = await put(pathname, html, {
  access: "private",
  addRandomSuffix: false,
  allowOverwrite: true,
  contentType: "text/html; charset=utf-8",
  cacheControlMaxAge: 60,
});

console.log("Upload completed.");

const stored = await get(pathname, {
  access: "private",
  useCache: false,
});

if (stored?.statusCode !== 200 || !stored.stream) {
  throw new Error("Unable to verify uploaded file.");
}

const downloaded = Buffer.from(
  await new Response(stored.stream).arrayBuffer()
);

const remoteHash = sha256(downloaded);

if (localHash !== remoteHash) {
  throw new Error("Uploaded file hash does not match.");
}

console.log({
  uploadSuccessful: true,
  privateStorage: new URL(uploaded.url)
    .hostname.endsWith(".private.blob.vercel-storage.com"),
  pathname: uploaded.pathname,
  sizeBytes: html.length,
  integrityVerified: true,
  sha256: localHash,
});

console.log("Premium forecast published successfully.");