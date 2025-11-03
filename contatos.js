"use strict"

async function lerContatos() {

    const url = `https://bakcend-fecaf-render.onrender.com/contatos`
    const response = await fetch(url)
    const contatos = await response.json()

    console.log(contatos)
    return contatos
}

// async function retornaContatos() {
    
//     const json = lerContatos()
    
//     json.forEach(lerContatos)

// }

// function retornaContato(contatos) {
//     console.log(contatos)
// }


async function criarContato(contato) {
    
    const url = `https://bakcend-fecaf-render.onrender.com/contatos`

    const options = {
        method: "POST",
        headers: {
            "content-type": "application/json"
        },
        body: JSON.stringify(contato)
    }

    const response = await fetch(url, options)

    console.log(response)

    return response.ok

}

async function deletarContato(id) {

    const url = `https://bakcend-fecaf-render.onrender.com/contatos/${id}`
    
    const options = {
        method: "DELETE",
        headers: {
            "content-type": "application/json"
        },
        body: JSON.stringify(contato)
    }

    const response = await fetch(url, options)

    return response.ok
}

async function atualizarContato(id, contato) {

    const url = `https://bakcend-fecaf-render.onrender.com/contatos/${id}`

    const options = {
        method: "PUT",
        headers: {
            "content-type": "application/json"
        },
        body: JSON.stringify(contato)
    }

    const response = await fetch(url, options)

    console.log(response)

    return response.ok

}

const novoContato = {
    "id": "",
    "nome": "Vasco da Gama",
    "celular": "11 9 1112-3333",
    "foto": "semFoto.jpg",
    "email": "vasco@gmail.com",
    "endereco": "Rua dos pombo, 244",
    "cidade": "Jandira"
}

lerContatos()