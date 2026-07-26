const http = require('http');
const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'users.json');

const readUsersFromFile = () => {
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, '[]', 'utf8');
  }
  const data = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(data || '[]');
};

const writeUsersToFile = (users) => {
  fs.writeFileSync(filePath, JSON.stringify(users, null, 2), 'utf8');
};

const server = http.createServer((req, res) => {
  const { method, url } = req;
  
  res.setHeader('Content-Type', 'application/json');

  const sendJSON = (statusCode, payload) => {
    res.writeHead(statusCode);
    res.end(JSON.stringify(payload));
  };

  const parseRequestBody = (callback) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });
    req.on('end', () => {
      try {
        const parsed = body ? JSON.parse(body) : {};
        callback(null, parsed);
      } catch (err) {
        callback(err, null);
      }
    });
  };

  if (method === 'POST' && url === '/user') {
    parseRequestBody((err, body) => {
      if (err) {
        return sendJSON(400, { message: "Invalid JSON format." });
      }

      const { name, age, email } = body;
      const users = readUsersFromFile();

      const existingUser = users.find(u => u.email === email);
      if (existingUser) {
        return sendJSON(400, { message: "Email already exists." });
      }

      const newId = users.length > 0 ? Math.max(...users.map(u => u.id || 0)) + 1 : 1;
      const newUser = { id: newId, name, age, email };
      
      users.push(newUser);
      writeUsersToFile(users);

      return sendJSON(201, { message: "User added successfully." });
    });
  }

  else if (method === 'PATCH' && url.startsWith('/user/')) {
    const id = parseInt(url.split('/')[2], 10);

    parseRequestBody((err, body) => {
      if (err) {
        return sendJSON(400, { message: "Invalid JSON format." });
      }

      const users = readUsersFromFile();
      const userIndex = users.findIndex(u => u.id === id);

      if (userIndex === -1) {
        return sendJSON(404, { message: "User ID not found." });
      }

      if (body.name !== undefined) users[userIndex].name = body.name;
      if (body.age !== undefined) users[userIndex].age = body.age;
      if (body.email !== undefined) users[userIndex].email = body.email;

      writeUsersToFile(users);

      let updateField = "User";
      if (body.age !== undefined) updateField = "User age";
      else if (body.name !== undefined) updateField = "User name";
      else if (body.email !== undefined) updateField = "User email";

      return sendJSON(200, { message: `${updateField} updated successfully.` });
    });
  }

  else if (method === 'DELETE' && url.startsWith('/user/')) {
    const id = parseInt(url.split('/')[2], 10);
    const users = readUsersFromFile();
    const userIndex = users.findIndex(u => u.id === id);

    if (userIndex === -1) {
      return sendJSON(404, { message: "User ID not found." });
    }

    users.splice(userIndex, 1);
    writeUsersToFile(users);

    return sendJSON(200, { message: "User deleted successfully." });
  }

  else if (method === 'GET' && url === '/user') {
    const users = readUsersFromFile();
    return sendJSON(200, users);
  }

  else if (method === 'GET' && url.startsWith('/user/')) {
    const id = parseInt(url.split('/')[2], 10);
    const users = readUsersFromFile();
    const user = users.find(u => u.id === id);

    if (!user) {
      return sendJSON(404, { message: "User not found." });
    }

    return sendJSON(200, user);
  }

  else {
    return sendJSON(404, { message: "Route not found." });
  }
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});