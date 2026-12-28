import test from 'node:test'
import assert from 'node:assert/strict'
import { contactEndpoint, validContact, sendPortfolioMessage, CONTACT_SUBJECTS } from '../src/contact.ts'
const endpoint = 'https://example.com/portfolio-contact'
const message = { name: 'Audit', email: 'audit@example.com', subject: 'project', message: 'A test message only.', website: '' }
test('URLs must be usable HTTPS endpoints, no credentials or query tokens', () => {
  for (const unsafe of ['', 'http://example.com', 'javascript:alert(1)', 'https://a:b@example.com', 'https://example.com/?token=a', 'https://example.com/#x']) assert.equal(contactEndpoint(unsafe), null)
  assert.equal(contactEndpoint(endpoint), endpoint)
})
test('fields and stable subject IDs are validated', () => {
  assert.equal(CONTACT_SUBJECTS.length, 4)
  assert.equal(validContact(message), true)
  for (const invalid of [{name:''},{name:'A\nB'},{email:'invalid'},{subject:'invalid'},{message:'short'},{message:'x'.repeat(6001)}]) assert.equal(validContact({...message,...invalid}), false)
})
test('only explicit accepted response means sent; payload uses expected contract', async () => {
  const accepted = await sendPortfolioMessage(endpoint, message, async (url, init) => {
    assert.equal(url, endpoint)
    assert.equal(init.method, 'POST')
    assert.deepEqual(JSON.parse(init.body), message)
    return Response.json({sent:true})
  })
  assert.equal(accepted, true)
  for (const response of [new Response(JSON.stringify({sent:true}),{status:503}),Response.json({sent:false}),Response.json({ok:true}),new Response('not json')]) {
    assert.equal(await sendPortfolioMessage(endpoint,message,async()=>response),false)
  }
  assert.equal(await sendPortfolioMessage(endpoint,message,async()=>{throw new Error('network')}),false)
})
