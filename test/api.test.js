import { expect } from 'chai';
import request from 'supertest';

const baseURL = 'https://gorest.co.in';

const TOKEN = '13fd20fd54da37f6aa3dad53921353f1bed11af202baa275f7ba41339fcf5355';

describe('GoRest API Tests (Users)', () => {

  let userId; 

  it('POST /public/v2/users - should create a new user', async () => {
    const userEmail = `testuser_${Date.now()}@example.com`;
    
    const userData = {
      name: 'Test User',
      email: userEmail,
      gender: 'male',
      status: 'active'
    };

    const response = await request(baseURL)
      .post('/public/v2/users')
      .set('Authorization', `Bearer ${TOKEN}`)
      .send(userData);

    expect(response.status).to.equal(201);
    expect(response.body).to.include(userData);
    expect(response.body.id).to.be.a('number');
    
    userId = response.body.id;
  });

  it('GET /public/v2/users/:id - should get the created user', async () => {
    const response = await request(baseURL)
      .get(`/public/v2/users/${userId}`)
      .set('Authorization', `Bearer ${TOKEN}`);

    expect(response.status).to.equal(200);
    expect(response.body.id).to.equal(userId);
  });

  it('PUT /public/v2/users/:id - should update the user', async () => {
    const updatedData = {
      name: 'Updated Test User',
      status: 'inactive'
    };

    const response = await request(baseURL)
      .put(`/public/v2/users/${userId}`)
      .set('Authorization', `Bearer ${TOKEN}`)
      .send(updatedData);

    expect(response.status).to.equal(200);
    expect(response.body.name).to.equal(updatedData.name);
    expect(response.body.status).to.equal(updatedData.status);
  });

  it('DELETE /public/v2/users/:id - should delete the user', async () => {
    const response = await request(baseURL)
      .delete(`/public/v2/users/${userId}`)
      .set('Authorization', `Bearer ${TOKEN}`);

    expect(response.status).to.equal(204);
  });

  it('GET /public/v2/users/:id - should not find the deleted user', async () => {
    const response = await request(baseURL)
      .get(`/public/v2/users/${userId}`)
      .set('Authorization', `Bearer ${TOKEN}`);

    expect(response.status).to.equal(404);
  });

});