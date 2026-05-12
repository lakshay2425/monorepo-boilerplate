import app from './app.js';
// import config from './src/config/config.js';

const startServer = () => {
    // const port = config.get("PORT");
    const port = 3000;
    app.listen(port, ()=>{
        console.log(`Server is running on http://localhost:${port}`);
    })

}

startServer();
