# LMS

A simple NestJS API for courses and lessons. Data is stored in arrays and is cleared when the server restarts.

## Run

```powershell
npm.cmd install
npm.cmd run start:dev
```

The server runs on `http://localhost:3000`.

## Courses

- `POST /courses`
- `GET /courses`
- `GET /courses?search=typescript`
- `GET /courses?category=programming`
- `GET /courses/:id`
- `PATCH /courses/:id`
- `DELETE /courses/:id` (also deletes its lessons)

## Lessons

- `POST /courses/:courseId/lessons`
- `GET /courses/:courseId/lessons`
- `PATCH /lessons/:id`
- `DELETE /lessons/:id`
- `PATCH /courses/:courseId/lessons/reorder`

To reorder lessons, send all lesson IDs in the new order:

```json
{ "lessonIds": [2, 1] }
```

Import `postman/LMS.postman_collection.json` into Postman and send the requests in order. The create requests save the IDs for the next requests.
