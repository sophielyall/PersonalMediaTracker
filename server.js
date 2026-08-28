const mysql = require('mysql2/promise');

const express = require('express');
const fs = require('fs/promises');
const path = require('path');



const app = express();


const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: '', // Use '' if you did not set a password
  database: 'my_app_db'             // Connects to the default system database first
};


app.set('views', path.join(__dirname, 'views'));

app.set('view engine', 'ejs');

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static(path.join(__dirname, 'image')));
app.use(express.urlencoded({ extended: true}));


app.get('/', (req, res) => {
        res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/allMedias', async(req, res) => {
  
        let connection;
       try{
        connection =  await mysql.createConnection(dbConfig);
        const [rows] =  await connection.query('SELECT id, title, type, status, rating, notes FROM Medias');
        res.render('medias', { mediaData: rows});
       } catch (error) {
        console.error('Database error:', error);
        return res.status(500).send('An error occured while sending data');
       } finally{
          if (connection) await connection.end();
       }
        
});


app.get('/edit/:id', async (req, res) => {
  let connection;
  try{
 const mediaId = req.params.id;      
 connection =  await mysql.createConnection(dbConfig);
 console.log('CONNECTED TO DATABASE');
  const editMediasTable = 'SELECT id, title, type, status, rating, notes FROM Medias WHERE id = ?';
 const [rows] = await connection.query(editMediasTable, [mediaId]);
 console.log(mediaId);
 console.log("SELECTED DATA");
  res.render('edit', { editData: rows[0]});

  } catch (error) {
        console.error('Database error:', error);
        return res.status(500).send('An error occured while sending data');
       } finally{
          if (connection) await connection.end();
       }
});

app.post('/edit-form/', async (req, res) => {
 let connection;
 const { id, title, type, status, rating, notes } = req.body;
  try{
    connection =  await mysql.createConnection(dbConfig);
    const updateMediasTable = 'UPDATE Medias SET title = ?, type = ?, status = ?, rating = ?, notes = ? WHERE id = ?';
    await connection.query(updateMediasTable, [title, type, status, rating, notes, id])
   res.send('<h1>Data updated to the database</h1><a href="/">Add new Media</a><br ><a href="/allMedias">View All medias</a>');
   } catch (error) {
        console.error('Database error:', error);
        return res.status(500).send('An error occured while sending data');
       } finally{
          if (connection) await connection.end();
       }
});

app.post('/delete/:id', async (req, res) => {
  let connection;
  try{
 const mediaId = req.params.id;      
 connection =  await mysql.createConnection(dbConfig);
  const deleteMediasTable = 'DELETE FROM Medias WHERE id = ?';
 await connection.query(deleteMediasTable, [mediaId]);
  res.send('<h1>Data updated to the database</h1><a href="/">Add new Media</a><br ><a href="/allMedias">View All medias</a>');

  } catch (error) {
        console.error('Database error:', error);
        return res.status(500).send('An error occured while sending data');
       } finally{
          if (connection) await connection.end();
       }
});

app.post('/submit-form', async (req, res) => {
    const { title, type, status, rating, notes } = req.body;
    let connection;
    try{
      connection = await mysql.createConnection(dbConfig);
      const insertMediasTable = 'INSERT INTO Medias (title, type, status, rating, notes) VALUES (?,?,?,?,?);';

      await connection.query(insertMediasTable, [title, type, status, rating, notes]);
       
      res.send('<h1>Data saved to the database</h1><a href="/">Add new Media</a><br ><a href="/allMedias">View All medias</a>');
  
      
    } catch (error) {
        console.error('Database error:', error);
        res.status(500).send('An error occured while saving data');
       } finally{
          if (connection) await connection.end();
       }
});





app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
