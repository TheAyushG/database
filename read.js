db.inventory.find() //Fetch all documents

db.inventory.find({qty:85})

db.inventory.find({tags: { $in: ["gray", "D"] } } )
db.inventory.find({status: { $in: ["A", "D"] } } )

db.inventory.find({status: "A", qty: {$: 30} } )