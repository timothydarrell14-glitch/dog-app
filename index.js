const BASE_URL = "https://dogapi.dog/api/v2"

const button = document.getElementById('dog-breed')

button.addEventListener('click', async () => {
    try{
        const response = await fetch(BASE_URL);

        if(!response.ok){
            console.error("Network error", error);
            return
        }
        console.log("res", respose)

        const data = await response.json();
        console.log("Dog Breed:", data)
    } catch(error){
        console.error("Issue fetching dog breed",  error);
    }
})