const mongoose = require('mongoose');

mongoose.connect('mongodb+srv://abishar70100_db_user:1r5DdVBarV9nhH8n@mycluster.gxd2qnq.mongodb.net/employeeDB?retryWrites=true&w=majority')
.then(() => console.log('Connected!'))
.catch(err => console.log('Error:', err));
