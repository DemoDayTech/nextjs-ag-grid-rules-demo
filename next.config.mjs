/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  trailingSlash: true, // recommended for S3 hosting
  basePath: '/aggridrulesdemo',
};

export default nextConfig;
