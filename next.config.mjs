/** @type {import('next').NextConfig} */

// Разрешаем next/image грузить медиа с хостов API/медиа из окружения.
const remotePatterns = [];
for (const value of [process.env.NEXT_PUBLIC_MEDIA_URL, process.env.NEXT_PUBLIC_API_URL]) {
  if (!value) continue;
  try {
    const u = new URL(value);
    remotePatterns.push({
      protocol: u.protocol.replace(":", ""),
      hostname: u.hostname,
      port: u.port || undefined,
    });
  } catch {
    // игнорируем некорректный URL
  }
}

const nextConfig = {
  reactStrictMode: true,
  images: { remotePatterns },
};

export default nextConfig;
