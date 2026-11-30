use("Employee")
switched to db Employee
db["employees"].find()
db.employees.insertMany([
  {
    EmpId: 10,
    Name: "RAHUL",
    Age: 25,
    Dept: "IT",
    Salary: 60000,
    EmailId: "rahul@gmail.com"
  },
  {
    EmpId: 11,
    Name: "ABC",
    Age: 30,
    Dept: "HR",
    Salary: 45000,
    EmailId: "abc@gmail.com"
  },
  {
    EmpId: 12,
    Name: "PRIYA",
    Age: 28,
    Dept: "IT",
    Salary: 75000,
    EmailId: "priya@gmail.com"
  },
  {
    EmpId: 13,
    Name: "KIRAN",
    Age: 35,
    Dept: "HR",
    Salary: 55000,
    EmailId: "kiran@gmail.com"
  },
  {
    EmpId: 14,
    Name: "ARJUN",
    Age: 40,
    Dept: "Finance",
    Salary: 35000,
    EmailId: "arjun@gmail.com"
  }
])
{
  acknowledged: true,
  insertedIds: {
    '0': ObjectId('6b0cf8234d1480216a938c03'),
    '1': ObjectId('6b0cf8234d1480216a938c04'),
    '2': ObjectId('6b0cf8234d1480216a938c05'),
    '3': ObjectId('6b0cf8234d1480216a938c06'),
    '4': ObjectId('6b0cf8234d1480216a938c07')
  }
}
db.employees.find()
{
  _id: ObjectId('6b0cf8234d1480216a938c03'),
  EmpId: 10,
  Name: 'RAHUL',
  Age: 25,
  Dept: 'IT',
  Salary: 60000,
  EmailId: 'rahul@gmail.com'
}
{
  _id: ObjectId('6b0cf8234d1480216a938c04'),
  EmpId: 11,
  Name: 'ABC',
  Age: 30,
  Dept: 'HR',
  Salary: 45000,
  EmailId: 'abc@gmail.com'
}
{
  _id: ObjectId('6b0cf8234d1480216a938c05'),
  EmpId: 12,
  Name: 'PRIYA',
  Age: 28,
  Dept: 'IT',
  Salary: 75000,
  EmailId: 'priya@gmail.com'
}
{
  _id: ObjectId('6b0cf8234d1480216a938c06'),
  EmpId: 13,
  Name: 'KIRAN',
  Age: 35,
  Dept: 'HR',
  Salary: 55000,
  EmailId: 'kiran@gmail.com'
}
{
  _id: ObjectId('6b0cf8234d1480216a938c07'),
  EmpId: 14,
  Name: 'ARJUN',
  Age: 40,
  Dept: 'Finance',
  Salary: 35000,
  EmailId: 'arjun@gmail.com'
}
db.employees.find(
  {},
  {_id: 0, Name: 1, Dept: 1}
)
{
  Name: 'RAHUL',
  Dept: 'IT'
}
{
  Name: 'ABC',
  Dept: 'HR'
}
{
  Name: 'PRIYA',
  Dept: 'IT'
}
{
  Name: 'KIRAN',
  Dept: 'HR'
}
{
  Name: 'ARJUN',
  Dept: 'Finance'
}
db.employees.find({
  Dept: "IT",
  Salary: {$gt: 50000}
})
{
  _id: ObjectId('6b0cf8234d1480216a938c03'),
  EmpId: 10,
  Name: 'RAHUL',
  Age: 25,
  Dept: 'IT',
  Salary: 60000,
  EmailId: 'rahul@gmail.com'
}
{
  _id: ObjectId('6b0cf8234d1480216a938c05'),
  EmpId: 12,
  Name: 'PRIYA',
  Age: 28,
  Dept: 'IT',
  Salary: 75000,
  EmailId: 'priya@gmail.com'
}
db.employees.find({
  Age: {$gte: 25, $lte: 35},
  Dept: {$in: ["IT", "HR"]}
}).sort({Salary: -1})
{
  _id: ObjectId('6b0cf8234d1480216a938c05'),
  EmpId: 12,
  Name: 'PRIYA',
  Age: 28,
  Dept: 'IT',
  Salary: 75000,
  EmailId: 'priya@gmail.com'
}
{
  _id: ObjectId('6b0cf8234d1480216a938c03'),
  EmpId: 10,
  Name: 'RAHUL',
  Age: 25,
  Dept: 'IT',
  Salary: 60000,
  EmailId: 'rahul@gmail.com'
}
{
  _id: ObjectId('6b0cf8234d1480216a938c06'),
  EmpId: 13,
  Name: 'KIRAN',
  Age: 35,
  Dept: 'HR',
  Salary: 55000,
  EmailId: 'kiran@gmail.com'
}
{
  _id: ObjectId('6b0cf8234d1480216a938c04'),
  EmpId: 11,
  Name: 'ABC',
  Age: 30,
  Dept: 'HR',
  Salary: 45000,
  EmailId: 'abc@gmail.com'
}
db.employees.find().sort({Salary: -1}).limit(3)
{
  _id: ObjectId('6b0cf8234d1480216a938c05'),
  EmpId: 12,
  Name: 'PRIYA',
  Age: 28,
  Dept: 'IT',
  Salary: 75000,
  EmailId: 'priya@gmail.com'
}
{
  _id: ObjectId('6b0cf8234d1480216a938c03'),
  EmpId: 10,
  Name: 'RAHUL',
  Age: 25,
  Dept: 'IT',
  Salary: 60000,
  EmailId: 'rahul@gmail.com'
}
{
  _id: ObjectId('6b0cf8234d1480216a938c06'),
  EmpId: 13,
  Name: 'KIRAN',
  Age: 35,
  Dept: 'HR',
  Salary: 55000,
  EmailId: 'kiran@gmail.com'
}
db.employees.updateOne(
  {EmpId: 10},
  {$set: {EmailId: "newrahul@gmail.com"}}
)
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedCount: 0
}
db.employees.updateMany(
  {Dept: "IT"},
  {$inc: {Salary: 5000}}
)
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 2,
  modifiedCount: 2,
  upsertedCount: 0
}
db.employees.updateOne(
  {EmpId: 11, Name: "ABC"},
  {$set: {Name: "FEM"}}
)
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedCount: 0
}
db.employees.deleteMany({
  Salary: {$lt: 30000}
})
{
  acknowledged: true,
  deletedCount: 0
}
db.employees.aggregate([
  {
    $group: {
      _id: "$Dept",
      Total_Employees: {$sum: 1},
      Average_Salary: {$avg: "$Salary"},
      Maximum_Salary: {$max: "$Salary"}
    }
  },
  {
    $match: {
      Average_Salary: {$gt: 50000}
    }
  }
])
