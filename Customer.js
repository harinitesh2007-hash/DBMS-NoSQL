use("CustomerDB")
switched to db CustomerDB
db["Customers"].find()
db.Customers.insertMany([
  {Cust_id: 101, Acc_Bal: 1500, Acc_Type: "Z"},
  {Cust_id: 102, Acc_Bal: 2000, Acc_Type: "A"},
  {Cust_id: 103, Acc_Bal: 1800, Acc_Type: "Z"},
  {Cust_id: 104, Acc_Bal: 900, Acc_Type: "Z"},
  {Cust_id: 105, Acc_Bal: 2500, Acc_Type: "A"}
])
{
  acknowledged: true,
  insertedIds: {
    '0': ObjectId('6b0ce9d7e7b73fa9370f5914'),
    '1': ObjectId('6b0ce9d7e7b73fa9370f5915'),
    '2': ObjectId('6b0ce9d7e7b73fa9370f5916'),
    '3': ObjectId('6b0ce9d7e7b73fa9370f5917'),
    '4': ObjectId('6b0ce9d7e7b73fa9370f5918')
  }
}
db.Customers.aggregate([
  {$match: {Acc_Type: "Z"}},
  {
    $group: {
      _id: "$Cust_id",
      Total_Balance: {$sum: "$Acc_Bal"}
    }
  },
  {$match: {Total_Balance: {$gt: 1200}}}
])
{
  _id: 103,
  Total_Balance: 1800
}
{
  _id: 101,
  Total_Balance: 1500
}
db.Customers.aggregate([
  {
    $group: {
      _id: "$Cust_id",
      Minimum_Balance: {$min: "$Acc_Bal"},
      Maximum_Balance: {$max: "$Acc_Bal"}
    }
  }
])
{
  _id: 103,
  Minimum_Balance: 1800,
  Maximum_Balance: 1800
}
{
  _id: 104,
  Minimum_Balance: 900,
  Maximum_Balance: 900
}
{
  _id: 105,
  Minimum_Balance: 2500,
  Maximum_Balance: 2500
}
{
  _id: 102,
  Minimum_Balance: 2000,
  Maximum_Balance: 2000
}
