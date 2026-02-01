import render from "/views/pages/goodies.js";
import { getPosts } from "/services/postsData.js"
import forecastByLocation from "../services/weatherService.js";

export async function init() {

    const weather = await forecastByLocation("Porto","PT");
    
    const posts = getPosts(); 

    render(weather, posts);

}