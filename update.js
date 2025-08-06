db.inventory.findOne(  {item: "paper"})



db.inventory.updateOne(

    {item: "paper"},

    {
      $set: {"size.uom": "cm", status: "A"},
      $currentDate: {lastModified: true}
    }
)

  db.inventory.find({ qty: { $lt: 50 } } )