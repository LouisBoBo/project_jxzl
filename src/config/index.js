

let baseUrl = 'http://192.168.49.11:6682/';
const env = process.env
if (env.NODE_ENV === 'development') {
    baseUrl = 'http://218.95.67.64:6682/'  //中络
} else if (env.NODE_ENV === 'production') {
    baseUrl = ''; //生产环境地址
    console.log(env.NODE_ENV,'env.NODE_ENV');
} 
export {
    baseUrl,
    env
}

