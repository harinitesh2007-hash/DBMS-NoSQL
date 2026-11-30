use("RestaurantDB")
switched to db RestaurantDB
db["restaurants"].find()
db.restaurants.insertMany([
{
  restaurant_id: "R101",
  name: "Spice Hub",
  borough: "Bronx",
  cuisine: "Indian",
  address: {building: "10", street: "Main Road", zipcode: "10021"},
  grades: [{grade: "A", score: 5}, {grade: "B", score: 8}]
},
{
  restaurant_id: "R102",
  name: "Pizza Corner",
  borough: "Queens",
  cuisine: "Italian",
  address: {building: "20", street: "Park Street", zipcode: "10045"},
  grades: [{grade: "A", score: 12}, {grade: "B", score: 15}]
},
{
  restaurant_id: "R103",
  name: "Burger King",
  borough: "Brooklyn",
  cuisine: "American",
  address: {building: "30", street: "Lake Road", zipcode: "11225"},
  grades: [{grade: "A", score: 4}, {grade: "A", score: 6}]
},
{
  restaurant_id: "R104",
  name: "Dragon House",
  borough: "Manhattan",
  cuisine: "Chinese",
  address: {building: "40", street: "Green Street", zipcode: "10067"},
  grades: [{grade: "B", score: 9}, {grade: "A", score: 7}]
},
{
  restaurant_id: "R105",
  name: "Sweet Bakery",
  borough: "Bronx",
  cuisine: "Bakery",
  address: {building: "50", street: "High Road", zipcode: "10462"},
  grades: [{grade: "A", score: 3}, {grade: "B", score: 11}]
}
])
{
  acknowledged: true,
  insertedIds: {
    '0': ObjectId('6b0ce6f266fe73efddcd3e58'),
    '1': ObjectId('6b0ce6f266fe73efddcd3e59'),
    '2': ObjectId('6b0ce6f266fe73efddcd3e5a'),
    '3': ObjectId('6b0ce6f266fe73efddcd3e5b'),
    '4': ObjectId('6b0ce6f266fe73efddcd3e5c')
  }
}
db.restaurants.find()
{
  _id: ObjectId('6b0ce6f266fe73efddcd3e58'),
  restaurant_id: 'R101',
  name: 'Spice Hub',
  borough: 'Bronx',
  cuisine: 'Indian',
  address: {
    building: '10',
    street: 'Main Road',
    zipcode: '10021'
  },
  grades: [
    {
      grade: 'A',
      score: 5
    },
    {
      grade: 'B',
      score: 8
    }
  ]
}
{
  _id: ObjectId('6b0ce6f266fe73efddcd3e59'),
  restaurant_id: 'R102',
  name: 'Pizza Corner',
  borough: 'Queens',
  cuisine: 'Italian',
  address: {
    building: '20',
    street: 'Park Street',
    zipcode: '10045'
  },
  grades: [
    {
      grade: 'A',
      score: 12
    },
    {
      grade: 'B',
      score: 15
    }
  ]
}
{
  _id: ObjectId('6b0ce6f266fe73efddcd3e5a'),
  restaurant_id: 'R103',
  name: 'Burger King',
  borough: 'Brooklyn',
  cuisine: 'American',
  address: {
    building: '30',
    street: 'Lake Road',
    zipcode: '11225'
  },
  grades: [
    {
      grade: 'A',
      score: 4
    },
    {
      grade: 'A',
      score: 6
    }
  ]
}
{
  _id: ObjectId('6b0ce6f266fe73efddcd3e5b'),
  restaurant_id: 'R104',
  name: 'Dragon House',
  borough: 'Manhattan',
  cuisine: 'Chinese',
  address: {
    building: '40',
    street: 'Green Street',
    zipcode: '10067'
  },
  grades: [
    {
      grade: 'B',
      score: 9
    },
    {
      grade: 'A',
      score: 7
    }
  ]
}
{
  _id: ObjectId('6b0ce6f266fe73efddcd3e5c'),
  restaurant_id: 'R105',
  name: 'Sweet Bakery',
  borough: 'Bronx',
  cuisine: 'Bakery',
  address: {
    building: '50',
    street: 'High Road',
    zipcode: '10462'
  },
  grades: [
    {
      grade: 'A',
      score: 3
    },
    {
      grade: 'B',
      score: 11
    }
  ]
}
db.restaurants.find().sort({name: -1})
{
  _id: ObjectId('6b0ce6f266fe73efddcd3e5c'),
  restaurant_id: 'R105',
  name: 'Sweet Bakery',
  borough: 'Bronx',
  cuisine: 'Bakery',
  address: {
    building: '50',
    street: 'High Road',
    zipcode: '10462'
  },
  grades: [
    {
      grade: 'A',
      score: 3
    },
    {
      grade: 'B',
      score: 11
    }
  ]
}
{
  _id: ObjectId('6b0ce6f266fe73efddcd3e58'),
  restaurant_id: 'R101',
  name: 'Spice Hub',
  borough: 'Bronx',
  cuisine: 'Indian',
  address: {
    building: '10',
    street: 'Main Road',
    zipcode: '10021'
  },
  grades: [
    {
      grade: 'A',
      score: 5
    },
    {
      grade: 'B',
      score: 8
    }
  ]
}
{
  _id: ObjectId('6b0ce6f266fe73efddcd3e59'),
  restaurant_id: 'R102',
  name: 'Pizza Corner',
  borough: 'Queens',
  cuisine: 'Italian',
  address: {
    building: '20',
    street: 'Park Street',
    zipcode: '10045'
  },
  grades: [
    {
      grade: 'A',
      score: 12
    },
    {
      grade: 'B',
      score: 15
    }
  ]
}
{
  _id: ObjectId('6b0ce6f266fe73efddcd3e5b'),
  restaurant_id: 'R104',
  name: 'Dragon House',
  borough: 'Manhattan',
  cuisine: 'Chinese',
  address: {
    building: '40',
    street: 'Green Street',
    zipcode: '10067'
  },
  grades: [
    {
      grade: 'B',
      score: 9
    },
    {
      grade: 'A',
      score: 7
    }
  ]
}
{
  _id: ObjectId('6b0ce6f266fe73efddcd3e5a'),
  restaurant_id: 'R103',
  name: 'Burger King',
  borough: 'Brooklyn',
  cuisine: 'American',
  address: {
    building: '30',
    street: 'Lake Road',
    zipcode: '11225'
  },
  grades: [
    {
      grade: 'A',
      score: 4
    },
    {
      grade: 'A',
      score: 6
    }
  ]
}
db.restaurants.find(
  {"grades.score": {$lte: 10}},
  {_id: 0, restaurant_id: 1, name: 1, borough: 1, cuisine: 1}
)
{
  restaurant_id: 'R101',
  name: 'Spice Hub',
  borough: 'Bronx',
  cuisine: 'Indian'
}
{
  restaurant_id: 'R103',
  name: 'Burger King',
  borough: 'Brooklyn',
  cuisine: 'American'
}
{
  restaurant_id: 'R104',
  name: 'Dragon House',
  borough: 'Manhattan',
  cuisine: 'Chinese'
}
{
  restaurant_id: 'R105',
  name: 'Sweet Bakery',
  borough: 'Bronx',
  cuisine: 'Bakery'
}
db.restaurants.aggregate([
  {$unwind: "$grades"},
  {
    $group: {
      _id: "$name",
      Average_Score: {$avg: "$grades.score"}
    }
  }
])
{
  _id: 'Pizza Corner',
  Average_Score: 13.5
}
{
  _id: 'Burger King',
  Average_Score: 5
}
{
  _id: 'Dragon House',
  Average_Score: 8
}
{
  _id: 'Spice Hub',
  Average_Score: 6.5
}
{
  _id: 'Sweet Bakery',
  Average_Score: 7
}
db.restaurants.find(
  {"address.zipcode": /^10/},
  {_id: 0, name: 1, address: 1}
)
{
  name: 'Spice Hub',
  address: {
    building: '10',
    street: 'Main Road',
    zipcode: '10021'
  }
}
{
  name: 'Pizza Corner',
  address: {
    building: '20',
    street: 'Park Street',
    zipcode: '10045'
  }
}
{
  name: 'Dragon House',
  address: {
    building: '40',
    street: 'Green Street',
    zipcode: '10067'
  }
}
