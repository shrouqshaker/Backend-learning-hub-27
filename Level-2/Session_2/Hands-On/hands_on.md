# Hands-on Requirements Checklist

> **Note:** Make sure you have completed `prerequisite.md` first and have your `nestjs-session` project open and running (`npm run start:dev`).

## Expected Folder Structure

By the end of this hands-on, your `src/reviews` folder should look like this:

```text
src/reviews/
├── dtos/
│   ├── create-review.dto.ts
│   └── update-review.dto.ts
├── reviews.module.ts
├── reviews.controller.ts
└── reviews.service.ts
```

---

## Exercise 1: Create Reviews Module & DTOs

- [ ] Generate `reviews` module (`nest g module reviews`)
- [ ] Generate `reviews` controller (`nest g controller reviews --no-spec`)
- [ ] Generate `reviews` service (`nest g service reviews --no-spec`)
- [ ] Create `src/reviews/dtos/create-review.dto.ts`:
    - Define `CreateReviewDto` class (`rating`, `comment`, `productId`, optional `status`)
- [ ] Create `src/reviews/dtos/update-review.dto.ts`:
    - Define `UpdateReviewDto` class (optional `rating`, `comment`, `status`)

---

## Exercise 2: Implement `ReviewsService` (`src/reviews/reviews.service.ts`)

- [ ] Define `ReviewStatus` enum (`PENDING`, `APPROVED`, `REJECTED`)
- [ ] Define the `Review` type (`id`, `rating`, `comment`, `productId`, `status`)
- [ ] Add an initial in-memory `reviews` array with sample reviews using different `ReviewStatus` values
- [ ] Implement `getAll` (support optional filtering by `status` and/or `productId`)
- [ ] Implement `getOneBy` (throw `NotFoundException` if not found)
- [ ] Implement `createReview` (default `status` to `ReviewStatus.PENDING` if not provided)
- [ ] Implement `update` (update `rating`, `comment`, and/or `status`)
- [ ] Implement `delete` (throw `NotFoundException` if not found)

---

## Exercise 3: Implement `ReviewsController` (`src/reviews/reviews.controller.ts`)

- [ ] Set base route to `@Controller('api/reviews')` and inject `ReviewsService`
- [ ] Implement `GET /api/reviews` (with optional `@Query('status')` and `@Query('productId')`)
- [ ] Implement `GET /api/reviews/:id` (with `@Param('id')`)
- [ ] Implement `POST /api/reviews` (with `@Body() body: CreateReviewDto`)
- [ ] Implement `PUT /api/reviews/:id` (with `@Param('id')` and `@Body() body: UpdateReviewDto`)
- [ ] Implement `DELETE /api/reviews/:id` (with `@Param('id')`)

---

## Verification

- [ ] Verify retrieving all reviews (`GET /api/reviews`)
- [ ] Verify filtering reviews by `status` (`GET /api/reviews?status=APPROVED`)
- [ ] Verify filtering reviews by `productId` (`GET /api/reviews?productId=1`)
- [ ] Verify retrieving a single review by ID (`GET /api/reviews/1`)
- [ ] Verify creating a review and checking that `status` defaults to `PENDING` (`POST /api/reviews`)
- [ ] Verify updating a review's `status`, `rating`, or `comment` (`PUT /api/reviews/1`)
- [ ] Verify deleting a review (`DELETE /api/reviews/1`)
