const config = {
    env: (process.env.NODE_ENV || process.env.ENV || 'local') as 'prod' | 'dev' | 'local',
    httpPort: parseInt(process.env.HTTP_PORT || '3000', 10),
    httpAddress: process.env.HTTP_ADDRESS || 'localhost',
};

export default config;
