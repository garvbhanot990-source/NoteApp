const BASE_URL="http://localhost:4000/api/notes";
async function request(url,option) {

    const response=await fetch(url,option);
    if(!response.ok){
        throw new Error("Request failed")
    }

    return response.json();
    
}

export function getNotes(){
    return request(BASE_URL)
}

export function createNote(note){
    return request(BASE_URL,{
        method: "POST",
        headers: {"Content-type": "application/json"},
        body: JSON.stringify(note),
    })
}

export function updateNote(id,note){
    return request(`${BASE_URL}/${id}` ,{
        method: "PUT",
        headers: {"Content-type" : "application/json"},
        body: JSON.stringify(note),
    })
}

export function deleteNote(id){
    return request(`${BASE_URL}/${id}` ,{
        method: "DELETE",
       
    })
}


