declare module "cloudflare:workers" {
  export const env: {
    ADOPTION?: { writeDataPoint(point: { indexes: string[]; blobs: string[] }): void };
  };
}
