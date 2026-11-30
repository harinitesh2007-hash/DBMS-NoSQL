use("Student")
switched to db Student
db["students"].find()
db.students.insertMany([
  {
    Rollno: 10,
    Name: "ARUN",
    Age: 20,
    ContactNo: "9876543210",
    EmailId: "arun@gmail.com"
  },
  {
    Rollno: 11,
    Name: "ABC",
    Age: 21,
    ContactNo: "9876543211",
    EmailId: "abc@gmail.com"
  },
  {
    Rollno: 12,
    Name: "RAHUL",
    Age: 19,
    ContactNo: "9876543212",
    EmailId: "rahul@gmail.com"
  },
  {
    Rollno: 13,
    Name: "PRIYA",
    Age: 22,
    ContactNo: "9876543213",
    EmailId: "priya@gmail.com"
  },
  {
    Rollno: 14,
    Name: "KIRAN",
    Age: 20,
    ContactNo: "9876543214",
    EmailId: "kiran@gmail.com"
  }
])
{
  acknowledged: true,
  insertedIds: {
    '0': ObjectId('6b0cec4750f6331ce4dcd30f'),
    '1': ObjectId('6b0cec4750f6331ce4dcd310'),
    '2': ObjectId('6b0cec4750f6331ce4dcd311'),
    '3': ObjectId('6b0cec4750f6331ce4dcd312'),
    '4': ObjectId('6b0cec4750f6331ce4dcd313')
  }
}
db.students.updateOne(
  {Rollno: 10},
  {$set: {EmailId: "newarun@gmail.com"}}
)
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedCount: 0
}
db.students.updateOne(
  {Rollno: 11},
  {$set: {Name: "FEM"}}
)
