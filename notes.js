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