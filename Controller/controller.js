const db=require('../data/db');
exports.getStudents=(req,res)=>{
    db.querry('SELECT * FROM demo_kec3',(err,results)=>{
        if(err){
            console.error('Error fetching students:',err.message);
            return res.status(500).json({error:'Internal server Error'});
        }
        res.json(results);
    });
};
 
exports.addStudent=(req,res)=>{
    const{id,name,depart}=req.body;
    const query='INSERT INTO demo_kec3(id,name,depart)VALUES(?,?,?)';
    db.query(query,[id,name,depart],(err,results)=>{
        if(err){
            console.error('Error adding student:',err.message);
            return res.status(500).json({error: 'Internal Server Error'});
        }
        res.status(201).json({
            message:"student data is added",
            id:results.insertId
        });
    });
};

exports.updateStudent=(req,res)=>{
    const {id} = req.params;
    const {name, depart} = req.body;
    const query = 'UPDATE demo_kec3 SET name = ?, depart = ? WHERE id = ?';
    db.query(query, [name, depart, id], (err, results) => {
        if (err) {
            console.error('Error updating student:', err.message);
            return res.status(500).json({ error: 'Internal Server Error' });
        }
        if (results.affectedRows === 0) {
            return res.status(404).json({ error: 'Student not found' });
        }
        res.json({
            message: 'Student data updated successfully'
        });
    })
}