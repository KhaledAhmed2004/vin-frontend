/** @type {import('next').NextConfig} */
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

const nextConfig = {
    async rewrites() {
        return [
            {
                source: "/api/:path*",
                destination: "http://142.93.172.196:5000/:path*",
            },
            {
                source: "/api2/:path*",
                destination: "http://142.93.172.196:5001/:path*",
            },
        ];
    },
    logging: {
        fetches: {
            fullUrl: true,
        },
    },
    
};

export default withNextIntl(nextConfig);
