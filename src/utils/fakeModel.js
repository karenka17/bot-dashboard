export function predictBot(followers){
    if(followers <50){
        return "bot";
    }
    return "Humano"
}