# HTTP Status Codes

HTTP Status Code = server response-er numeric signal.

```text
Client → Request → Server
Server → Response + Status Code → Client
```

Example:

```http
HTTP/1.1 200 OK
```

`200` = request successful.

---

## Status Code Categories

```text
1xx → Informational
2xx → Success
3xx → Redirection
4xx → Client Error
5xx → Server Error
```

Shortcut:

```text
1 → Information
2 → Success
3 → Redirect
4 → Client problem
5 → Server problem
```

---

# 1xx — Informational

Server request receive/process korche.

## 100 Continue

Client → request body pathanor age server permission dey.

Rarely manually use kora hoy.

## 101 Switching Protocols

Protocol change.

Example:

```text
HTTP → WebSocket
```

## 103 Early Hints

Server browser-ke আগেই resource hints dey.

Rare.

---

# 2xx — Success

Request successful.

## 200 OK

Most common success code.

```http
GET /users
→ 200 OK
```

Meaning → request successful.

Use:

- GET success
- PUT success
- PATCH success
- DELETE success, if response body thake

---

## 201 Created

New resource create hoyeche.

```http
POST /users
→ 201 Created
```

Example:

```js
app.post('/users', (req, res) => {
    const user = {
        id: 1,
        name: 'Arshad'
    };

    res.status(201).json(user);
});
```

`POST` + new resource → `201`.

---

## 202 Accepted

Server request accept korse, but processing ekhono complete hoy nai.

Example:

```text
POST /generate-report
→ 202 Accepted
```

Background job cholche.

---

## 204 No Content

Success, but response body nai.

Common:

```http
DELETE /users/10
→ 204 No Content
```

Usually:

```js
res.status(204).send();
```

---

# 3xx — Redirection

Client-ke onno location/action-e pathano.

## 301 Moved Permanently

Resource permanently move.

```text
/old-page → /new-page
```

SEO-te important.

---

## 302 Found

Temporary redirect.

```text
/login → /dashboard
```

Historically POST behavior niye ambiguity ache, tai modern APIs-te carefully use kora hoy.

---

## 304 Not Modified

Browser/cache-er resource change hoy nai.

Server bole:

```text
Use your cached version.
```

Response body usually thake na.

---

## 307 Temporary Redirect

Temporary redirect.

Important → HTTP method preserve kore.

```text
POST /old
→ 307
→ POST /new
```

---

## 308 Permanent Redirect

Permanent redirect + HTTP method preserve kore.

```text
POST /old
→ 308
→ POST /new
```

---

# 4xx — Client Error

Client-er request-e problem.

Main rule:

```text
4xx → client-side/request-side problem
```

---

## 400 Bad Request

Request invalid.

Example:

```json
{
    "age": "hello"
}
```

But API expects number.

→ `400 Bad Request`

Common causes:

- invalid JSON
- missing required data
- malformed request
- invalid input format

---

## 401 Unauthorized

Authentication missing/invalid.

Example:

```http
GET /profile
Authorization: Bearer invalid_token
```

→ `401`

Meaning:

```text
You are not properly authenticated.
```

Important:

```text
401 ≠ permission problem
```

---

## 403 Forbidden

Server client-ke চিনেছে, but permission nai.

Example:

```text
User → normal user
Route → admin only
```

→ `403 Forbidden`

Difference:

```text
401 → Who are you?
403 → I know who you are, but you cannot do this.
```

---

## 404 Not Found

Requested resource/route পাওয়া যায় nai.

```http
GET /users/99999
→ 404 Not Found
```

Or:

```http
GET /abc
→ 404 Not Found
```

---

## 405 Method Not Allowed

Route exists, but HTTP method allowed na.

Example:

```http
GET /users
```

Route only POST accept kore.

→ `405`

---

## 406 Not Acceptable

Server client-er requested response format provide korte parche na.

Rare API usage.

---

## 408 Request Timeout

Client request complete korte beshi time nilo.

→ server timeout korlo.

---

## 409 Conflict

Current resource state-er sathe request conflict.

Example:

```text
POST /users
email = test@gmail.com
```

Email already exists.

→ `409 Conflict`

---

## 410 Gone

Resource permanently removed.

Difference:

```text
404 → resource পাওয়া যাচ্ছে না
410 → resource permanently removed
```

---

## 411 Length Required

Server request-er `Content-Length` expect kore, but client dey nai.

Rare.

---

## 413 Content Too Large

Request body/file too large.

Example:

```text
Upload 500MB file
Server limit = 10MB
```

→ `413`

---

## 415 Unsupported Media Type

Server requested content type support kore na.

Example:

```http
Content-Type: application/xml
```

API only JSON accept kore.

→ `415`

---

## 422 Unprocessable Content

Request syntax valid, but data validation fail.

Example:

```json
{
    "email": "hello"
}
```

JSON valid.

But email invalid.

→ `422`

Common API use.

Difference:

```text
400 → request itself invalid
422 → request valid, data validation failed
```

---

## 429 Too Many Requests

Client too many requests pathacche.

Example:

```text
100 requests / minute allowed
Client → 150 requests
```

→ `429`

Usually rate limiting.

---

# 5xx — Server Error

Server-side problem.

Main rule:

```text
5xx → server-side problem
```

---

## 500 Internal Server Error

Generic server error.

Example:

```js
app.get('/users', async (req, res) => {
    try {
        // DB operation
    } catch (error) {
        res.status(500).json({
            message: 'Internal server error'
        });
    }
});
```

Meaning:

```text
Server unexpected problem face korse.
```

