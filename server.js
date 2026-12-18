const express = require ('express')
const {MongoClient} = require('mongodb')
const ObjectId = require('mongodb'). ObjectId
const dotenv = require ('dotenv')

dotenv.config()

const api = express()
const url = process.env.DATABASE_URL

const client = new MongoClient(url)
let collection

api.set('view engine', 'ejs')
api.use(express.urlencoded({extended: true}))
//Rota inicial : formulário de cadastros
api.get('/index', (req, res) => {
    res.render('index2.ejs')
})
 
// Listar todos os registros (READ)
api.get('/show', async (req, res) => {
    const crud = await collection.find().toArray()
    res.render('show2.ejs', {crud})
    })

//Criar um novo registro (CREATE)
api.post('/show', async (req, res) => {
    await collection.insertOne({
        nome: req.body.nome,
        dataNasc: req.body.dataNasc,
        email: req.body.email,
        telefone: req.body.telefone
    })
    res.redirect('/show')
})

//Mostar o formulario da edicao de um registro
api.get('/edit/:id', async (req, res) => {
    const crud = await collection.find({_id: new ObjectId(req.params.id)}).toArray()
    res.render('edit2.ejs', {crud})
})

//atualizar um registro (UPDATE)
api.post('/edit/:id', async (req, res) => {
    await collection.updateOne(
        {_id: new ObjectId(req.params.id) },
        {
            $set: {
                nome:req.body.nome,
                dataNasc:req.body.dataNasc,
                email:req.body.email,
                telefone:req.body.telefone
            }
        }
    )
res.redirect('/show')
})

//Deletar um registro(DELETE)
api.get("/delete/:id", async (req, res) => {
    await collection.deleteOne({_id:new ObjectId(req.params.id) })
    res.redirect('/show')
})

//Conecta ao banco e so depois sobe o servidor
async function iniciar() {
    await client.connect()
    const db = client.db('inclusiCast')
    collection = db.collection('curd')
    console.log("conectado ao mongoDB")

    api.listen(3000, function() {
        console.log('meu servidor esta na porta 3000')

    })
}

iniciar().catch(function(erro) {
    console.error("Erro ao iniciar a aplicacao:", erro)
})