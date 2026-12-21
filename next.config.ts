import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // O material do curso é entregue depois do cadastro: fica fora do Google.
  async headers() {
    return [{ source: "/material/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex" }] }];
  },
};

export default nextConfig;
