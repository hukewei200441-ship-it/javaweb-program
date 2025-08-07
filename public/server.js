const express = require('express');
const bodyParser = require('body-parser');
const mysql = require('mysql2'); // 修改此行以使用mysql2库
const path = require('path');

const app = express();
const port = 3000;

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// 提供静态文件
app.use(express.static(path.join(__dirname, 'public')));

// 创建与MySQL数据库的连接
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '1234',
    database: 'waimai'
});

db.connect((err) => {
    if (err) {
        throw err;
    }
    console.log('Connected to database');
});

// 登录路由
app.post('/login', (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
        return res.status(400).send('Username and password are required');
    }

    const query = 'SELECT * FROM users WHERE username = ? AND password = ?';
    db.query(query, [username, password], (err, results) => {
        if (err) {
            return res.status(500).send('Server error');
        }
        if (results.length > 0) {
            const user = { id: results[0].id, username: results[0].username };
            return res.status(200).send(JSON.stringify(user));
        } else {
            return res.status(401).send('Invalid username or password');
        }
    });
});

// 启动服务器
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
