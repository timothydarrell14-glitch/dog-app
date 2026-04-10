const BASE_URL = "https://dogapi.dog/api/v2"

const breed = document.getElementById('breeds-list')

breed.addEventListener('click', async () => {
    try{
        const response = await fetch(`${BASE_URL}/breeds?page%5Bnumber%5D=23&page%5Bsize%5D=3`);

        if(!response.ok){
            console.error(error);
            return
        }
        console.log("res", response)

        const data = await response.json();
        console.log("Dog Breed:", data)

    } catch(error){
        console.error(error);
    }
})

const fetchById = document.getElementById('dog-breed')

 async function getName(){
    try{
    const name = document.getElementById('dog-name').value.toLowerCase()
    const response = await fetch(`${BASE_URL}/${name}`)
    
    if(!response.ok){
        console.error(error)
    }
    

    const data = await response.json();
    console.log("Dog Breed:", data)
    } catch(error){
        console.error(error)
    }
}

fetchById.addEventListener('click', getName)


const fact = document.getElementById('dog-fact')

fact.addEventListener('click', async () => {
    try{
        const response = await fetch(`${BASE_URL}/facts?limit=2`);

        if(!response.ok){
            console.error(error)
            return
        }
        console.log("res", response)
        
        const data = await response.json();
        console.log("Fun fact", data)
    } catch(error){
        console.error(error)
    }
})

const group = document.getElementById('groups')

group.addEventListener('click', async () => {
    try{
        const response = await fetch(`${BASE_URL}/groups?page%5Bsize%5D=2`)


    if(!response.ok){
        console.error(error)
        return
    }
    console.log("res", response)

    const data = await response.json();
    console.log("Group", data)
    } catch(error){
        console.error(error)
    }
})




