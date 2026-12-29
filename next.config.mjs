/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pages that were removed: old links still open the right page.
  async redirects() {
    return [
      { source: "/gallery", destination: "/events", permanent: false },
      { source: "/meetings", destination: "/events/common-meeting", permanent: false },
    ];
  },
};
export default nextConfig;
