//  USING TPROMISES--------------------

button.addEventListener('click', () => {
    fetch(API_URL)
    .then(response => {
        if(!response.ok){
            throw new Error("Network was not okay")
        }
        return response.json();
    })

    .then(data, () => {
        console.log("Dog Fact:", data);
    })

    .catch(error, () => {
        console.error("Error fetching Dog Data", error)
    });
})

// TRIAL IDEA---------------

console.log(breeds)

breeds.forEach(() => {

    const breedList = document.getElementById('breeds-list')

    return `<ul><li>${data.data.name}</li></ul>`
})