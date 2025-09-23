// import { describe } from "mocha";

// describe('e2e flow customer belanja', function () {
//   it.only('login')
//   it.skip('search')
//   it('cart')
//   it('checkout')
//   it('orderData')
// })
// ngejalanin integration test
// ngejalanin e2e test

import { describe, it } from 'mocha';
import request from 'supertest';
import { expect } from 'chai';

// let url = 'https://restful-booker.herokuapp.com'
// let endpoint = '/booking'
// let body = {
//     "firstname" : "Jim",
//     "lastname" : "Brown",
//     "totalprice" : 111,
//     "depositpaid" : true,
//     "bookingdates" : {
//         "checkin" : "2018-01-01",
//         "checkout" : "2019-01-01"
//     },
//     "additionalneeds" : "Breakfast"
// }
// let header = {
//   'Content-Type': 'application/json',
//   'Accept': 'application/json'
// }
let bookingId = 

describe('e2e coba', function () {
  it('createBooking', async function () {
    // untuk menghindar dari timeout
    this.timeout(600000);

    const response = await request(url).post(endpoint).set(header).send(body);
    // console.log(response.statusCode);
    // console.log(response.body);

    expect(response.statusCode).to.equal(200);
    expect(response.body.booking.firstname).to.equal(body.firstname)
    
    bookingId = await response.body.bookingid;
  });

  it('getBooking', async function () {
    // untuk menghindar dari timeout
    this.timeout(600000);

    let newEndpoint = `${endpoint}/${bookingId}`;
    const response = await request(url).get(newEndpoint).set(header)
    console.log(response.statusCode);
    console.log(response.body);
  });
})

// catatan untuk development
// pastikan codingannya jalan
// respon udah benar
// rapih2, variablenya kalo sama disatuin
// kalau bisa dipisah file, pisah aja, data body ditaruh .json atau .env