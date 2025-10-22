const config = {
    env: (process.env.NODE_ENV || process.env.ENV || 'local') as 'prod' | 'dev' | 'local',
    httpPort: parseInt(process.env.HTTP_PORT || '3000', 10),
    cors: {
        origin: process.env.CORS_ORIGIN || '*',
        methods: "GET,HEAD,PUT,PATCH,POST,DELETE"
    },
};

export default config;
