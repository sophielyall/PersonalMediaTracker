const mysql = require('mysql2');


const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '', // Use '' if you did not set a password
  
});

connection.connect(function(err) {
    if(err) throw err;
    console.log("Connected!");
   
});


connection.query("CREATE DATABASE IF NOT EXISTS my_app_db", (err) => {
    if (err){
        console.error("Error creating database: ", err.message);
        return connection.end();
    }
    console.log("Database my_app_db is ready");

    connection.changeUser({ database: "my_app_db"}, (err) => {
        if(err){
            console.error("Error switching database: ", err.message);
            return connection.end();
        }

        const createMediaTable = `CREATE TABLE Medias (id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, title VARCHAR(60) NOT NULL, type VARCHAR(50), status VARCHAR(40), rating INT, notes VARCHAR(255));`;

        connection.query(createMediaTable, (err) => {
            if (err) {
                console.error("Error creating media table", err.message);
            } else{
                console.log("Media Table created successfully!");
            }

            connection.end
        });
    });
});