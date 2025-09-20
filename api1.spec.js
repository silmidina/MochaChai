import { expect } from 'chai';
import { title } from 'process';
import request from 'supertest';

let statusCode = 200;
let failed = 404;

let method = 'get';
let url = 'https://fakestoreapi.com';
let endpoint = '/products';
let body = {
  "id": 0,
  "title": "string",
  "price": 0.1,
  "description": "string",
  "category": "string",
  "image": "http://example.com"
}

describe('flow checkout', function () {
  context('hit api get product', function () {
    it('sukses', async function () {
      const response = await request(url).get(endpoint);
      // console.log(response);
      // console.log(response.body);
      // console.log(response.statusCode);
      expect(response.statusCode).to.eq(200);
      expect(response.body[0].id).to.eq(1);
      // console.log(statusCode);
      // expect(statusCode).to.eq(200);
      // expect(response).to.contains('asd');
      // expect(response.responseTime).to.not.above(5);
    });
    it('gagal', async function () {
      const response = await request(url).get(`${endpoint}s`);
      expect(response.statusCode).to.eq(404)
      // console.log(failed);
      // expect(failed).to.eq(404)
    });
  });

  context('hit api create product', function () {
    it('success', async function()  {
      const response = await request(url).post(endpoint).send(body);
      expect(response.statusCode).to.eq(201);
      expect(response.body.title).to.eq(body.title);
    });

    it('gagal', async function() {
      let wrongBody = {
        "id": 0,
        "title": 123123,
        "price": 0.1,
        "description": "string",
        "category": "string",
        "image": "http://example.com"
      }

      const response = await request(url).post(endpoint).send(wrongBody);
      expect(response.statusCode).to.eq(400);
      // console.log(wrongBody);
    });
  })
})