Most common `5xx`.

---

## 501 Not Implemented

Server request-er functionality support/implement kore nai.

Rare.

---

## 502 Bad Gateway

Server gateway/proxy → upstream server theke invalid response peyese.

Example:

```text
Client
  ↓
Nginx
  ↓
Node.js server
  ↓
Another service
```

Upstream service bad response dile → `502`.

---

## 503 Service Unavailable

Server temporarily unavailable.

Causes:

- server down
- maintenance
- overloaded server
- service unavailable

---

## 504 Gateway Timeout

Gateway/proxy upstream server-er response-er jonno wait kore timeout hoyeche.

Difference:

```text
502 → bad response
504 → response-er jonno time sesh
```

---

# Most Important Status Codes

Interview-er jonno egula must know:

```text
200 → OK
201 → Created
204 → No Content

301 → Permanent Redirect
302 → Temporary Redirect
304 → Not Modified

400 → Bad Request
401 → Unauthorized
403 → Forbidden
404 → Not Found
405 → Method Not Allowed
409 → Conflict
422 → Unprocessable Content
429 → Too Many Requests

500 → Internal Server Error
502 → Bad Gateway
503 → Service Unavailable
504 → Gateway Timeout
```

---

# 401 vs 403

Very important.

```text
401 → Authentication problem
403 → Authorization problem
```

Example:

```text
No token
→ 401
```

```text
Valid token + admin route + normal user
→ 403
```

Easy memory:

```text
401 → Who are you?
403 → I know you, but you cannot do this.
```

---

# 400 vs 422

```text
400 → request malformed/invalid
422 → request valid, validation failed
```

Example:

```json
{
    "age": "hello"
}
```

If request structure/type itself unacceptable:

```text
→ 400
```

If request valid but business/data validation fails:

```text
→ 422
```

---

# 404 vs 410

```text
404 → resource not found
410 → resource permanently gone
```

---

# 500 vs 502 vs 503 vs 504

```text
500 → own server crashed/error

502 → gateway got bad upstream response

503 → service unavailable

504 → gateway waited too long
```

---

# Node.js / Express Examples

```js
res.status(200).json(data);

res.status(201).json(data);

res.status(400).json({
    message: 'Bad request'
});

res.status(401).json({
    message: 'Unauthorized'
});

res.status(403).json({
    message: 'Forbidden'
});

res.status(404).json({
    message: 'Not found'
});

res.status(409).json({
    message: 'Conflict'
});

res.status(422).json({
    message: 'Validation failed'
});

res.status(500).json({
    message: 'Internal server error'
});
```

---

# Real API Flow

Example login:

```text
Client
  ↓
POST /login
  ↓
Server
```

Wrong email/password:

```text
→ 401 Unauthorized
```

Login successful:

```text
→ 200 OK
```

---

Example create user:

```text
POST /users
```

Success:

```text
→ 201 Created
```

Duplicate email:

```text
→ 409 Conflict
```

Invalid input:

```text
→ 422 Unprocessable Content
```

Server crash:

```text
→ 500 Internal Server Error
```

---

# CRUD + Status Codes

## Create

```http
POST /users
```

Success:

```text
201 Created
```

## Read

```http
GET /users
```

Success:

```text
200 OK
```

## Update

```http
PUT /users/10
PATCH /users/10
```

Success:

```text
200 OK
```

Or no response body:

```text
204 No Content
```

## Delete

```http
DELETE /users/10
```

Success:

```text
204 No Content
```

---

# Interview Trap Questions

### Q: Successful POST resource create korle?

```text
201 Created
```

### Q: Token missing?

```text
401 Unauthorized
```

### Q: Valid token but admin permission nai?

```text
403 Forbidden
```

### Q: Route/resource exists na?

```text
404 Not Found
```

### Q: Duplicate resource?

```text
409 Conflict
```

### Q: Too many API requests?

```text
429 Too Many Requests
```

### Q: Server unexpected error?

```text
500 Internal Server Error
```

### Q: Gateway upstream response na peye timeout?

```text
504 Gateway Timeout
```

### Q: Gateway invalid upstream response pele?

```text
502 Bad Gateway
```

### Q: Server temporarily unavailable?

```text
503 Service Unavailable
```

---

# Quick Revision

```text
1xx → Information

100 → Continue
101 → Switching Protocols
103 → Early Hints


2xx → Success

200 → OK
201 → Created
202 → Accepted
204 → No Content


3xx → Redirection

301 → Moved Permanently
302 → Found
304 → Not Modified
307 → Temporary Redirect
308 → Permanent Redirect


4xx → Client Error

400 → Bad Request
401 → Unauthorized
403 → Forbidden
404 → Not Found
405 → Method Not Allowed
406 → Not Acceptable
408 → Request Timeout
409 → Conflict
410 → Gone
411 → Length Required
413 → Content Too Large
415 → Unsupported Media Type
422 → Unprocessable Content
429 → Too Many Requests


5xx → Server Error

500 → Internal Server Error
501 → Not Implemented
502 → Bad Gateway
503 → Service Unavailable
504 → Gateway Timeout
```

# Golden Rules

```text
200 → Success
201 → Created
204 → Success + no body

301 → Permanent redirect
302 → Temporary redirect
304 → Cached resource okay

400 → Bad request
401 → Auth problem
403 → Permission problem
404 → Not found
409 → Conflict
422 → Validation problem
429 → Rate limit

500 → Server error
502 → Bad upstream response
503 → Server unavailable
504 → Gateway timeout
```
