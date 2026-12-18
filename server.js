
const express = require('express')
const { MongoClient, ObjectId } = require('mongodb')
const dotenv = require('dotenv')

dotenv.config()

const api = express()
const url = process.env.DATABASE_URL

const client = new MongoClient(url)
let collection

api.set('view engine', 'ejs')
api.use(express.urlencoded({ extended: true }))

// Exibe o formulário de cadastro
api.get('/index', (req, res) => {
    res.render('index2.ejs')
})

// Lista os registros cadastrados
api.get('/show', async (req, res) => {
    const crud = await collection.find().toArray()
    res.render('show2.ejs', { crud })
})

// Cadastra um novo registro
api.post('/show', async (req, res) => {
    await collection.insertOne({
        nome: req.body.nome,
        dataNasc: req.body.dataNasc,
        email: req.body.email,
        telefone: req.body.telefone
    })

    res.redirect('/show')
})

// Exibe o formulário de edição
api.get('/edit/:id', async (req, res) => {
    const crud = await collection.find({
        _id: new ObjectId(req.params.id)
    }).toArray()

    res.render('edit2.ejs', { crud })
})

// Atualiza um registro
api.post('/edit/:id', async (req, res) => {
    await collection.updateOne(
        { _id: new ObjectId(req.params.id) },
        {
            $set: {
                nome: req.body.nome,
                dataNasc: req.body.dataNasc,
                email: req.body.email,
                telefone: req.body.telefone
            }
        }
    )

    res.redirect('/show')
})

// Exclui um registro
api.get('/delete/:id', async (req, res) => {
    await collection.deleteOne({
        _id: new ObjectId(req.params.id)
    })

    res.redirect('/show')
})

// Conecta ao banco de dados e inicia o servidor
async function iniciar() {
    await client.connect()

    const db = client.db('inclusiCast')
    collection = db.collection('curd')

    console.log('Conectado ao MongoDB')

    api.listen(3000, function() {
        console.log('Servidor iniciado na porta 3000')
    })
}

iniciar().catch(function(erro) {
    console.error('Erro ao iniciar a aplicação:', erro)
})
