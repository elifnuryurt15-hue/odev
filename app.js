require("dotenv").config();
const express = require("express");
const { MongoClient } = require("mongodb");

const url = process.env.MONGO_URL; 

class OgrenciServisi {
  constructor(koleksiyon) {
    this.koleksiyon = koleksiyon;
  }
  ekle(no, ad) {
    return this.koleksiyon.insertOne({ no, ad });
  }
  listele() {
    return this.koleksiyon.find().toArray();
  }
  guncelle(no, ad) {
    return this.koleksiyon.updateOne({ no }, { $set: { ad } });
  }
  sil(no) {
    return this.koleksiyon.deleteOne({ no });
  }
}

async function baslat() {
  const client = new MongoClient(url);
  await client.connect();
  const servis = new OgrenciServisi(
    client.db("okul").collection("ogrenciler")
  );
  const app = express();

  app.get("/ekle", async (req, res) => {
    await servis.ekle(req.query.no, req.query.ad);
    res.send("Eklendi");
  });
  app.get("/listele", async (req, res) => {
    res.json(await servis.listele());
  });
  app.get("/guncelle", async (req, res) => {
    await servis.guncelle(req.query.no, req.query.ad);
    res.send("Güncellendi");
  });
  app.get("/sil", async (req, res) => {
    await servis.sil(req.query.no);
    res.send("Silindi");
  });

  app.listen(3000, () => console.log("http://localhost:3000"));
}

baslat();